import { createClient } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL, hasSupabase } from "@/lib/env";

/** Cliente anônimo, sem cookies, para conteúdo público. Só enxerga o que o RLS libera. */
export function publicClient() {
  if (!hasSupabase) return null;
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
