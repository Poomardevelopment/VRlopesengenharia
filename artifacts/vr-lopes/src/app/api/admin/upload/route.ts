import { NextResponse, type NextRequest } from "next/server";
import { verifyAdminMutation } from "@/app/admin/actions";
import {
  MAX_IMAGE_BYTES,
  ProjectImageError,
  storeProjectImage,
} from "@/lib/project-images";

export const runtime = "nodejs";
const MAX_MULTIPART_REQUEST_BYTES = MAX_IMAGE_BYTES + 1024 * 1024;

function validationMessage(code: ProjectImageError["code"]): string {
  switch (code) {
    case "IMAGE_TOO_LARGE":
      return "Cada imagem deve ter no máximo 8 MB.";
    case "INVALID_SIGNATURE":
      return "O arquivo não parece ser uma imagem válida.";
    case "INVALID_IMAGE":
      return "Use uma imagem JPG, PNG ou WEBP.";
    default:
      return "Não foi possível enviar a imagem.";
  }
}

export async function POST(request: NextRequest) {
  if (!(await verifyAdminMutation())) {
    return NextResponse.json(
      { success: false, error: "Sessão expirada ou solicitação inválida." },
      { status: 403 },
    );
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_MULTIPART_REQUEST_BYTES) {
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
        error.code === "INVALID_SIGNATURE"
      ) {
        return NextResponse.json(
          { success: false, error: validationMessage(error.code) },
          { status: 400 },
        );
      }

      if (error.code === "DATABASE_NOT_CONFIGURED") {
        return NextResponse.json(
          { success: false, error: "Banco de dados ainda não foi configurado." },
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
