import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Public project config. The publishable key is safe in the browser;
// row-level security is what protects the data. Env vars override these.
const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://uocdpkurecesjxkloksv.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "sb_publishable_TAUR50i84vwjasRVU_IrtA_zTyV2Ksn";

let browserClient: SupabaseClient | null = null;

/** Browser client (publishable key + RLS). */
export function getSupabaseBrowser(): SupabaseClient {
  browserClient ??= createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  return browserClient;
}

/** Server client. Service role bypasses RLS — server routes only, never import in client components. */
export function getSupabaseServer(): SupabaseClient | null {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) return null;
  return createClient(SUPABASE_URL, key, { auth: { persistSession: false } });
}
