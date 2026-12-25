import type { NextRequest } from "next/server";
import { json, sameOrigin } from "@/lib/api";
 import { adminClient, supabaseReady } from "@/lib/supabase";
import { logEvent } from "@/lib/cms/activity";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return json({ error: "Request blocked." }, 403);
  if (supabaseReady) {
    await logEvent("logout");
    await (await adminClient()).auth.signOut({ scope: "local" });
  }
  return json({ ok: true });
}
