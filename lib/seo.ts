import "server-only";
import type { Metadata } from "next";
import { getContent, getPageExtra, getPageKeywords } from "@/lib/cms";
import { defaultContent } from "@/lib/cms/defaults";

const chosen = process.env.NEXT_PUBLIC_SITE_URL ?? "";
/** On Vercel a missing or "localhost" address is never right, so the domain of the live project is used instead. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (vercel && (!chosen || chosen.includes("localhost")) ? `https://${vercel}` : chosen || "http://localhost:3000").replace(/\/$/, "");

export const absolute = (path: string) => (path.startsWith("/") ? SITE_URL + path : path);

type MetaInput = { title: string; description: string; path: string; image?: string; type?: "website" | "article" };

/** Title, description, canonical, and social tags for one page. */
export const buildMetadata = ({ title, description, path, image, type = "website" }: MetaInput): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type, images: image ? [image] : undefined },
  twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
});

/** The same, with the canonical, robots, and sharing settings from Admin > Pages SEO. */
export async function seoMetadata(input: MetaInput): Promise<Metadata> {
  const [extra, keywords] = await Promise.all([getPageExtra(input.path), getPageKeywords(input.path)]);
  const share = buildMetadata({ ...input, title: extra.ogTitle || input.title, description: extra.ogDescription || input.description, image: extra.ogImage || input.image });
  return {
    ...share,
    title: input.title,
    description: input.description,
    keywords: keywords.length ? keywords : undefined,
    alternates: { canonical: extra.canonical || input.path },
    robots: extra.index && extra.follow ? undefined : { index: extra.index, follow: extra.follow },
  };
}

/** Metadata for fixed pages, editable under Admin > Pages SEO. */
export async function pageMetadata(path: string): Promise<Metadata> {
  const seo = await getContent("seo");
  const find = (from: typeof seo) => (path === "/" ? from : from.pages.find((p) => p.path === path));
  const [page, starter] = [find(seo), find(defaultContent.seo)];
  return seoMetadata({ title: page?.title || starter?.title || seo.title, description: page?.description || starter?.description || seo.description, path, image: seo.ogImage });
}

/** Structured data for search engines. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export const breadcrumbLd = (items: { label: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.label, item: absolute(item.href) })),
});

/** Writes saved image descriptions into images inside rich text. */
export function withAlts<T>(value: T, alts: { src: string; alt: string }[]): T {
  if (!alts.length) return value;
  if (typeof value === "string") {
    if (!value.includes("<img")) return value;
    return value.replace(/<img\b[^>]*>/g, (tag) => {
      const src = tag.match(/\ssrc="([^"]*)"/)?.[1].replace(/&amp;/g, "&");
      const alt = alts.find((a) => a.src === src)?.alt;
      if (!alt) return tag;
      const safe = alt.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      return tag.replace(/\salt="[^"]*"/, "").replace("<img", () => `<img alt="${safe}"`);
    }) as T;
  }
  if (Array.isArray(value)) return value.map((v) => withAlts(v, alts)) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withAlts(v, alts)])) as T;
  return value;
}