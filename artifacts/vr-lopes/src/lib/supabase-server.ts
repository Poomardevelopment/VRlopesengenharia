import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let serverClient: SupabaseClient | null | undefined;

export function getSupabaseServerClient(): SupabaseClient | null {
  if (serverClient !== undefined) return serverClient;

  const url = process.env.SUPABASE_URL?.trim();
  // Supabase's new `sb_secret_...` key replaces the legacy service_role key.
  // Keep the old variable as a compatibility fallback for existing deploys.
  const secretKey =
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !secretKey) {
    serverClient = null;
    return serverClient;
  }

  serverClient = createClient(url, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  return serverClient;
}

export function isDatabaseConfigured(): boolean {
  return getSupabaseServerClient() !== null;
}
