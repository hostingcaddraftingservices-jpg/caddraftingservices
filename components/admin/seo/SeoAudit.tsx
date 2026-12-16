"use client";

import Link from "next/link";
import { useState } from "react";
import { message } from "@/components/admin/api";
import { inBatches, type Scan, scanPage } from "@/components/admin/seo/scan";
import { ScoreBadge } from "@/components/admin/seo/SeoList";
import { inputClass, PageTitle, primaryBtn, useNotice } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { checkPages, editHref, type Issue, needsWork, scoreOf, type SeoPage } from "@/lib/seo-rules";

const MIN_WORDS = 300;

function scanIssues(page: SeoPage, scan: Scan, broken: Set<string>): Issue[] {
  if (!scan.ok) return [{ level: "fix", group: "Page does not open", text: scan.status ? `The page answers with error ${scan.status}.` : "The page could not be reached." }];
  const issues: Issue[] = [];
  if (scan.h1 !== 1) issues.push({ level: "fix", group: "Main heading (H1)", text: scan.h1 ? `The page has ${scan.h1} main headings. Use one.` : "The page has no main heading." });
  const dead = scan.links.filter((l) => broken.has(l));
  if (dead.length) issues.push({ level: "fix", group: "Broken links", text: `Links to pages that do not exist: ${dead.join(", ")}` });
  const noAlt = scan.images.filter((i) => !i.alt).length;
  if (noAlt) issues.push({ level: "tip", group: "Images without alt text", text: `${noAlt} of ${scan.images.length} images have no description.` });
  if (page.section !== "Main pages" && scan.words < MIN_WORDS) issues.push({ level: "tip", group: "Little text", text: `Only ${scan.words} words. ${MIN_WORDS} or more is better.` });
  return issues;
}

export default function SeoAudit({ pages }: { pages: SeoPage[] }) {
  const notify = useNotice();
  const [scans, setScans] = useState<Record<string, Scan> | null>(null);
  const [broken, setBroken] = useState(new Set<string>());
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [group, setGroup] = useState("all");

  const reports = checkPages(pages)
    .map((r) => {
      const scan = scans?.[r.page.path];
      if (!scan) return r;
      const issues = [...r.issues, ...scanIssues(r.page, scan, broken)];
      return { ...r, issues, score: scoreOf(issues) };
    })
    .sort((a, b) => a.score - b.score);
  const groups = new Map<string, number>();
  reports.forEach((r) => r.issues.forEach((i) => groups.set(i.group, (groups.get(i.group) ?? 0) + 1)));
  const average = Math.round(reports.reduce((sum, r) => sum + r.score, 0) / Math.max(1, reports.length));
  // A filter can disappear when a new scan no longer finds that problem.
  const filter = groups.has(group) ? group : "all";
  const shown = reports.filter((r) => r.issues.some((i) => filter === "all" || i.group === filter));

  const scan = async () => {
    notify(null);
    try {
      const live = pages.filter((p) => p.live);
      const found: Record<string, Scan> = {};
      let done = 0;
      setProgress({ done, total: live.length });
      await inBatches(live, async (p) => {
        found[p.path] = await scanPage(p.path);
        setProgress({ done: ++done, total: live.length });
      });
      // Links to pages that were not part of the scan are opened once as well.
      const dead = new Set(Object.keys(found).filter((path) => !found[path].ok));
      const others = [...new Set(Object.values(found).flatMap((s) => s.links))].filter((l) => !found[l] && !/^\/(admin|api)(\/|$)/.test(l));
      await inBatches(others, async (path) => {
        const response = await fetch(path, { cache: "no-store" }).catch(() => null);
        if (!response?.ok) dead.add(path);
      });
      setBroken(dead);
      setScans(found);
      notify({ type: "success", text: `Scan finished: ${live.length} pages.` });
    } catch (error) {
      notify({ type: "error", text: message(error) });
    }
    setProgress(null);
  };

  const cards = [
    { label: "Average score", value: `${average}/100` },
    { label: "Pages to fix", value: reports.filter(needsWork).length },
    { label: "Pages without problems", value: reports.filter((r) => !r.issues.length).length },
    { label: "Hidden from Google", value: pages.filter((p) => !p.seo.index).length },
  ];

  return (
    <>
      <PageTitle title="SEO Audit" note={scans ? "Titles, descriptions, keywords, headings, images, and links of all pages." : "Titles, descriptions, and keywords are checked already. Scan the live pages to check headings, images, text length, and broken links too."}>
        <button type="button" onClick={scan} disabled={Boolean(progress)} className={primaryBtn}><Icon name="search" size={16} /> {progress ? `Scanning ${progress.done} of ${progress.total}` : scans ? "Scan again" : "Scan live pages"}</button>
      </PageTitle>
      <ul className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <li key={c.label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <span className="font-semibold text-slate-600">{c.label}</span>
            <span className="mt-1 block text-[2rem] leading-[1.1] font-black tracking-[-0.03em]">{c.value}</span>
          </li>
        ))}
      </ul>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <select aria-label="Problem" value={filter} onChange={(e) => setGroup(e.target.value)} className={`${inputClass} w-auto!`}>
          <option value="all">All problems</option>
          {[...groups].sort((a, b) => b[1] - a[1]).map(([name, count]) => <option key={name} value={name}>{name} ({count})</option>)}
        </select>
        <p className="text-slate-500">{shown.length} {shown.length === 1 ? "page" : "pages"}, worst first</p>
      </div>
      <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {shown.map(({ page: p, issues, score }) => (
          <li key={p.path}>
            <Link href={editHref(p.path)} className="flex items-start gap-5 px-5 py-4 hover:bg-blush">
              <span className="min-w-0 grow">
                <span className="block font-bold">{p.label}</span>
                <span className="block truncate text-sm text-slate-500">{p.path}</span>
                <span className="mt-2 block space-y-1 text-[15px]">
                  {issues.filter((i) => filter === "all" || i.group === filter).map((i) => (
                    <span key={i.group} className="flex gap-2.5 text-slate-700">
                      <span className={`mt-px h-fit shrink-0 rounded-md px-1.5 text-sm font-bold ${i.level === "fix" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`}>{i.level === "fix" ? "Fix" : "Tip"}</span>
                      <span className="min-w-0 break-words">{i.text}</span>
                    </span>
                  ))}
                </span>
              </span>
              <ScoreBadge score={score} />
            </Link>
          </li>
        ))}
        {!shown.length && <li className="px-6 py-10 text-slate-500">No problems found.</li>}
      </ul>
    </>
  );
}
