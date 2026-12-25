import Link from "next/link";
import ImportButton from "@/components/admin/ImportButton";
import { Card, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin-page";
import { listRows } from "@/lib/cms/store";

export default async function Dashboard() {
  const admin = await requireAdmin();
  const [posts, services, enquiries] = await Promise.all([listRows("posts", "admin"), listRows("services", "admin"), listRows("enquiries", "admin")]);
  const live = (rows: { status: string }[]) => rows.filter((r) => r.status === "published").length;
  const cards = [
    { label: "Services", value: services.length, note: `${live(services)} published`, href: "/admin/services" },
    { label: "Blog posts", value: posts.length, note: `${live(posts)} published`, href: "/admin/posts" },
    { label: "Enquiries", value: enquiries.length, note: `${enquiries.filter((e) => e.status === "new").length} new`, href: "/admin/enquiries" },
  ];
  const drafts = posts.filter((p) => p.status === "draft").slice(0, 5);

  return (
    <>
      <PageTitle title="Dashboard" />
      {admin.role === "master" && !posts.length && !services.length && (
        <div className="mb-6">
          <Card title="Your database is empty" note="Copies the starter services, blog posts, menu, and settings into Supabase. You can edit or delete everything later.">
            <ImportButton />
          </Card>
        </div>
      )}
      <ul className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <li key={c.label}>
            <Link href={c.href} className="block rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-brand">
              <span className="font-semibold text-slate-600">{c.label}</span>
              <span className="mt-1 block text-[2.5rem] leading-[1.1] font-black tracking-[-0.04em]">{c.value}</span>
              <span className="text-brand">{c.note}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <Card title="Latest enquiries" action={<Link href="/admin/enquiries" className="font-bold text-brand">View all</Link>}>
          <ul className="divide-y divide-slate-200">
            {enquiries.slice(0, 5).map((e) => (
              <li key={e.id} className="py-3 first:pt-0 last:pb-0"><strong>{e.name}</strong><span className="block truncate text-slate-600">{e.message}</span></li>
            ))}
            {!enquiries.length && <li className="text-slate-500">No enquiries yet.</li>}
          </ul>
        </Card>
        <Card title="Drafts" action={<Link href="/admin/posts/new" className="font-bold text-brand">New post</Link>}>
          <ul className="divide-y divide-slate-200">
            {drafts.map((p) => <li key={p.id} className="py-3 first:pt-0 last:pb-0"><Link href={`/admin/posts/${p.id}`} className="font-bold hover:text-brand">{p.title}</Link></li>)}
            {!drafts.length && <li className="text-slate-500">No drafts waiting.</li>}
          </ul>
        </Card>
      </div>
    </>
  );
}
