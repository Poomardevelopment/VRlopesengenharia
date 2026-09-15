import "server-only";

import { randomUUID } from "node:crypto";
import { getSupabaseServerClient } from "@/lib/supabase-server";

export const PROJECT_IMAGES_BUCKET = "project-images";
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

const IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;

export type ProjectImageErrorCode =
  | "INVALID_IMAGE"
  | "IMAGE_TOO_LARGE"
  | "INVALID_SIGNATURE"
  | "DATABASE_NOT_CONFIGURED"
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

function hasImageSignature(bytes: Uint8Array): boolean {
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

  return isJpeg || isPng || isWebp;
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

  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (!hasImageSignature(bytes)) {
    throw new ProjectImageError("INVALID_SIGNATURE");
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    throw new ProjectImageError("DATABASE_NOT_CONFIGURED");
  }

  const path = `projects/${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${extension}`;
  const { error } = await supabase.storage
    .from(PROJECT_IMAGES_BUCKET)
    .upload(path, file, {
      cacheControl: "31536000",
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    console.error("Falha ao enviar imagem do projeto:", error.message);
    throw new ProjectImageError("UPLOAD_FAILED");
  }

  const { data } = supabase.storage.from(PROJECT_IMAGES_BUCKET).getPublicUrl(path);
  return { path, url: data.publicUrl };
}
