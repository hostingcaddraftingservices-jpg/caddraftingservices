import type { NextRequest } from "next/server";
import { z } from "zod";
import { errorResponse, json, sameOrigin } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { adminClient, supabaseReady } from "@/lib/supabase";

const credentials = z.object({ email: z.email("enter a valid email address"), password: z.string().min(1, "is required") });

export async function POST(request: NextRequest) {
  try {
    if (!sameOrigin(request)) return json({ error: "Request blocked." }, 403);
    if (!supabaseReady) return json({ error: "Supabase is not connected yet." }, 503);
    const db = await adminClient();
    const { error } = await db.auth.signInWithPassword(credentials.parse(await request.json()));
    if (error) return json({ error: error.status === 429 ? "Too many attempts. Wait a minute and try again." : "The email or password is wrong." }, 401);
    const admin = await getAdmin();
    if (!admin.ok) {
      await db.auth.signOut({ scope: "local" });
      return json({ error: "This account is not an admin. Run supabase/make-admin.sql for it." }, 403);
    }
    return json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
