import type { MetadataRoute } from "next";
import { getPageExtra, getPosts, getServices } from "@/lib/cms";
import { fixedPages } from "@/lib/cms/page-seo";
import { absolute, SITE_URL } from "@/lib/seo";

export const revalidate = 300;

/** Leaves out pages that are hidden from Google, switched off in Admin > Pages SEO, or a copy of another page. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, services] = await Promise.all([getPosts(), getServices()]);
  const pages: { path: string; lastModified?: string }[] = [
    ...fixedPages.map(({ path }) => ({ path })),
    ...services.map((s) => ({ path: `/services/${s.slug}`, lastModified: s.updated_at })),
    ...posts.map((p) => ({ path: `/blogs/${p.slug}`, lastModified: p.updated_at })),
  ];
  const entries = await Promise.all(
    pages.map(async ({ path, lastModified }) => {
      const { index, inSitemap, canonical, priority, changefreq } = await getPageExtra(path);
      const url = path === "/" ? SITE_URL : SITE_URL + path;
      const isCopy = canonical !== "" && absolute(canonical).replace(/\/$/, "") !== url;
      return index && inSitemap && !isCopy ? [{ url, lastModified, priority: priority || undefined, changeFrequency: changefreq || undefined }] : [];
    }),
  );
  return entries.flat();
}
