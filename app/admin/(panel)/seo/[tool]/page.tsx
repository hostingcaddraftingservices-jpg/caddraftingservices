import { notFound } from "next/navigation";
import ContentBrief from "@/components/admin/seo/ContentBrief";
import LeadReport from "@/components/admin/seo/LeadReport";
import LinkMap from "@/components/admin/seo/LinkMap";
import MetaWriter from "@/components/admin/seo/MetaWriter";
import TaskBoard from "@/components/admin/seo/TaskBoard";
import { requireAdmin } from "@/lib/admin-page";
import { aiReady } from "@/lib/ai";
import { getSeoPages } from "@/lib/cms/page-seo";
import { listTasks } from "@/lib/cms/seo-tools";
import { listRows } from "@/lib/cms/store";

export default async function SeoToolPage({ params }: { params: Promise<{ tool: string }> }) {
  await requireAdmin();
  const { tool } = await params;
  if (tool === "leads") {
    // Only what the report needs goes to the browser, without names and messages.
    const leads = (await listRows("enquiries", "admin")).map(({ page, service, status, created_at, source }) => ({ page, service, status, created_at, source: source ?? null }));
    return <LeadReport leads={leads} />;
  }
  if (tool === "links") return <LinkMap pages={await getSeoPages()} />;
  if (tool === "writer") return <MetaWriter pages={await getSeoPages()} ready={aiReady} />;
  if (tool === "brief") return <ContentBrief ready={aiReady} />;
  if (tool === "tasks") {
    const [{ tasks, problem }, pages] = await Promise.all([listTasks(), getSeoPages()]);
    return <TaskBoard initial={tasks} problem={problem} pages={pages.map((p) => ({ url: p.url, label: p.label }))} />;
  }
  notFound();
}
