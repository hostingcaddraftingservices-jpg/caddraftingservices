"use client";

import Link from "next/link";
import { useState } from "react";
import { inputClass, PageTitle } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { checkPages, DESCRIPTION, descriptionOf, editHref, inRange, needsWork, type SeoPage, TITLE, titleOf } from "@/lib/seo-rules";

export const ScoreBadge = ({ score }: { score: number }) => (
  <span className={`shrink-0 rounded-lg px-2.5 py-1 text-sm font-bold ${score >= 80 ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>{score}/100</span>
);

export default function SeoList({ pages }: { pages: SeoPage[] }) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("all");
  const [section, setSection] = useState("all");
  const [limit, setLimit] = useState(50);

  const reports = checkPages(pages);
  const tabs = [
    { id: "all", label: "All", test: () => true },
    { id: "edited", label: "Edited", test: (r: (typeof reports)[number]) => r.page.edited },
    { id: "work", label: "Needs work", test: needsWork },
    { id: "noindex", label: "Noindex", test: (r: (typeof reports)[number]) => !r.page.seo.index },
  ];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = reports
    .filter(tabs.find((t) => t.id === tab)!.test)
    .filter(({ page: p }) => (section === "all" || p.section === section) && words.every((w) => `${p.label} ${p.path} ${titleOf(p)}`.toLowerCase().includes(w)));

  return (
    <>
      <PageTitle title="Pages SEO" note="Meta tags, robots, Open Graph, schema, and image alt text for every page. New services and posts appear here by themselves." />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Show" className="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
          {tabs.map((t) => (
            <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)} className={`rounded-lg px-3 py-1.5 text-[15px] font-bold transition-colors ${tab === t.id ? "bg-brand text-white" : "text-slate-600 hover:text-slate-900"}`}>
              {t.label} <span className={tab === t.id ? "text-white/85" : "text-slate-500"}>{reports.filter(t.test).length}</span>
            </button>
          ))}
        </div>
        <input type="search" aria-label="Search" placeholder="Search page, URL, title" value={query} onChange={(e) => setQuery(e.target.value)} className={`${inputClass} max-w-[300px]`} />
        <select aria-label="Section" value={section} onChange={(e) => setSection(e.target.value)} className={`${inputClass} w-auto!`}>
          <option value="all">All sections</option>
          {[...new Set(pages.map((p) => p.section))].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {matches.slice(0, limit).map(({ page: p, score }) => {
          const [title, description] = [titleOf(p), descriptionOf(p)];
          const counter = (length: number, range: { min: number; max: number }) => <span className={inRange(length, range) ? "text-green-700" : "text-amber-800"}>{length}/{range.max}</span>;
          return (
            <li key={p.path}>
              <Link href={editHref(p.path)} className="flex items-center gap-5 px-5 py-4 hover:bg-blush">
                <span className="min-w-0 grow">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-bold">{p.label}</span>
                    {p.edited && <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-sm font-semibold text-slate-600">Edited</span>}
                    {!p.live && <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-sm font-semibold text-slate-600">Not published</span>}
                    {!p.seo.index && <span className="rounded-lg bg-amber-100 px-2 py-0.5 text-sm font-semibold text-amber-800">Noindex</span>}
                  </span>
                  <span className="block truncate text-sm text-slate-500">{p.path}</span>
                  <span className="mt-1.5 block truncate text-[#1a0dab]">{title}</span>
                  <span className="block truncate text-sm text-slate-600">{description || "No description"}</span>
                </span>
                <span className="hidden shrink-0 text-right text-sm text-slate-500 sm:block">
                  <span className="block">Title {counter(title.length, TITLE)}</span>
                  <span className="block">Desc {counter(description.length, DESCRIPTION)}</span>
                </span>
                <ScoreBadge score={score} />
                <Icon name="chevron" size={16} className="hidden shrink-0 text-slate-400 sm:block" />
              </Link>
            </li>
          );
        })}
        {!matches.length && <li className="px-6 py-10 text-slate-500">No page matches these filters.</li>}
      </ul>
      {matches.length > limit && <button type="button" onClick={() => setLimit(limit + 50)} className="mt-4 font-bold text-brand underline underline-offset-4">Show more</button>}
    </>
  );
}
