import { notFound } from "next/navigation";
import ServiceEditor from "@/components/admin/ServiceEditor";
import { requireAdmin } from "@/lib/admin-page";
import { getSite } from "@/lib/cms";
import { emptyService } from "@/lib/cms/empty";
import { getRow, listRows } from "@/lib/cms/store";
import { SITE_URL } from "@/lib/seo";

export default async function EditService({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = decodeURIComponent((await params).id);
  const [service, services, site] = await Promise.all([id === "new" ? emptyService : getRow("services", "id", id, "admin"), listRows("services", "admin"), getSite()]);
  if (!service) notFound();
  return (
    <ServiceEditor
      key={id}
      service={service}
      parents={services.map(({ slug, title }) => ({ slug, title }))}
      categories={[...new Set(services.map((s) => s.category).filter(Boolean))]}
      siteUrl={SITE_URL}
      siteName={site.name}
    />
  );
}
