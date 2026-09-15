import "server-only";

// Compatibilidade para imports antigos. O cliente com privilégios nunca pode
// ser criado em código compartilhado com o navegador.
export {
  getSupabaseServerClient,
  isDatabaseConfigured as isSupabaseConfigured,
} from "@/lib/supabase-server";
