import "server-only";
import { headers } from "next/headers";
import { adminClient, supabaseReady } from "@/lib/supabase";

export type AdminState =
  | { ok: true; email: string; local: boolean }
  | { ok: false; reason: "signed-out" | "not-admin" | "not-configured" };

/**
 * Who is asking? With Supabase: a signed-in user listed in the "admins" table.
 * Without Supabase: only `npm run dev` opened on this computer, so the panel can be tried out.
 */
export async function getAdmin(): Promise<AdminState> {
  if (!supabaseReady) {
    const host = (await headers()).get("host") ?? "";
    const onThisComputer = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
    return process.env.NODE_ENV === "development" && onThisComputer
      ? { ok: true, email: "Local test mode", local: true }
      : { ok: false, reason: "not-configured" };
  }
  const db = await adminClient();
  const { data } = await db.auth.getUser();
  if (!data.user) return { ok: false, reason: "signed-out" };
  const { data: admin } = await db.rpc("is_admin");
  return admin === true ? { ok: true, email: data.user.email ?? "", local: false } : { ok: false, reason: "not-admin" };
}
