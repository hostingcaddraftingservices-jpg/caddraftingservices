import KeywordList from "@/components/admin/seo/KeywordList";
import { requireAdmin } from "@/lib/admin-page";
import { getSeoPages } from "@/lib/cms/page-seo";

export default async function KeywordsPage() {
  await requireAdmin();
  return <KeywordList pages={await getSeoPages()} />;
}
