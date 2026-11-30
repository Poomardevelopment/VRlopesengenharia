import "server-only";

import { cache } from "react";
import { getReadyDb } from "@/lib/db";
import { DEFAULT_SITE_SETTINGS, type SiteSettings, siteSettingsSchema } from "@/lib/site-settings";

// Cache em memória por instância do servidor. Após salvar, a instância que salvou
// atualiza na hora; outras instâncias levam no máximo CACHE_TTL_MS.
const CACHE_TTL_MS = 30_000;
let cached: { value: SiteSettings; expiresAt: number } | null = null;

export function clearSiteSettingsCache(): void {
  cached = null;
}

/** Lê as configurações salvas; sem banco ou sem registro, usa os valores padrão. */
export const readSiteSettings = cache(async (): Promise<SiteSettings> => {
  if (cached && cached.expiresAt > Date.now()) return cached.value;

  try {
    const db = await getReadyDb();
    if (!db) return DEFAULT_SITE_SETTINGS;

    const result = await db.execute("SELECT key, value FROM site_settings");
    const stored: Record<string, string> = {};
    for (const row of result.rows) stored[String(row.key)] = String(row.value ?? "");

    const parsed = siteSettingsSchema.safeParse({ ...DEFAULT_SITE_SETTINGS, ...stored });
    const value = parsed.success ? parsed.data : DEFAULT_SITE_SETTINGS;
    cached = { value, expiresAt: Date.now() + CACHE_TTL_MS };
    return value;
  } catch (error) {
    console.error("Falha ao ler as configurações do site:", error);
    return DEFAULT_SITE_SETTINGS;
  }
});
