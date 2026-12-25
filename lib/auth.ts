import "server-only";
import { headers } from "next/headers";
import type { Role } from "@/lib/roles";
import { adminClient, supabaseReady } from "@/lib/supabase";

export type AdminState =
  | { ok: true; id: string; email: string; role: Role; local: boolean }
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
      ? { ok: true, id: "", email: "Local test mode", role: "master", local: true }
      : { ok: false, reason: "not-configured" };
  }
  const db = await adminClient();
  const { data } = await db.auth.getUser();
  if (!data.user) return { ok: false, reason: "signed-out" };
  const [{ data: admin }, { data: role, error }] = await Promise.all([db.rpc("is_admin"), db.rpc("admin_role")]);
  if (admin !== true) return { ok: false, reason: "not-admin" };
  // Before admin-users-logs-query.txt was run, there are no roles yet and every admin may do everything.
  const noRoles = error?.code === "PGRST202";
  return { ok: true, id: data.user.id, email: data.user.email ?? "", role: noRoles || role === "master" ? "master" : "marketing", local: false };
}
