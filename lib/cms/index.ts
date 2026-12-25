import "server-only";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { cache } from "react";
import { defaultContent } from "@/lib/cms/defaults";
import { getRow, listRows, readContent } from "@/lib/cms/store";
import type { ContentKey, PostSummary, ServiceSummary, SiteContent } from "@/lib/cms/types";
import { emptyExtra, type SeoExtra } from "@/lib/seo-rules";

/* Read functions for public pages. cache() means one request per page, however many components ask. */

const savedContent = cache(readContent);

export async function getContent<K extends ContentKey>(key: K): Promise<SiteContent[K]> {
  const saved = (await savedContent())[key] as Partial<SiteContent[K]> | undefined;
  return { ...defaultContent[key], ...saved };
}

/** Robots, sharing, schema, and image settings of one page, from Admin > Pages SEO. */
export async function getPageExtra(path: string): Promise<SeoExtra> {
  const saved = await savedContent();
  const find = (key: string) => {
    const extra = saved[`seo:${key}`] as Partial<SeoExtra> | undefined;
    return extra && Object.keys(extra).length > 0 ? extra : undefined;
  };
  // Services are saved as "/services/name", but visitors open "/name" or "/main-service/name".
  return { ...emptyExtra, ...(find(path) ?? find(`/services/${path.split("/").pop()}`)) };
}

const fixedPaths = ["/", "/services", "/blogs", "/about-us", "/contact-us", "/pricing", "/news-updates", "/privacy-policy"];

/** All keywords of one page. The main keyword of a service or post is kept in its own row. */
export async function getPageKeywords(path: string): Promise<string[]> {
  const { keywords } = await getPageExtra(path);
  if (fixedPaths.includes(path) || path.startsWith("/engagement-models")) return keywords;
  const slug = path.split("/").pop() ?? "";
  const row = path.startsWith("/blogs/") ? await getPost(slug) : await getService(slug);
  return [...new Set([row?.focus_keyword ?? "", ...keywords].map((k) => k.trim()).filter(Boolean))];
}

export const getSite = () => getContent("site");

/** Newest first. */
export const getPosts = cache(async () => (await listRows("posts", "public")) as PostSummary[]);
export const getPost = cache((slug: string) => getRow("posts", "slug", slug, "public"));
export const getServices = cache(async () => (await listRows("services", "public")) as ServiceSummary[]);
export const getService = cache((slug: string) => getRow("services", "slug", slug, "public"));

/** Finds links to services that do not exist or are not published, so they are never shown. */
export const deadServiceLink = cache(async () => {
  const live = new Set((await getServices()).map((s) => `/services/${s.slug}`));
  return (href: string) => href.startsWith("/services/") && !live.has(href.split("#")[0]);
});

export const getHome = cache(async () => {
  const [home, isDead] = await Promise.all([getContent("home"), deadServiceLink()]);
  // A card whose service page does not exist yet opens the list of all services.
  return { ...home, services: home.services.map((s) => (isDead(s.href) ? { ...s, href: "/services" } : s)) };
});

/** The menu always shows every label. A label whose service does not exist yet opens the list of all services. */
export const getMenu = cache(async () => {
  const [saved, isDead] = await Promise.all([getContent("menu"), deadServiceLink()]);
  const usable = (saved.columns ?? []).filter((c) => c.links?.length > 0);
  const columns = (usable.length ? usable : defaultContent.menu.columns).map((c) => ({ ...c, links: c.links.map((l) => (isDead(l.href) ? { ...l, href: "/services" } : l)) }));
  return { ...saved, links: saved.links ?? [], promo: { ...defaultContent.menu.promo, ...saved.promo }, columns };
});

/** Sends visitors of an old address to its new one, or shows the 404 page. */
export async function redirectOrNotFound(path: string): Promise<never> {
  const { items } = await getContent("redirects");
  const match = items.find((r) => r.from.replace(/\/$/, "") === path);
  if (match?.temporary) redirect(match.to);
  if (match?.to) permanentRedirect(match.to);
  notFound();
}
