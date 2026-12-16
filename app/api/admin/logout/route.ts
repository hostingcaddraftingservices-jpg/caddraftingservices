import type { NextRequest } from "next/server";
import { json, sameOrigin } from "@/lib/api";
import { adminClient, supabaseReady } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return json({ error: "Request blocked." }, 403);
  if (supabaseReady) await (await adminClient()).auth.signOut({ scope: "local" });
  return json({ ok: true });
}
