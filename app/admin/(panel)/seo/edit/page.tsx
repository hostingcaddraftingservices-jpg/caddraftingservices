import { notFound } from "next/navigation";
import SeoEditor from "@/components/admin/seo/SeoEditor";
import { requireAdmin } from "@/lib/admin-page";
import { getSite } from "@/lib/cms";
import { getSeoPages } from "@/lib/cms/page-seo";
import { SITE_URL } from "@/lib/seo";

export default async function EditPageSeo({ searchParams }: { searchParams: Promise<{ path?: string | string[] }> }) {
  await requireAdmin();
  const { path } = await searchParams;
  const [pages, site] = await Promise.all([getSeoPages(), getSite()]);
  const index = pages.findIndex((p) => p.path === path || p.url === path || p.path === `/services${path}`);
  if (index < 0) notFound();
  return <SeoEditor key={pages[index].path} page={pages[index]} next={pages[index + 1]?.path ?? null} siteUrl={SITE_URL} siteName={site.name} />;
}
