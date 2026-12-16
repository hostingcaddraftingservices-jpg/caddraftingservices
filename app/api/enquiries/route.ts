import type { NextRequest } from "next/server";
import { errorResponse, json, sameOrigin } from "@/lib/api";
import { addEnquiry } from "@/lib/cms/store";
import { publicEnquiry } from "@/lib/cms/validate";
import { supabaseReady } from "@/lib/supabase";

/* Simple limit per visitor. It is kept in memory, so it resets when the server restarts. */
const LIMIT = 5;
const WINDOW = 10 * 60 * 1000;
const visits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (visits.size > 5000) visits.clear();
  const recent = (visits.get(ip) ?? []).filter((time) => now - time < WINDOW);
  visits.set(ip, [...recent, now]);
  return recent.length >= LIMIT;
}

export async function POST(request: NextRequest) {
  try {
    if (!sameOrigin(request)) return json({ error: "Request blocked." }, 403);
    if (!supabaseReady && process.env.NODE_ENV !== "development") return json({ error: "The form is not connected yet. Please email us instead." }, 503);
    const body = await request.json();
    // "website" is hidden from people, so only bots fill it in.
    if (body?.website) return json({ ok: true });
    const enquiry = publicEnquiry.parse(body);
    if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown")) {
      return json({ error: "Too many messages. Please wait a few minutes or email us." }, 429);
    }
    await addEnquiry(enquiry);
    return json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
