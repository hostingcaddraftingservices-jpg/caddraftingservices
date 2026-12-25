import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabaseReady = Boolean(url && key);

/** Anonymous client for public pages. Row level security limits it to published content. */
export const publicClient = () => createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
export const canCreateLogins = Boolean(url && serviceKey);
/** Full access, past all database rules. Only for creating logins and setting passwords, after the master admin check. */
export const serviceClient = () => createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

/** Client that acts as the signed-in admin, using the session cookie. */
export async function adminClient() {
  const store = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (items) => {
        try {
          items.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Server components cannot set cookies; proxy.ts refreshes the session instead.
        }
      },
    },
  });
}
