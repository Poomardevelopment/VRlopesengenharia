import { z } from "zod";
import { COMPANY_INFO } from "@/data/services";

/** Dados de contato e redes sociais editáveis em /admin. */
export interface SiteSettings {
  /** Somente dígitos, com DDI e DDD (ex.: 5592981141243). */
  whatsapp: string;
  email: string;
  instagramUrl: string;
  /** Vazio = não aparece no site. */
  facebookUrl: string;
  linkedinUrl: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  whatsapp: COMPANY_INFO.whatsappNumber,
  email: "",
  instagramUrl: COMPANY_INFO.instagramUrl,
  facebookUrl: "",
  linkedinUrl: "",
};

export function whatsappHref(settings: SiteSettings, text?: string): string {
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${settings.whatsapp}${query}`;
}

export function phoneHref(settings: SiteSettings): string {
  return `tel:+${settings.whatsapp}`;
}

/** 5592981141243 -> (92) 98114-1243 */
export function formatPhone(digits: string): string {
  const local = digits.slice(2);
  return `(${local.slice(0, 2)}) ${local.slice(2, -4)}-${local.slice(-4)}`;
}

/** https://www.instagram.com/vrlopes.engenharia -> @vrlopes.engenharia */
export function instagramHandle(url: string): string {
  return `@${url.replace(/\/+$/, "").split("/").pop() ?? ""}`;
}

function normalizeWhatsapp(value: string): string {
  const digits = value.replace(/\D/g, "");
  // 10 ou 11 dígitos = número brasileiro digitado sem o 55.
  return digits.length === 10 || digits.length === 11 ? `55${digits}` : digits;
}

/** Aceita o endereço completo ou sem "https://"; devolve null se for de outro domínio. */
function normalizeSocialUrl(value: string, domain: string): string | null {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    const host = url.hostname.toLowerCase();
    if (host !== domain && !host.endsWith(`.${domain}`)) return null;
    if (url.pathname === "/") return null;
    url.protocol = "https:";
    return url.toString().replace(/\/+$/, "");
  } catch {
    return null;
  }
}

function optionalSocialUrl(domain: string, label: string) {
  return z
    .string()
    .trim()
    .max(300, `O link do ${label} é muito longo.`)
    .transform((value, ctx) => {
      if (!value) return "";
      const url = normalizeSocialUrl(value, domain);
      if (url) return url;
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Informe o link do perfil no ${label} (ex.: ${domain}/suaempresa).`,
      });
      return z.NEVER;
    });
}

export const siteSettingsSchema = z.object({
  whatsapp: z
    .string()
    .transform(normalizeWhatsapp)
    .pipe(z.string().regex(/^55\d{10,11}$/, "Informe o número com DDD (ex.: (92) 98114-1243).")),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "O e-mail é muito longo.")
    .refine(
      (value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      "Informe um e-mail válido.",
    ),
  instagramUrl: z
    .string()
    .trim()
    .max(300, "O link do Instagram é muito longo.")
    .transform((value, ctx) => {
      // Aceita "@perfil" ou "perfil" além do link. Um valor com "instagram.com" é tratado como link.
      const handle = /^@?([a-z0-9._]{1,30})$/i.exec(value)?.[1];
      const url =
        handle && !/instagram\.com/i.test(handle)
          ? `https://www.instagram.com/${handle}`
          : normalizeSocialUrl(value, "instagram.com");
      if (url) return url.split("?")[0].replace(/\/+$/, "");
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Informe o @ do Instagram ou o link do perfil.",
      });
      return z.NEVER;
    }),
  facebookUrl: optionalSocialUrl("facebook.com", "Facebook"),
  linkedinUrl: optionalSocialUrl("linkedin.com", "LinkedIn"),
});
