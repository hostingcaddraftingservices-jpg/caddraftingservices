import { adminRoute } from "@/lib/api";
import { savePageSeo } from "@/lib/cms/page-seo";

/** Saves the SEO settings of one page. */
export const POST = adminRoute(async (request) => savePageSeo(await request.json()));
