"use server";

import { z } from "zod";
import { getReadyDb } from "@/lib/db";
import {
  consumeSecurityRateLimit,
  isSameOriginRequest,
  requestFingerprint,
} from "@/lib/security";

const contactAreas = [
  "Construção Residencial de Alto Padrão",
  "Reformas e Manutenção de Condomínios",
  "Obras Públicas, Institucionais e Forças Armadas",
  "Reformas e Manutenção Corporativa / Comercial",
  "Serviços Técnicos (Projetos, Laudos, ART, Inspeções)",
  "Fornecimento de Materiais e Logística",
  "Outros Serviços de Engenharia",
] as const;

const contactMessageSchema = z.object({
  name: z
    .string({ required_error: "Informe seu nome." })
    .trim()
    .min(3, "Informe seu nome completo.")
    .max(120, "O nome deve ter no máximo 120 caracteres."),
  company: z
    .string()
    .trim()
    .max(160, "A empresa deve ter no máximo 160 caracteres.")
    .optional()
    .default(""),
  email: z
    .string({ required_error: "Informe seu e-mail." })
    .trim()
    .email("Informe um e-mail válido.")
    .max(254, "O e-mail deve ter no máximo 254 caracteres."),
  phone: z
    .string({ required_error: "Informe seu telefone." })
    .trim()
    .refine((value) => {
      const digits = value.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 11;
    }, "Informe um telefone válido."),
  area: z.enum(contactAreas, {
    errorMap: () => ({ message: "Selecione uma área de interesse válida." }),
  }),
  message: z
    .string({ required_error: "Escreva uma mensagem." })
    .trim()
    .min(10, "A mensagem deve ter pelo menos 10 caracteres.")
    .max(5000, "A mensagem deve ter no máximo 5000 caracteres."),
  consent: z.boolean().refine(Boolean, "Autorize o contato para enviar a mensagem."),
  website: z.string().max(200).optional().default(""),
});

export async function submitContactMessage(input: unknown) {
  if (!(await isSameOriginRequest())) {
    return {
      success: false,
      error: "Solicitação inválida.",
    };
  }

  const parsed = contactMessageSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Confira os dados informados.",
    };
  }

  const rateLimit = await consumeSecurityRateLimit(
    "contact-form",
    await requestFingerprint(),
    5,
    15 * 60,
  );

  if (!rateLimit.configured) {
    return {
      success: false,
      error: "O formulário está temporariamente indisponível. Tente novamente mais tarde.",
    };
  }

  if (!rateLimit.allowed) {
    return {
      success: false,
      error: "Muitas mensagens foram enviadas deste endereço. Tente novamente mais tarde.",
    };
  }

  // Campo invisivel usado para descartar envios automatizados sem criar registros.
  if (parsed.data.website) {
    return { success: true };
  }

  const emailRateLimit = await consumeSecurityRateLimit(
    "contact-form-email",
    parsed.data.email.toLowerCase(),
    3,
    60 * 60,
  );
  if (!emailRateLimit.allowed) {
    return {
      success: false,
      error: "Já recebemos mensagens deste e-mail. Tente novamente mais tarde.",
    };
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return {
      success: false,
      error: "O formulário está temporariamente indisponível. Tente novamente mais tarde.",
    };
  }

  try {
    await db.execute({
      sql: `INSERT INTO contact_messages (name, company, email, phone, area, message, consent_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
      args: [
        parsed.data.name,
        parsed.data.company,
        parsed.data.email.toLowerCase(),
        parsed.data.phone,
        parsed.data.area,
        parsed.data.message,
        new Date().toISOString(),
      ],
    });
  } catch (error) {
    console.error("Falha ao salvar mensagem de contato:", error);
    return {
      success: false,
      error: "Não foi possível enviar sua mensagem agora. Tente novamente.",
    };
  }

  return { success: true };
}
