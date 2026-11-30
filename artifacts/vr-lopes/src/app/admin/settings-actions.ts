"use server";

import { revalidatePath } from "next/cache";
import { getReadyDb } from "@/lib/db";
import { type SiteSettings, siteSettingsSchema } from "@/lib/site-settings";
import { clearSiteSettingsCache } from "@/lib/site-settings-server";
import { verifyAdminMutation } from "./actions";

export async function updateSiteSettings(
  input: SiteSettings,
): Promise<{ success: true; data: SiteSettings } | { success: false; error: string }> {
  if (!(await verifyAdminMutation())) {
    return { success: false, error: "Sessão expirada." };
  }

  const parsed = siteSettingsSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message || "Dados inválidos." };
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return { success: false, error: "Banco de dados indisponível." };
  }

  try {
    await db.batch(
      Object.entries(parsed.data).map(([key, value]) => ({
        sql: `INSERT INTO site_settings (key, value) VALUES (?, ?)
              ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
        args: [key, value],
      })),
    );
    clearSiteSettingsCache();
    revalidatePath("/", "layout");
    return { success: true, data: parsed.data };
  } catch (error) {
    console.error("Falha ao salvar as configurações do site:", error);
    return { success: false, error: "Não foi possível salvar as alterações." };
  }
}
