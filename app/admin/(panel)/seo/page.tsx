import SeoList from "@/components/admin/seo/SeoList";
import { requireAdmin } from "@/lib/admin-page";
import { getSeoPages } from "@/lib/cms/page-seo";

export default async function PagesSeo() {
  await requireAdmin();
  return <SeoList pages={await getSeoPages()} />;
}
