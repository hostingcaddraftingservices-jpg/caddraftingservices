import SeoAudit from "@/components/admin/seo/SeoAudit";
import { requireAdmin } from "@/lib/admin-page";
import { getSeoPages } from "@/lib/cms/page-seo";

export default async function AuditPage() {
  await requireAdmin();
  return <SeoAudit pages={await getSeoPages()} />;
}
