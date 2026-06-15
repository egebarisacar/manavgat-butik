// Cookie-free anon Supabase client for public (vitrin) queries.
// Used in force-static RSC pages where cookies() would cause a dynamic-API clash
// during static export build. (PLAN B10)
import { createClient } from "@supabase/supabase-js";

export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
