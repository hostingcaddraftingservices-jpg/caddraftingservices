import "server-only";
import type { Role } from "@/lib/roles";
import { StoreError } from "@/lib/cms/store";
import { adminClient, supabaseReady } from "@/lib/supabase";

/* Users and activity log of the admin panel. The database writes the log by itself, see admin-users-logs-query.txt. */

export type AdminUser = { user_id: string; email: string; name: string; role: Role; active: boolean; created_at: string };
export type Change = { path: string; before: string | null; after: string | null; auto?: boolean };
export type LogEntry = {
  id: number; created_at: string; user_email: string; user_role: string; action: string; area: string;
  item_id: string; item_title: string; item_path: string; changes: Change[];
};
export type LogFilter = { user?: string; area?: string; action?: string; q?: string; from?: string; to?: string; page: number };

export const PAGE_SIZE = 30;
const missing = (code?: string) => code === "PGRST205" || code === "PGRST204" || code === "42P01" || code === "42703" || code === "42501";
const setup = "Run admin-users-logs-query.txt in the Supabase SQL Editor first.";

export async function listUsers(): Promise<{ users: AdminUser[]; error?: string }> {
  if (!supabaseReady) return { users: [], error: "Users need Supabase. It is not connected on this computer." };
  const { data, error } = await (await adminClient()).from("admins").select("user_id,email,name,role,active,created_at").order("created_at");
  if (error) return { users: [], error: missing(error.code) ? setup : `Database error: ${error.message}` };
  return { users: data as AdminUser[] };
}

/** Days are counted in India time. */
export async function listLogs(filter: LogFilter): Promise<{ logs: LogEntry[]; total: number; error?: string }> {
  if (!supabaseReady) return { logs: [], total: 0, error: "The activity log needs Supabase. It is not connected on this computer." };
  const start = (filter.page - 1) * PAGE_SIZE;
  let query = (await adminClient())
    .from("activity_logs")
    .select("id,created_at,user_email,user_role,action,area,item_id,item_title,item_path,changes", { count: "exact" })
    .order("id", { ascending: false })
    .range(start, start + PAGE_SIZE - 1);
  if (filter.user === "sql") query = query.eq("user_email", "");
  else if (filter.user) query = query.eq("user_email", filter.user);
  if (filter.area) query = query.eq("area", filter.area);
  if (filter.action) query = query.eq("action", filter.action);
  if (filter.q) query = query.ilike("item_title", `%${filter.q.replace(/[\\%_]/g, "\\$&")}%`);
  const day = /^\d{4}-\d{2}-\d{2}$/;
  if (filter.from && day.test(filter.from)) query = query.gte("created_at", `${filter.from}T00:00:00+05:30`);
  if (filter.to && day.test(filter.to)) query = query.lte("created_at", `${filter.to}T23:59:59.999+05:30`);
  const { data, error, count } = await query;
  // A page number past the end is simply empty.
  if (error?.code === "PGRST103") return { logs: [], total: count ?? 0 };
  if (error) return { logs: [], total: 0, error: missing(error.code) ? setup : `Database error: ${error.message}` };
  return { logs: data as LogEntry[], total: count ?? 0 };
}

/** Sign-ins, images, and passwords. A problem here never stops the action itself. */
export async function logEvent(action: "login" | "logout" | "upload" | "delete-image" | "password", title = "") {
  if (!supabaseReady) return;
  try {
    const { error } = await (await adminClient()).rpc("log_event", { p_action: action, p_title: title });
    if (error && error.code !== "PGRST202") console.error("activity log:", error.message);
  } catch (error) {
    console.error("activity log:", error);
  }
}

export const userError = (error: { code?: string; message: string }): never => {
  if (error.code === "23505") throw new StoreError("This person already has access.", 409);
  if (error.code === "P0001") throw new StoreError(error.message, 400);
  if (missing(error.code)) throw new StoreError(setup, 503);
  throw new StoreError(`Database error: ${error.message}`);
};
