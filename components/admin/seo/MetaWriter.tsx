"use client";

import { useState } from "react";
import { message } from "@/components/admin/api";
import { scanPage } from "@/components/admin/seo/scan";
import { ScoreBadge } from "@/components/admin/seo/SeoList";
import { AiOff, runTool } from "@/components/admin/seo/tools";
import { inputClass, PageTitle, primaryBtn, quietBtn, useNotice } from "@/components/admin/ui";
import { checkPages, DESCRIPTION, descriptionOf, inRange, needsWork, type SeoPage, TITLE, titleOf } from "@/lib/seo-rules";
import type { MetaOption } from "@/lib/seo-tools";

const Length = ({ text, range }: { text: string; range: { min: number; max: number } }) => (
  <span className={`text-sm font-semibold ${inRange(text.length, range) ? "text-green-700" : "text-amber-800"}`}>{text.length}/{range.max}</span>
);

export default function MetaWriter({ pages: initial, ready }: { pages: SeoPage[]; ready: boolean }) {
  const notify = useNotice();
  const [pages, setPages] = useState(initial);
  const [options, setOptions] = useState<Record<string, MetaOption[]>>({});
  const [busy, setBusy] = useState("");
  const [query, setQuery] = useState("");
  const [all, setAll] = useState(false);

  const reports = checkPages(pages);
  const shown = reports
    .filter((r) => (all || needsWork(r) || options[r.page.path]) && `${r.page.label} ${r.page.url}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => a.score - b.score);

  const suggest = async (page: SeoPage) => {
    setBusy(page.path);
    try {
      const scan = page.live ? await scanPage(page.url) : null;
      const result = await runTool<{ options: MetaOption[] }>({ action: "meta", path: page.path, text: scan?.text.slice(0, 4000) ?? "" });
      setOptions((old) => ({ ...old, [page.path]: result.options }));
    } catch (error) {
      notify({ type: "error", text: message(error) });
    }
    setBusy("");
  };
  const change = (path: string, index: number, value: Partial<MetaOption>) => setOptions((old) => ({ ...old, [path]: old[path].map((o, i) => (i === index ? { ...o, ...value } : o)) }));
  const save = async (page: SeoPage, option: MetaOption) => {
    setBusy(page.path);
    try {
      await runTool({ action: "meta-save", path: page.path, ...option });
      setPages((old) => old.map((p) => (p.path === page.path ? { ...p, edited: true, seo: { ...p.seo, ...option } } : p)));
      setOptions(({ [page.path]: _, ...rest }) => rest);
      notify({ type: "success", text: `Saved for ${page.label}.` });
    } catch (error) {
      notify({ type: "error", text: message(error) });
    }
    setBusy("");
  };

  return (
    <>
      <PageTitle title="AI meta writer" note="Three title and description ideas for each page. Read and edit them before saving. Nothing changes on the website until you save." />
      {!ready && <AiOff />}
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <input type="search" aria-label="Search" placeholder="Search page or URL" value={query} onChange={(e) => setQuery(e.target.value)} className={`${inputClass} max-w-[300px]`} />
        <label className="flex cursor-pointer items-center gap-2 font-semibold"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} className="size-4 accent-[#d2042d]" /> Show pages without problems too</label>
        <p className="text-slate-500">{shown.length} {shown.length === 1 ? "page" : "pages"}</p>
      </div>
      <ul className="space-y-3">
        {shown.map(({ page: p, score, issues }) => (
          <li key={p.path} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start gap-4">
              <div className="min-w-0 grow basis-[320px]">
                <p className="font-bold">{p.label} <span className="font-normal text-slate-500">{p.url}</span></p>
                <p className="mt-1.5 text-[#1a0dab]">{titleOf(p)} <Length text={titleOf(p)} range={TITLE} /></p>
                <p className="text-[15px] text-slate-600">{descriptionOf(p) || "No description"} <Length text={descriptionOf(p)} range={DESCRIPTION} /></p>
                {issues.length > 0 && <p className="mt-1.5 text-sm text-amber-800">{issues.map((i) => i.group).join(", ")}</p>}
              </div>
              <ScoreBadge score={score} />
              <button type="button" disabled={!ready || Boolean(busy)} onClick={() => suggest(p)} className={options[p.path] ? quietBtn : primaryBtn}>{busy === p.path ? "Working..." : options[p.path] ? "New ideas" : "Get ideas"}</button>
            </div>
            {options[p.path] && (
              <ol className="mt-5 grid gap-4 border-t border-slate-200 pt-5 xl:grid-cols-3">
                {options[p.path].map((o, i) => (
                  <li key={i} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-[#fdfcfa] p-4">
                    <label className="text-sm font-semibold">Title <Length text={o.title} range={TITLE} /><textarea rows={2} maxLength={200} value={o.title} onChange={(e) => change(p.path, i, { title: e.target.value })} className={`${inputClass} mt-1 font-normal`} /></label>
                    <label className="text-sm font-semibold">Description <Length text={o.description} range={DESCRIPTION} /><textarea rows={4} maxLength={400} value={o.description} onChange={(e) => change(p.path, i, { description: e.target.value })} className={`${inputClass} mt-1 font-normal`} /></label>
                    <button type="button" disabled={Boolean(busy) || !o.title.trim() || !o.description.trim()} onClick={() => save(p, o)} className={`${primaryBtn} mt-auto`}>Save this one</button>
                  </li>
                ))}
              </ol>
            )}
          </li>
        ))}
        {!shown.length && <li className="rounded-2xl border border-slate-200 bg-white p-10 text-slate-500">No page needs work here.</li>}
      </ul>
    </>
  );
}
