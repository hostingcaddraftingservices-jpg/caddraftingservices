import { revalidatePath } from "next/cache";
import { adminRoute } from "@/lib/api";
import { runTool } from "@/lib/cms/seo-tools";

/** Vercel stops a function after this many seconds. The AI needs time. */
export const maxDuration = 60;

export const POST = adminRoute(
  async (request, _params, admin) => {
    const result = await runTool(await request.json(), admin);
    if (result && "saved" in result) revalidatePath("/", "layout");
    return result;
  },
  // Tasks and AI answers do not change the website.
  { refresh: false },
);
