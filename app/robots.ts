import type { MetadataRoute } from "next";
import { getContent } from "@/lib/cms";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 300;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { robotsBlocked } = await getContent("seo");
  // "/" alone would hide the whole website, so it is left out.
  const blocked = robotsBlocked.map((p) => p.trim()).filter((p) => /^\/[^\s]+$/.test(p));
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/search", ...blocked] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
