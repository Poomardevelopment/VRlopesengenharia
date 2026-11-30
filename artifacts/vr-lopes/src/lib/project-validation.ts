import "server-only";

import { z } from "zod";
import { PROJECT_STATUSES } from "@/data/project";
import { getYouTubeVideoId, isSafeHttpsUrl } from "@/lib/project-media";

const shortText = (label: string, max: number) =>
  z
    .string({ required_error: `${label} é obrigatório.` })
    .trim()
    .min(1, `${label} é obrigatório.`)
    .max(max, `${label} deve ter no máximo ${max} caracteres.`);

const nonNegativeInteger = (label: string, max: number) =>
  z.coerce
    .number({ invalid_type_error: `${label} deve ser um número.` })
    .int(`${label} deve ser um número inteiro.`)
    .min(0, `${label} não pode ser negativo.`)
    .max(max, `${label} está acima do limite permitido.`);

const imageReferenceSchema = z
  .string()
  .trim()
  .min(1, "A referência da imagem não pode ficar vazia.")
  .max(2048, "A referência da imagem é muito longa.")
  .refine((value) => {
    if (value.startsWith("/") && !value.startsWith("//")) return true;

    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      return false;
    }
  }, "Use uma URL http(s) ou um caminho local iniciado por /.");

function normalizeWebLink(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed.replace(/^http:\/\//i, "https://");
  }
  if (/^[a-z0-9.-]+\.[a-z]{2,}(?:\/.*)?$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

const youtubeUrlSchema = z
  .string()
  .transform(normalizeWebLink)
  .pipe(
    z
      .string()
      .max(2048, "O link do YouTube é muito longo.")
      .refine(
        (value) => !value || Boolean(getYouTubeVideoId(value)),
        "Cole um link válido de vídeo do YouTube.",
      ),
  );

const tour360UrlSchema = z
  .string()
  .transform(normalizeWebLink)
  .pipe(
    z
      .string()
      .max(2048, "O link da visita virtual é muito longo.")
      .refine(
        (value) => !value || isSafeHttpsUrl(value),
        "Cole um link válido para a visita virtual 360°.",
      ),
  );

export const projectInputSchema = z.object({
  title: shortText("Título", 160),
  slug: z
    .string()
    .trim()
    .min(1, "Slug é obrigatório.")
    .max(180, "Slug deve ter no máximo 180 caracteres.")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug inválido."),
  category: z
    .array(shortText("Categoria", 80))
    .min(1, "Informe ao menos uma categoria.")
    .max(12, "Use no máximo 12 categorias."),
  style: shortText("Estilo", 120),
  location: shortText("Localização", 160),
  terrainWidth: z.coerce.number().min(0).max(100000),
  terrainArea: z.coerce.number().min(0).max(100000000),
  quartos: nonNegativeInteger("Quartos", 1000),
  suites: nonNegativeInteger("Suítes", 1000),
  garagem: nonNegativeInteger("Vagas de garagem", 10000),
  pavimentos: z.coerce
    .number({ invalid_type_error: "Pavimentos deve ser um número." })
    .int("Pavimentos deve ser um número inteiro.")
    .min(0, "Pavimentos não pode ser negativo.")
    .max(1000, "Pavimentos está acima do limite permitido."),
  area: z.coerce.number().min(0).max(100000000),
  description: shortText("Descrição", 5000),
  features: z
    .array(shortText("Diferencial", 300))
    .max(40, "Use no máximo 40 diferenciais."),
  images: z
    .array(imageReferenceSchema)
    .min(1, "Informe ao menos uma imagem.")
    .max(120, "Use no máximo 120 imagens."),
  youtubeUrl: youtubeUrlSchema.optional().default(""),
  tour360Url: tour360UrlSchema.optional().default(""),
  status: z.enum(PROJECT_STATUSES),
  tagDestaque: z.string().trim().max(80).optional().default(""),
});

export type ValidProjectInput = z.infer<typeof projectInputSchema>;
