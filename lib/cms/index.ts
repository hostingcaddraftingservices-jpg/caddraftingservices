import "server-only";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import { defaultContent } from "@/lib/cms/defaults";
import { getRow, listRows, readContent } from "@/lib/cms/store";
import type { ContentKey, PostSummary, ServiceSummary, SiteContent } from "@/lib/cms/types";

/* Read functions for public pages. cache() means one request per page, however many components ask. */

const savedContent = cache(readContent);

export async function getContent<K extends ContentKey>(key: K): Promise<SiteContent[K]> {
  const saved = (await savedContent())[key] as Partial<SiteContent[K]> | undefined;
  return { ...defaultContent[key], ...saved };
}

export const getHome = () => getContent("home");
export const getSite = () => getContent("site");

/** Newest first. */
export const getPosts = cache(async () => (await listRows("posts", "public")) as PostSummary[]);
export const getPost = cache((slug: string) => getRow("posts", "slug", slug, "public"));
export const getServices = cache(async () => (await listRows("services", "public")) as ServiceSummary[]);
export const getService = cache((slug: string) => getRow("services", "slug", slug, "public"));

/** Sends visitors of an old address to its new one, or shows the 404 page. */
export async function redirectOrNotFound(path: string): Promise<never> {
  const { items } = await getContent("redirects");
  const match = items.find((r) => r.from.replace(/\/$/, "") === path);
  if (match) permanentRedirect(match.to);
  notFound();
}
