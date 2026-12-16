import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleView from "@/components/blog/ArticleView";
import ServiceView from "@/components/service/ServiceView";
import SiteShell from "@/components/site/SiteShell";
import { requireAdmin } from "@/lib/admin-page";
import { getRow } from "@/lib/cms/store";

/** Shows a draft exactly as visitors will see it. */
export default async function PreviewPage({ params }: { params: Promise<{ table: string; id: string }> }) {
  await requireAdmin();
  const { table, id } = await params;
  const key = decodeURIComponent(id);
  const [post, service] = [table === "posts" ? await getRow("posts", "id", key, "admin") : null, table === "services" ? await getRow("services", "id", key, "admin") : null];
  if (!post && !service) notFound();
  return (
    <SiteShell>
      {post ? <ArticleView post={post} /> : service && <ServiceView service={service} />}
      <p className="fixed bottom-5 left-5 z-[1100] rounded-xl bg-night px-5 py-3 font-semibold text-white shadow-lg">
        Preview. <Link href={`/admin/${table}/${id}`} className="underline">Back to the editor</Link>
      </p>
    </SiteShell>
  );
}
