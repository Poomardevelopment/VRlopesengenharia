import "server-only";

import { randomUUID } from "node:crypto";
import { getReadyDb } from "@/lib/db";

const VERCEL_BLOB_API_URL = "https://blob.vercel-storage.com";
const VERCEL_BLOB_API_VERSION = "7";

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
export const MAX_IMAGE_DIMENSION = 12_000;
export const MAX_IMAGE_PIXELS = 40_000_000;
const IMAGE_HEADER_BYTES = 256 * 1024;

const IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;

export type ProjectImageErrorCode =
  | "INVALID_IMAGE"
  | "IMAGE_TOO_LARGE"
  | "INVALID_SIGNATURE"
  | "INVALID_DIMENSIONS"
  | "STORAGE_NOT_CONFIGURED"
  | "UPLOAD_FAILED";

export class ProjectImageError extends Error {
  readonly code: ProjectImageErrorCode;

  constructor(code: ProjectImageErrorCode) {
    super(code);
    this.name = "ProjectImageError";
    this.code = code;
  }
}

function hasFileShape(value: unknown): value is File {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<File>;
  return (
    typeof candidate.type === "string" &&
    typeof candidate.size === "number" &&
    typeof candidate.arrayBuffer === "function" &&
    typeof candidate.slice === "function"
  );
}

type ImageFormat = "jpeg" | "png" | "webp";

function detectedImageFormat(bytes: Uint8Array): ImageFormat | null {
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const isPng =
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a;
  const isWebp =
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50;

  if (isJpeg) return "jpeg";
  if (isPng) return "png";
  if (isWebp) return "webp";
  return null;
}

function readUint16BE(bytes: Uint8Array, offset: number): number {
  return (bytes[offset] << 8) | bytes[offset + 1];
}

function readUint16LE(bytes: Uint8Array, offset: number): number {
  return bytes[offset] | (bytes[offset + 1] << 8);
}

function readUint24LE(bytes: Uint8Array, offset: number): number {
  return bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16);
}

function readUint32BE(bytes: Uint8Array, offset: number): number {
  return (
    bytes[offset] * 0x1000000 +
    (bytes[offset + 1] << 16) +
    (bytes[offset + 2] << 8) +
    bytes[offset + 3]
  );
}

function jpegDimensions(bytes: Uint8Array): { width: number; height: number } | null {
  let offset = 2;

  while (offset + 3 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset += 1;
      continue;
    }

    while (bytes[offset] === 0xff) offset += 1;
    const marker = bytes[offset];
    offset += 1;

    if (marker === 0xd8 || marker === 0xd9) continue;
    if (marker === 0xda) break;
    if (offset + 1 >= bytes.length) break;

    const segmentLength = readUint16BE(bytes, offset);
    if (segmentLength < 2 || offset + segmentLength > bytes.length) break;

    const isStartOfFrame =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);

    if (isStartOfFrame && offset + 7 < bytes.length) {
      return {
        height: readUint16BE(bytes, offset + 3),
        width: readUint16BE(bytes, offset + 5),
      };
    }

    offset += segmentLength;
  }

  return null;
}

function webpDimensions(bytes: Uint8Array): { width: number; height: number } | null {
  if (bytes.length < 30) return null;

  const chunk = String.fromCharCode(
    bytes[12],
    bytes[13],
    bytes[14],
    bytes[15],
  );

  if (chunk === "VP8X") {
    return {
      width: 1 + readUint24LE(bytes, 24),
      height: 1 + readUint24LE(bytes, 27),
    };
  }

  if (chunk === "VP8 ") {
    for (let offset = 20; offset + 9 < bytes.length; offset += 1) {
      if (
        bytes[offset] === 0x9d &&
        bytes[offset + 1] === 0x01 &&
        bytes[offset + 2] === 0x2a
      ) {
        return {
          width: readUint16LE(bytes, offset + 3) & 0x3fff,
          height: readUint16LE(bytes, offset + 5) & 0x3fff,
        };
      }
    }
  }

  if (chunk === "VP8L" && bytes[20] === 0x2f) {
    return {
      width: 1 + (bytes[21] | ((bytes[22] & 0x3f) << 8)),
      height:
        1 +
        ((bytes[22] >> 6) | (bytes[23] << 2) | ((bytes[24] & 0x0f) << 10)),
    };
  }

  return null;
}

function imageDimensions(
  bytes: Uint8Array,
  format: ImageFormat,
): { width: number; height: number } | null {
  if (format === "png" && bytes.length >= 24) {
    return {
      width: readUint32BE(bytes, 16),
      height: readUint32BE(bytes, 20),
    };
  }

  if (format === "jpeg") return jpegDimensions(bytes);
  return webpDimensions(bytes);
}

export async function storeProjectImage(fileValue: unknown) {
  if (!hasFileShape(fileValue)) {
    throw new ProjectImageError("INVALID_IMAGE");
  }

  const file = fileValue;
  const extension = IMAGE_TYPES[file.type as keyof typeof IMAGE_TYPES];
  if (!extension || file.size <= 0) {
    throw new ProjectImageError("INVALID_IMAGE");
  }

  if (file.size > MAX_IMAGE_BYTES) {
    throw new ProjectImageError("IMAGE_TOO_LARGE");
  }

  const headerBytes = new Uint8Array(
    await file.slice(0, Math.min(file.size, IMAGE_HEADER_BYTES)).arrayBuffer(),
  );
  const format = detectedImageFormat(headerBytes);
  const expectedFormat = extension === "jpg" ? "jpeg" : extension;
  if (format !== expectedFormat) {
    throw new ProjectImageError("INVALID_SIGNATURE");
  }

  const dimensions = imageDimensions(headerBytes, format);
  if (
    !dimensions ||
    dimensions.width <= 0 ||
    dimensions.height <= 0 ||
    dimensions.width > MAX_IMAGE_DIMENSION ||
    dimensions.height > MAX_IMAGE_DIMENSION ||
    dimensions.width * dimensions.height > MAX_IMAGE_PIXELS
  ) {
    throw new ProjectImageError("INVALID_DIMENSIONS");
  }

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!blobToken) {
    throw new ProjectImageError("STORAGE_NOT_CONFIGURED");
  }

  const pathname = `projects/${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${extension}`;

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const uploadResponse = await fetch(`${VERCEL_BLOB_API_URL}/${pathname}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${blobToken}`,
        "x-api-version": VERCEL_BLOB_API_VERSION,
        "x-content-type": file.type,
        "x-cache-control-max-age": "31536000",
        "x-add-random-suffix": "0",
      },
      body: buffer,
    });

    if (!uploadResponse.ok) {
      const errorText = await uploadResponse.text().catch(() => "");
      console.error("Falha ao enviar imagem para o Vercel Blob:", uploadResponse.status, errorText.slice(0, 200));
      throw new ProjectImageError("UPLOAD_FAILED");
    }

    const blob = (await uploadResponse.json()) as { pathname?: string; url?: string };
    if (!blob.url) {
      throw new ProjectImageError("UPLOAD_FAILED");
    }

    return { path: blob.pathname || pathname, url: blob.url };
  } catch (error) {
    if (error instanceof ProjectImageError) throw error;
    console.error("Falha ao enviar imagem do projeto para o Vercel Blob:", error);
    throw new ProjectImageError("UPLOAD_FAILED");
  }
}

function isManagedBlobUrl(urlString: string): boolean {
  try {
    const parsed = new URL(urlString);
    return (
      parsed.protocol === "https:" &&
      parsed.hostname.endsWith(".public.blob.vercel-storage.com")
    );
  } catch {
    return false;
  }
}

export async function deleteUnusedProjectImages(candidateUrls: string[]): Promise<void> {
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!blobToken) return;

  const managedUrls = Array.from(
    new Set(candidateUrls.map((url) => url.trim()).filter(isManagedBlobUrl)),
  );
  if (managedUrls.length === 0) return;

  try {
    const db = await getReadyDb();
    if (!db) return;

    const result = await db.execute(`SELECT images FROM projects`);
    const stillUsed = new Set<string>();
    for (const row of result.rows) {
      if (typeof row.images !== "string") continue;
      try {
        const parsed = JSON.parse(row.images);
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (typeof item === "string") stillUsed.add(item);
          }
        }
      } catch {
        // Ignore malformed rows
      }
    }

    const orphanUrls = managedUrls.filter((url) => !stillUsed.has(url));
    if (orphanUrls.length === 0) return;

    for (let i = 0; i < orphanUrls.length; i += 100) {
      const res = await fetch(`${VERCEL_BLOB_API_URL}/delete`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${blobToken}`,
          "x-api-version": VERCEL_BLOB_API_VERSION,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ urls: orphanUrls.slice(i, i + 100) }),
      });
      if (!res.ok) {
        console.error("Falha ao remover imagens órfãs no Vercel Blob:", res.status);
      }
    }
  } catch (error) {
    console.error("Erro inesperado ao limpar imagens órfãs no Vercel Blob:", error);
  }
}
