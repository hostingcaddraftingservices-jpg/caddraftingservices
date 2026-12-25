import "server-only";
import { z } from "zod";
import { getContent } from "@/lib/cms";
import { isSafeUrl } from "@/lib/cms/clean";
import { defaultContent } from "@/lib/cms/defaults";
import { listRows, readContent, saveContent, saveRow, StoreError } from "@/lib/cms/store";
import { changeFrequencies, emptyExtra, type SeoExtra, type SeoPage } from "@/lib/seo-rules";

/* Reads and saves the SEO settings of every page for the admin panel. */

export const extraKey = (path: string) => `seo:${path}`;

/** Pages with a fixed address. */
export const fixedPages = [
  { path: "/", label: "Home page", editHref: "/admin/content/home" },
  { path: "/services", label: "All services", editHref: "/admin/services" },
  { path: "/blogs", label: "Blog", editHref: "/admin/posts" },
  { path: "/engagement-models", label: "Engagement models", editHref: "/admin/content/engagement" },
  { path: "/engagement-models/dedicated-cad-teams", label: "Dedicated CAD Teams", editHref: "/admin/content/engagement" },
  { path: "/engagement-models/dedicated-bim-teams", label: "Dedicated BIM Teams", editHref: "/admin/content/engagement" },
  { path: "/engagement-models/project-based", label: "Project-Based Engagement", editHref: "/admin/content/engagement" },
  { path: "/engagement-models/hourly-based", label: "Hourly-Based Engagement", editHref: "/admin/content/engagement" },
  { path: "/about-us", label: "About us", editHref: "/admin/content/about" },
  { path: "/contact-us", label: "Contact us", editHref: "/admin/content/contact" },
  { path: "/pricing", label: "Pricing", editHref: "/admin/content/pricing" },
  { path: "/news-updates", label: "News & updates", editHref: "/admin/content/news" },
  { path: "/privacy-policy", label: "Privacy policy", editHref: "/admin/content/privacy" },
];

const starter = (path: string) => (path === "/" ? defaultContent.seo : defaultContent.seo.pages.find((p) => p.path === path)) ?? { title: "", description: "" };

export async function getSeoPages(): Promise<SeoPage[]> {
  const [saved, seo, site, menu, services, posts] = await Promise.all([readContent(), getContent("seo"), getContent("site"), getContent("menu"), listRows("services", "admin"), listRows("posts", "admin")]);
  const now = new Date().toISOString();
  const extraOf = (path: string): SeoExtra => ({ ...emptyExtra, ...(saved[extraKey(path)] as Partial<SeoExtra> | undefined) });
  const changed = (extra: SeoExtra) => JSON.stringify(Object.entries(extra).sort()) !== JSON.stringify(Object.entries(emptyExtra).sort());

  // Services live at the root or below their main service. The address in the mega menu is the one in use.
  const inMenu = new Map<string, string>();
  for (const column of menu.columns ?? []) {
    for (const { href } of column.links ?? []) {
      const slug = href.split("/").pop() ?? "";
      if (/^\/(?!\/)[a-z0-9/-]+$/.test(href) && !href.startsWith("/services") && slug && !inMenu.has(slug)) inMenu.set(slug, href);
    }
  }

  const main = fixedPages.map(({ path, label, editHref }): SeoPage => {
    const extra = extraOf(path);
    const own = path === "/" ? seo : seo.pages.find((p) => p.path === path);
    const first = starter(path);
    return {
      path,
      url: path,
      section: "Main pages",
      label,
      live: true,
      edited: changed(extra) || (own?.title ?? "") !== first.title || (own?.description ?? "") !== first.description,
      defaults: { title: first.title, description: first.description, image: seo.ogImage },
      seo: { ...extra, title: own?.title ?? "", description: own?.description ?? "" },
      editHref,
    };
  });
  const row = (
    r: { id: string; slug: string; title: string; excerpt: string; seo_title: string; seo_description: string; focus_keyword: string },
    base: string,
    table: "services" | "posts",
    image: string,
    live: boolean,
  ): SeoPage => {
    const extra = extraOf(`${base}/${r.slug}`);
    return {
      path: `${base}/${r.slug}`,
      url: table === "services" ? (inMenu.get(r.slug) ?? `/${r.slug}`) : `${base}/${r.slug}`,
      section: table === "services" ? "Services" : "Blog",
      label: r.title,
      live,
      edited: changed(extra) || Boolean(r.seo_title || r.seo_description || r.focus_keyword),
      defaults: { title: `${r.title} | ${site.name}`, description: r.excerpt, image },
      seo: { ...extra, keywords: [r.focus_keyword, ...extra.keywords].filter(Boolean), title: r.seo_title, description: r.seo_description },
      editHref: `/admin/${table}/${encodeURIComponent(r.id)}`,
    };
  };
  return [
    ...main,
    ...services.map((s) => row(s, "/services", "services", s.image, s.status === "published")),
    ...posts.map((p) => row(p, "/blogs", "posts", p.cover, p.status === "published" && p.published_at !== null && p.published_at <= now)),
  ];
}

const text = (max: number) => z.string().trim().max(max, `must be ${max} characters or fewer`);
const url = text(1000).refine((v) => isSafeUrl(v) && !/^(#|mailto:|tel:)/i.test(v), "must start with / or https://");

const isSchema = (value: string) => {
  if (!value) return true;
  try {
    const data: unknown = JSON.parse(value);
    return Boolean(data) && typeof data === "object";
  } catch {
    return false;
  }
};

const input = z.object({
  path: z.string().max(300),
  title: text(200),
  description: text(400),
  keywords: z.array(text(100).min(1)).max(50, "must be 50 or fewer"),
  canonical: url,
  index: z.boolean(),
  follow: z.boolean(),
  ogTitle: text(200),
  ogDescription: text(400),
  ogImage: url,
  autoSchema: z.boolean(),
  schema: text(20000).refine(isSchema, "is not valid JSON. Check quotes, commas, and brackets."),
  alts: z.array(z.object({ src: z.string().max(2000), alt: text(300) })).max(500),
  inSitemap: z.boolean(),
  priority: z.number().min(0).max(1),
  changefreq: z.enum(changeFrequencies),
});

/** Titles and descriptions stay where they always were: in the service or post, or in the "seo" settings. */
export async function savePageSeo(body: unknown) {
  const { path, title, description, keywords, ...rest } = input.parse(body);
  const extra = { ...rest, alts: rest.alts.filter((a) => a.alt) };
  const [, base, slug] = path.match(/^\/(services|blogs)\/([^/]+)$/) ?? [];
  if (base) {
    const table = base === "services" ? "services" : "posts";
    const row = (await listRows(table, "admin")).find((r) => r.slug === slug);
    if (!row) throw new StoreError("This page no longer exists.", 404);
    await saveRow(table, { id: row.id, seo_title: title, seo_description: description, focus_keyword: keywords[0] ?? "" });
    await saveContent(extraKey(path), { ...extra, keywords: keywords.slice(1) } satisfies SeoExtra);
    return;
  }
  if (!fixedPages.some((p) => p.path === path)) throw new StoreError("This page no longer exists.", 404);
  const seo = await getContent("seo");
  await saveContent("seo", path === "/" ? { ...seo, title, description } : { ...seo, pages: [...seo.pages.filter((p) => p.path !== path), { path, title, description }] });
  await saveContent(extraKey(path), { ...extra, keywords } satisfies SeoExtra);
}

/** Keeps the settings when the address of a page changes. Without a new address, they are cleared. */
export async function movePageSeo(from: string, to?: string) {
  const extra = (await readContent())[extraKey(from)] as Partial<SeoExtra> | undefined;
  if (!extra || !Object.keys(extra).length) return;
  if (to) await saveContent(extraKey(to), { ...extra, canonical: extra.canonical?.replace(/\/$/, "").endsWith(from) ? "" : (extra.canonical ?? "") });
  await saveContent(extraKey(from), {});
}

