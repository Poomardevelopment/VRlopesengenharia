const MAX_SIDE = 2000;
const QUALITY = 0.82;

function encode(canvas: HTMLCanvasElement, type: string): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, QUALITY));
}

/**
 * Reduz a foto no navegador antes do envio: o site serve o arquivo original, e a
 * Vercel recusa requisições acima de ~4,5 MB. Se algo falhar, devolve o original
 * e o servidor aplica as validações de sempre.
 */
export async function shrinkImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;

  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    // Navegadores sem codificação WebP devolvem PNG; nesse caso mantém o original.
    const blob = await encode(canvas, "image/webp");
    if (!blob || blob.type !== "image/webp" || blob.size >= file.size) return file;

    return new File([blob], file.name.replace(/\.\w+$/, "") + ".webp", { type: blob.type });
  } catch {
    return file;
  }
}
