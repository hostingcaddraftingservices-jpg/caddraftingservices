"use client";

import Link from "next/link";
import { Card, inputClass, PageTitle, primaryBtn, quietBtn } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import type { Change, LogEntry, LogFilter } from "@/lib/cms/activity";
import { contentForms, documentFields, fieldsForDesign, serviceFields, type Field } from "@/lib/cms/schemas";
import { roleName } from "@/lib/roles";

const actions: Record<string, { label: string; style: string }> = {
  create: { label: "Added", style: "bg-green-100 text-green-800" },
  update: { label: "Edited", style: "bg-sky-100 text-sky-900" },
  publish: { label: "Published", style: "bg-green-100 text-green-800" },
  unpublish: { label: "Set to draft", style: "bg-amber-100 text-amber-900" },
  delete: { label: "Deleted", style: "bg-red-100 text-red-900" },
  login: { label: "Signed in", style: "bg-slate-100 text-slate-700" },
  logout: { label: "Signed out", style: "bg-slate-100 text-slate-700" },
  upload: { label: "Image uploaded", style: "bg-green-100 text-green-800" },
  "delete-image": { label: "Image deleted", style: "bg-red-100 text-red-900" },
  password: { label: "Password changed", style: "bg-amber-100 text-amber-900" },
};
const areas: Record<string, string> = { services: "Service page", posts: "Blog post", site_content: "Settings and SEO", enquiries: "Enquiry", media: "Images", admins: "Users", seo_tasks: "SEO task", session: "Sign-in" };

const basics: Record<string, string> = {
  title: "Title", slug: "URL slug", excerpt: "Short description", category: "Category", parent: "Belongs under", image: "Sharing image", design: "Page design", sort: "Order", status: "Status",
  seo_title: "SEO title", seo_description: "SEO description", focus_keyword: "Focus keyword", content: "Content", takeaways: "Key takeaways", topic: "Topic", cover: "Cover image", cover_alt: "Cover description",
  notes: "Notes", path: "Page", priority: "Priority", assignee: "Assigned to", due: "Due date", source: "Lead source",
  featured: "Featured", published_at: "Publish date", minutes: "Reading time", role: "Role", active: "Access", name: "Name", email: "Email",
};

/** "content.offerings.items.1.title" becomes "3. Service cards > Cards 2 > Title". */
function label(path: string, entry: LogEntry): string {
  const steps = path.split(".");
  let fields: Field[] = [];
  const names: string[] = [];
  if (entry.area === "services" && steps[0] === "content" && steps.length > 1) {
    steps.shift();
    fields = [...documentFields, ...fieldsForDesign(0, serviceFields), ...serviceFields];
  } else if (entry.area === "site_content" && steps[0] === "value") {
    steps.shift();
    fields = Object.hasOwn(contentForms, entry.item_id) ? contentForms[entry.item_id as keyof typeof contentForms].fields : [];
  } else if (basics[steps[0]]) names.push(basics[steps.shift()!]);
  for (const step of steps) {
    if (/^\d+$/.test(step)) names.push(`${names.pop() ?? "Item"} ${Number(step) + 1}`);
    else {
      const field = fields.find((f) => f.name === step);
      names.push(field?.label ?? step);
      fields = field?.fields ?? [];
    }
  }
  return names.join(" › ") || "Value";
}

const plain = (value: string) => value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const time = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

const Changes = ({ list, entry }: { list: Change[]; entry: LogEntry }) => (
  <ul className="divide-y divide-slate-200">
    {list.map((c) => (
      <li key={c.path} className="py-3">
        <p className="text-sm font-bold text-slate-800">{label(c.path, entry)}</p>
        <div className="mt-1.5 grid gap-2 text-[14px] leading-[1.5] sm:grid-cols-2">
          {([["Before", c.before, "border-red-200 bg-red-50"], ["After", c.after, "border-green-200 bg-green-50"]] as const).map(([name, value, style]) => (
            <div key={name} className={`max-h-48 overflow-y-auto rounded-lg border px-3 py-2 break-words ${style}`}>
              <span className="mb-0.5 block text-xs font-bold text-slate-600">{name}</span>
              {value ? plain(value) || value : <em className="text-slate-500">empty</em>}
            </div>
          ))}
        </div>
      </li>
    ))}
  </ul>
);

const href = (l: LogEntry) =>
  l.action === "delete" ? "" : l.area === "services" || l.area === "posts" ? `/admin/${l.area}/${encodeURIComponent(l.item_id)}` : l.area === "site_content" && Object.hasOwn(contentForms, l.item_id) ? `/admin/content/${l.item_id}` : "";
const titleOf = (l: LogEntry) =>
  l.area === "site_content" ? (Object.hasOwn(contentForms, l.item_id) ? contentForms[l.item_id as keyof typeof contentForms].title : l.item_id.startsWith("seo:") ? `Page SEO: ${l.item_id.slice(4)}` : l.item_id) : l.item_title;

type Props = { logs: LogEntry[]; total: number; pageSize: number; error?: string; filter: LogFilter; emails: string[] };

/** Master admin only: who changed what, and when. */
export default function ActivityLog({ logs, total, pageSize, error, filter, emails }: Props) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const pageLink = (page: number) => `/admin/logs?${new URLSearchParams(Object.entries({ ...filter, page: String(page) }).filter((e): e is [string, string] => Boolean(e[1])))}`;
  const select = `${inputClass} w-auto!`;

  return (
    <>
      <PageTitle title="Activity log" note="Who changed what, and when. Nobody can edit or delete these entries in the admin panel. Times are India time." />
      <form action="/admin/logs" className="mb-5 flex flex-wrap items-end gap-3">
        <input type="search" name="q" defaultValue={filter.q} aria-label="Page title" placeholder="Search by page title" className={`${inputClass} max-w-[240px]`} />
        <select name="user" defaultValue={filter.user} aria-label="User" className={select}>
          <option value="">All users</option>
          {emails.map((e) => <option key={e}>{e}</option>)}
          <option value="sql">Supabase SQL Editor</option>
        </select>
        <select name="area" defaultValue={filter.area} aria-label="Section" className={select}>
          <option value="">All sections</option>
          {Object.entries(areas).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
        <select name="action" defaultValue={filter.action} aria-label="Action" className={select}>
          <option value="">All actions</option>
          {Object.entries(actions).map(([id, a]) => <option key={id} value={id}>{a.label}</option>)}
        </select>
        <label className="text-sm text-slate-600">From<input type="date" name="from" defaultValue={filter.from} className={`${select} block`} /></label>
        <label className="text-sm text-slate-600">To<input type="date" name="to" defaultValue={filter.to} className={`${select} block`} /></label>
        <button type="submit" className={primaryBtn}>Filter</button>
        <Link href="/admin/logs" className={quietBtn}>Clear</Link>
      </form>

      {error ? (
        <Card><p role="alert" className="font-semibold text-brand">{error}</p></Card>
      ) : (
        <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {logs.map((l) => {
            const action = actions[l.action] ?? { label: l.action, style: "bg-slate-100 text-slate-700" };
            const own = l.changes.filter((c) => !c.auto);
            const auto = l.changes.filter((c) => c.auto);
            const link = href(l);
            const title = titleOf(l);
            return (
              <li key={l.id} className="px-5 py-4">
                <div className="flex flex-wrap items-start gap-x-4 gap-y-2">
                  <span className={`shrink-0 rounded-lg px-2.5 py-1 text-sm font-bold ${action.style}`}>{action.label}</span>
                  <div className="min-w-[220px] grow">
                    <p className="font-bold">{link ? <Link href={link} className="hover:text-brand">{title}</Link> : title || areas[l.area]}</p>
                    <p className="text-sm text-slate-500">{[title && (areas[l.area] ?? l.area), l.item_path].filter(Boolean).join(", ")}</p>
                  </div>
                  <div className="text-sm sm:text-right">
                    <p className="font-semibold text-slate-800">{l.user_email || "Supabase SQL Editor"}</p>
                    <p className="text-slate-500">{l.user_role && `${roleName(l.user_role)}, `}<time dateTime={l.created_at} suppressHydrationWarning>{time.format(new Date(l.created_at))}</time></p>
                  </div>
                </div>
                {own.length > 0 && (
                  <details className="mt-3 rounded-xl border border-slate-200 bg-[#fdfcfa]">
                    <summary className="cursor-pointer px-4 py-2.5 text-[15px] font-semibold hover:text-brand">{own.length} change{own.length === 1 ? "" : "s"}: {[...new Set(own.map((c) => label(c.path, l).split(" › ")[0]))].slice(0, 4).join(", ")}</summary>
                    <div className="border-t border-slate-200 px-4"><Changes list={own} entry={l} /></div>
                  </details>
                )}
                {auto.length > 0 && (
                  <details className="mt-2 rounded-xl border border-slate-200 bg-slate-50">
                    <summary className="cursor-pointer px-4 py-2.5 text-sm text-slate-600">{auto.length} fields stored for the first time with the new form. Most of them showed on the page before.</summary>
                    <div className="border-t border-slate-200 px-4"><Changes list={auto} entry={l} /></div>
                  </details>
                )}
              </li>
            );
          })}
          {!logs.length && <li className="flex items-center gap-3 px-6 py-10 text-slate-500"><Icon name="clock" size={18} /> No entries for this selection.</li>}
        </ul>
      )}
      {pages > 1 && (
        <nav aria-label="Pages" className="mt-5 flex items-center gap-3">
          {filter.page > 1 && <Link href={pageLink(filter.page - 1)} className={quietBtn}>Newer</Link>}
          <span className="text-slate-600">Page {filter.page} of {pages}</span>
          {filter.page < pages && <Link href={pageLink(filter.page + 1)} className={quietBtn}>Older</Link>}
        </nav>
      )}
    </>
  );
}
