import { NextResponse, type NextRequest } from "next/server";
import { getCurrentAdmin, verifyAdminMutation } from "@/app/admin/actions";
import {
  MAX_IMAGE_BYTES,
  ProjectImageError,
  storeProjectImage,
} from "@/lib/project-images";
import { consumeSecurityRateLimit } from "@/lib/security";

export const runtime = "nodejs";
const MAX_MULTIPART_REQUEST_BYTES = MAX_IMAGE_BYTES + 1024 * 1024;

function validationMessage(code: ProjectImageError["code"]): string {
  switch (code) {
    case "IMAGE_TOO_LARGE":
      return "Cada imagem deve ter no máximo 8 MB.";
    case "INVALID_SIGNATURE":
      return "O arquivo não parece ser uma imagem válida.";
    case "INVALID_DIMENSIONS":
      return "A imagem excede o limite de dimensões ou pixels permitido.";
    case "INVALID_IMAGE":
      return "Use uma imagem JPG, PNG ou WEBP.";
    default:
      return "Não foi possível enviar a imagem.";
  }
}

export async function POST(request: NextRequest) {
  const user = (await verifyAdminMutation()) ? await getCurrentAdmin() : null;
  if (!user) {
    return NextResponse.json(
      { success: false, error: "Sessão expirada ou solicitação inválida." },
      { status: 403 },
    );
  }

  const rateLimit = await consumeSecurityRateLimit(
    "admin-upload",
    String(user.id),
    150, // cabe uma obra com 120 fotos, com folga para reenvios
    15 * 60,
  );

  if (!rateLimit.configured) {
    return NextResponse.json(
      { success: false, error: "O upload está temporariamente indisponível." },
      { status: 503 },
    );
  }

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { success: false, error: "Limite de uploads atingido. Tente novamente mais tarde." },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.max(1, rateLimit.retryAfterSeconds)),
        },
      },
    );
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (!Number.isFinite(contentLength) || contentLength <= 0) {
    return NextResponse.json(
      { success: false, error: "Tamanho do arquivo não informado." },
      { status: 411 },
    );
  }

  if (contentLength > MAX_MULTIPART_REQUEST_BYTES) {
    return NextResponse.json(
      { success: false, error: "Cada imagem deve ter no máximo 8 MB." },
      { status: 413 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { success: false, error: "Não foi possível ler a imagem enviada." },
      { status: 400 },
    );
  }

  try {
    const data = await storeProjectImage(formData.get("file"));
    return NextResponse.json({ success: true, data });
  } catch (error) {
    if (error instanceof ProjectImageError) {
      if (
        error.code === "INVALID_IMAGE" ||
        error.code === "IMAGE_TOO_LARGE" ||
        error.code === "INVALID_SIGNATURE" ||
        error.code === "INVALID_DIMENSIONS"
      ) {
        return NextResponse.json(
          { success: false, error: validationMessage(error.code) },
          { status: 400 },
        );
      }

      if (error.code === "STORAGE_NOT_CONFIGURED") {
        return NextResponse.json(
          { success: false, error: "Armazenamento de imagens (Vercel Blob) ainda não foi configurado." },
          { status: 503 },
        );
      }
    }

    return NextResponse.json(
      { success: false, error: "Não foi possível enviar a imagem." },
      { status: 500 },
    );
  }
}
