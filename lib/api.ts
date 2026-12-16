import "server-only";
import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getAdmin } from "@/lib/auth";
import { StoreError } from "@/lib/cms/store";

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });

/** Blocks form posts sent from other websites. */
export function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  return !origin || new URL(origin).host === request.headers.get("host");
}

type Context<P> = { params: Promise<P> };

/** Wraps every admin endpoint: checks the admin, handles errors, and refreshes the public pages after a change. */
export function adminRoute<P = object>(handler: (request: NextRequest, params: P) => Promise<unknown>) {
  return async (request: NextRequest, context: Context<P>) => {
    try {
      if (!sameOrigin(request)) return json({ error: "Request blocked." }, 403);
      const admin = await getAdmin();
      if (!admin.ok) return json({ error: "Please sign in again." }, admin.reason === "not-admin" ? 403 : 401);
      const result = await handler(request, await context.params);
      if (request.method !== "GET") revalidatePath("/", "layout");
      return json(result ?? { ok: true });
    } catch (error) {
      return errorResponse(error);
    }
  };
}

export function errorResponse(error: unknown) {
  if (error instanceof z.ZodError) {
    const issue = error.issues[0];
    return json({ error: `${issue.path.join(" > ") || "Form"}: ${issue.message}` }, 400);
  }
  if (error instanceof StoreError) return json({ error: error.message }, error.status);
  if (error instanceof SyntaxError) return json({ error: "The request could not be read." }, 400);
  console.error(error);
  return json({ error: "Something went wrong. Please try again." }, 500);
}
