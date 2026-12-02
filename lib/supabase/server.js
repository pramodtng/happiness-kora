import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { supabaseConfigured, supabaseKey, supabaseUrl } from "./config";

export async function createSupabaseClient({ writable = false } = {}) {
  await connection();
  const store = await cookies();
  if (!supabaseConfigured) return null;
  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(cookiesToSet) {
        // The admin proxy refreshes cookies for read-only Server Components.
        if (!writable) return;
        for (const { name, value, options } of cookiesToSet) {
          store.set(name, value, options);
        }
      },
    },
  });
}
