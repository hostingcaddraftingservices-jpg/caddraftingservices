import type { MetadataRoute } from "next";
import { getPosts, getServices } from "@/lib/cms";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, services] = await Promise.all([getPosts(), getServices()]);
  return [
    ...["", "/services", "/blogs", "/pricing", "/news-updates", "/privacy-policy"].map((path) => ({ url: SITE_URL + path })),
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: s.updated_at })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blogs/${p.slug}`, lastModified: p.updated_at })),
  ];
}
