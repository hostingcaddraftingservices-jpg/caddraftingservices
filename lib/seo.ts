import "server-only";
import type { Metadata } from "next";
import { getContent } from "@/lib/cms";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const absolute = (path: string) => (path.startsWith("/") ? SITE_URL + path : path);

/** Title, description, canonical, and social tags for one page. */
export const buildMetadata = ({ title, description, path, image, type = "website" }: { title: string; description: string; path: string; image?: string; type?: "website" | "article" }): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type, images: image ? [image] : undefined },
  twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
});

/** Metadata for fixed pages, editable under Admin > Page SEO. */
export async function pageMetadata(path: string): Promise<Metadata> {
  const seo = await getContent("seo");
  const page = seo.pages.find((p) => p.path === path);
  return buildMetadata({ title: page?.title || seo.title, description: page?.description || seo.description, path, image: seo.ogImage });
}

/** Structured data for search engines. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export const breadcrumbLd = (items: { label: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.label, item: absolute(item.href) })),
});
