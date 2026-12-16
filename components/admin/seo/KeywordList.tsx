"use client";

import Link from "next/link";
import { useState } from "react";
import { inputClass, PageTitle } from "@/components/admin/ui";
import { editHref, type SeoPage } from "@/lib/seo-rules";

/** Every keyword with the pages that use it. */
export default function KeywordList({ pages }: { pages: SeoPage[] }) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState("all");

  const byKeyword = new Map<string, { keyword: string; main: SeoPage[]; extra: SeoPage[] }>();
  pages.forEach((page) =>
    page.seo.keywords.forEach((keyword, i) => {
      const key = keyword.toLowerCase();
      const entry = byKeyword.get(key) ?? { keyword, main: [], extra: [] };
      (i === 0 ? entry.main : entry.extra).push(page);
      byKeyword.set(key, entry);
    }),
  );
  const all = [...byKeyword.values()].sort((a, b) => a.keyword.localeCompare(b.keyword));
  const twice = all.filter((k) => k.main.length > 1);
  const without = pages.filter((p) => !p.seo.keywords.length);
  const matches = (text: string) => text.toLowerCase().includes(query.trim().toLowerCase());
  const keywords = (view === "twice" ? twice : all).filter((k) => matches(`${k.keyword} ${[...k.main, ...k.extra].map((p) => `${p.label} ${p.path}`).join(" ")}`));
  const missing = without.filter((p) => matches(`${p.label} ${p.path}`));
  const views = [
    { id: "all", label: "All keywords", count: all.length },
    { id: "twice", label: "Main keyword used twice", count: twice.length },
    { id: "missing", label: "Pages without a keyword", count: without.length },
  ];
  const pageLink = (p: SeoPage, main: boolean) => (
    <li key={p.path} className="flex items-baseline gap-2">
      <Link href={editHref(p.path)} className="min-w-0 truncate font-semibold hover:text-brand hover:underline">{p.label}</Link>
      {main && <span className="shrink-0 text-sm font-bold text-brand">Main</span>}
    </li>
  );

  return (
    <>
      <PageTitle title="Keywords" note="Which page should be found for which words. Give every page its own main keyword, so your pages do not compete with each other." />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Show" className="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
          {views.map((v) => (
            <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => setView(v.id)} className={`rounded-lg px-3 py-1.5 text-[15px] font-bold transition-colors ${view === v.id ? "bg-brand text-white" : "text-slate-600 hover:text-slate-900"}`}>
              {v.label} <span className={view === v.id ? "text-white/85" : "text-slate-500"}>{v.count}</span>
            </button>
          ))}
        </div>
        <input type="search" aria-label="Search" placeholder="Search keyword or page" value={query} onChange={(e) => setQuery(e.target.value)} className={`${inputClass} max-w-[300px]`} />
      </div>
      <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {view === "missing"
          ? missing.map((p) => (
              <li key={p.path}>
                <Link href={editHref(p.path)} className="flex items-center justify-between gap-5 px-5 py-3.5 hover:bg-blush">
                  <span className="min-w-0"><span className="block truncate font-bold">{p.label}</span><span className="block truncate text-sm text-slate-500">{p.path}</span></span>
                  <span className="shrink-0 font-bold text-brand">Add keyword</span>
                </Link>
              </li>
            ))
          : keywords.map((k) => (
              <li key={k.keyword} className="grid gap-x-8 gap-y-1 px-5 py-3.5 md:grid-cols-[1fr_1.4fr]">
                <span className="font-bold">
                  {k.keyword}
                  {k.main.length > 1 && <span className="ml-2 rounded-lg bg-amber-100 px-2 py-0.5 text-sm text-amber-800">{k.main.length} pages compete</span>}
                </span>
                <ul className="min-w-0 space-y-1">{k.main.map((p) => pageLink(p, true))}{k.extra.map((p) => pageLink(p, false))}</ul>
              </li>
            ))}
        {!(view === "missing" ? missing : keywords).length && <li className="px-6 py-10 text-slate-500">{query ? "Nothing matches your search." : view === "all" ? "No keywords yet. Open a page under Pages SEO and add its main keyword." : view === "twice" ? "Every main keyword belongs to one page only." : "Every page has a keyword."}</li>}
      </ul>
    </>
  );
}
