import ItemList from "@/components/admin/ItemList";
import { requireAdmin } from "@/lib/admin-page";
import { listRows } from "@/lib/cms/store";
import { formatDate } from "@/lib/format";

export default async function PostsPage() {
  await requireAdmin();
  const posts = await listRows("posts", "admin");
  const now = new Date().toISOString();
  return (
    <ItemList
      title="Blog posts"
      intro="Write, schedule, and edit articles."
      table="posts"
      newLabel="New post"
      items={posts.map((p) => ({
        id: p.id, title: p.title, slug: p.slug, category: p.category, image: p.cover, status: p.status,
        scheduled: p.status === "published" && p.published_at !== null && new Date(p.published_at).toISOString() > now,
        note: formatDate(p.published_at) + (p.featured ? ", featured" : ""),
      }))}
    />
  );
}
