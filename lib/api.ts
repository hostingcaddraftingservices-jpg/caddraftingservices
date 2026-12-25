import "server-only";
import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getAdmin, type AdminState } from "@/lib/auth";
import { StoreError } from "@/lib/cms/store";

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });

/** Blocks form posts sent from other websites. */
export function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  return !origin || new URL(origin).host === request.headers.get("host");
}

export type Admin = Extract<AdminState, { ok: true }>;
export const masterOnly = "Only a master admin can do this.";

type Context<P> = { params: Promise<P> };

/** Wraps every admin endpoint: checks the admin, handles errors, and refreshes the public pages after a change. */
export function adminRoute<P = object>(handler: (request: NextRequest, params: P, admin: Admin) => Promise<unknown>, options: { role?: "master"; /** false when nothing on the website changes */ refresh?: boolean } = {}) {
  return async (request: NextRequest, context: Context<P>) => {
    try {
      if (!sameOrigin(request)) return json({ error: "Request blocked." }, 403);
      const admin = await getAdmin();
      if (!admin.ok) return json({ error: "Please sign in again." }, admin.reason === "not-admin" ? 403 : 401);
      if (options.role === "master" && admin.role !== "master") return json({ error: masterOnly }, 403);
      const result = await handler(request, await context.params, admin);
      if (request.method !== "GET" && options.refresh !== false) revalidatePath("/", "layout");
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
