import { createClient } from '@supabase/supabase-js';

/** Cookie-free client for public, cacheable reads (RLS still applies as anon). */
export function publicClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
