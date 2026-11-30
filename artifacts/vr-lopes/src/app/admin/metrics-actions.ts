"use server";

import { getCurrentAdmin } from "./actions";

export interface SiteTrackingSummary {
  gaConfigured: boolean;
  metaPixelConfigured: boolean;
  searchConsoleConfigured: boolean;
  photoUploadConfigured: boolean;
}

export async function getSiteTrackingSummary(): Promise<SiteTrackingSummary | null> {
  const current = await getCurrentAdmin();
  if (!current) return null;

  const gaRaw = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
  const pixelRaw = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";

  return {
    gaConfigured: /^G-[A-Z0-9]+$/i.test(gaRaw),
    metaPixelConfigured: /^\d{5,20}$/.test(pixelRaw),
    searchConsoleConfigured: Boolean(
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim(),
    ),
    photoUploadConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim()),
  };
}
