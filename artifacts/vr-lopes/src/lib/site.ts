const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = (configuredSiteUrl || "https://www.vrlopes.com").replace(/\/+$/, "");
export const SITE_NAME = "VR Lopes Engenharia";
