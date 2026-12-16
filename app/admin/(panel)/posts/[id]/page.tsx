import { notFound } from "next/navigation";
import PostEditor from "@/components/admin/PostEditor";
import { requireAdmin } from "@/lib/admin-page";
import { getSite } from "@/lib/cms";
import { emptyPost } from "@/lib/cms/empty";
import { getRow, listRows } from "@/lib/cms/store";
import { SITE_URL } from "@/lib/seo";

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = decodeURIComponent((await params).id);
  const [post, posts, site] = await Promise.all([id === "new" ? emptyPost : getRow("posts", "id", id, "admin"), listRows("posts", "admin"), getSite()]);
  if (!post) notFound();
  return (
    <PostEditor
      key={id}
      post={post}
      topics={[...new Set(posts.map((p) => p.topic))]}
      categories={[...new Set(posts.map((p) => p.category).filter(Boolean))]}
      siteUrl={SITE_URL}
      siteName={site.name}
    />
  );
}
