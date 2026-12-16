"use client";

import Link from "next/link";
import { useState } from "react";
import { inputClass, PageTitle, primaryBtn } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import type { Status } from "@/lib/cms/types";

export type ListItem = { id: string; title: string; slug: string; category: string; image: string; status: Status; scheduled: boolean; note: string };

type Props = { title: string; intro: string; table: "posts" | "services"; newLabel: string; items: ListItem[] };

export default function ItemList({ title, intro, table, newLabel, items }: Props) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [limit, setLimit] = useState(50);
  const categories = [...new Set(items.map((i) => i.category).filter(Boolean))];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = items.filter(
    (i) =>
      (status === "all" || (status === "scheduled" ? i.scheduled : i.status === status && !i.scheduled)) &&
      (category === "all" || i.category === category) &&
      words.every((w) => `${i.title} ${i.slug}`.toLowerCase().includes(w)),
  );
  const select = `${inputClass} w-auto!`;

  return (
    <>
      <PageTitle title={title} note={intro}>
        <Link href={`/admin/${table}/new`} className={primaryBtn}><Icon name="plus" size={16} /> {newLabel}</Link>
      </PageTitle>
      <div className="mb-4 flex flex-wrap gap-3">
        <input type="search" aria-label="Search" placeholder="Search by title" value={query} onChange={(e) => setQuery(e.target.value)} className={`${inputClass} max-w-[320px]`} />
        <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} className={select}>
          <option value="all">All statuses</option>
          <option value="published">Published</option>
          {table === "posts" && <option value="scheduled">Scheduled</option>}
          <option value="draft">Draft</option>
        </select>
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)} className={select}>
          <option value="all">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <p className="self-center text-slate-500">{matches.length} of {items.length}</p>
      </div>
      <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {matches.slice(0, limit).map((i) => (
          <li key={i.id}>
            <Link href={`/admin/${table}/${encodeURIComponent(i.id)}`} className="flex items-center gap-4 px-4 py-3 hover:bg-blush">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {i.image ? <img src={i.image} alt="" loading="lazy" className="h-12 w-[72px] shrink-0 rounded-lg object-cover" /> : <span className="h-12 w-[72px] shrink-0 rounded-lg bg-slate-100" />}
              <span className="min-w-0 grow">
                <span className="block truncate font-bold">{i.title}</span>
                <span className="block truncate text-sm text-slate-500">{[i.category, i.note].filter(Boolean).join(", ")}</span>
              </span>
              <span className={`shrink-0 rounded-lg px-2.5 py-1 text-sm font-bold ${i.scheduled ? "bg-amber-100 text-amber-800" : i.status === "published" ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-600"}`}>
                {i.scheduled ? "Scheduled" : i.status === "published" ? "Published" : "Draft"}
              </span>
            </Link>
          </li>
        ))}
        {!matches.length && <li className="px-6 py-10 text-slate-500">{items.length ? "Nothing matches these filters." : "Nothing here yet. Create the first one, or import the starter content from the dashboard."}</li>}
      </ul>
      {matches.length > limit && <button type="button" onClick={() => setLimit(limit + 50)} className="mt-4 font-bold text-brand underline underline-offset-4">Show more</button>}
    </>
  );
}
