"use client";

import { useState } from "react";
import { message } from "@/components/admin/api";
import { inBatches, type Scan, scanPage } from "@/components/admin/seo/scan";
import { TaskButton } from "@/components/admin/seo/tools";
import { PageTitle, primaryBtn, useNotice } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import type { SeoPage } from "@/lib/seo-rules";

/** Words that show that a text is about this page. */
const phraseOf = (p: SeoPage) => (p.seo.keywords[0] || p.label.replace(/\s+services?$/i, "")).toLowerCase().trim();
const mentions = (text: string, phrase: string) => phrase.length > 5 && new RegExp(`(^|[^a-z0-9])${phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`).test(text);

export default function LinkMap({ pages }: { pages: SeoPage[] }) {
  const notify = useNotice();
  const [scans, setScans] = useState<Record<string, Scan> | null>(null);
  const [progress, setProgress] = useState("");
  const live = pages.filter((p) => p.live && p.seo.index);

  const bySlug = new Map(live.filter((p) => p.section === "Services").map((p) => [p.url.split("/").pop()!, p.url]));

  const scan = async () => {
    try {
      const found: Record<string, Scan> = {};
      let done = 0;
      setProgress(`0 of ${live.length}`);
      await inBatches(live, async (p) => {
        const result = await scanPage(p.url);
        // A service page can open under a short address too. Both count as the same page.
        found[p.url] = { ...result, contentLinks: result.contentLinks.map((l) => (live.some((o) => o.url === l) ? l : (bySlug.get(l.split("/").pop()!) ?? l))) };
        setProgress(`${++done} of ${live.length}`);
      });
      setScans(found);
    } catch (error) {
      notify({ type: "error", text: message(error) });
    }
    setProgress("");
  };

  const open = live.filter((p) => scans?.[p.url]?.ok);
  const links = (from: string, to: string) => from !== to && Boolean(scans?.[from]?.contentLinks.includes(to));
  const incoming = new Map(open.map((p) => [p.url, open.filter((o) => links(o.url, p.url)).length]));
  const orphans = open.filter((p) => p.url !== "/" && !incoming.get(p.url));
  const ideas = open
    .flatMap((from) => open.filter((to) => to.url !== from.url && to.section !== "Main pages" && !links(from.url, to.url) && mentions(scans![from.url].text, phraseOf(to))).map((to) => ({ from, to })))
    .sort((a, b) => incoming.get(a.to.url)! - incoming.get(b.to.url)!);
  // A cluster is a main service with the pages below it.
  const parents = open.filter((p) => open.some((o) => o.url.startsWith(`${p.url}/`) && p.url !== "/"));

  return (
    <>
      <PageTitle title="Topic clusters and links" note="Links inside the page text. Links in the menu, breadcrumb, and footer are not counted, because every page has them.">
        <button type="button" onClick={scan} disabled={Boolean(progress)} className={primaryBtn}><Icon name="search" size={16} /> {progress ? `Reading ${progress}` : scans ? "Scan again" : "Scan the website"}</button>
      </PageTitle>
      {!scans && <p className="rounded-2xl border border-slate-200 bg-white p-10 text-slate-500">Scan the website to see which pages support each other, which pages have no links, and where a link is missing.</p>}
      {scans && (
        <div className="space-y-8">
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[["Pages read", open.length], ["Pages that did not open", live.length - open.length], ["Pages without links", orphans.length], ["Missing links found", ideas.length]].map(([label, value]) => (
              <li key={label} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="font-semibold text-slate-600">{label}</span>
                <span className="mt-1 block text-[2rem] leading-[1.1] font-black tracking-[-0.03em]">{value}</span>
              </li>
            ))}
          </ul>

          {parents.length > 0 && (
            <section>
              <h2 className="text-xl font-extrabold">Clusters</h2>
              <p className="mb-4 text-slate-500">A strong cluster has links in both directions between the main page and its child pages.</p>
              <div className="grid items-start gap-4 xl:grid-cols-2">
                {parents.map((parent) => {
                  const children = open.filter((p) => p.url.startsWith(`${parent.url}/`));
                  const good = children.reduce((n, c) => n + Number(links(parent.url, c.url)) + Number(links(c.url, parent.url)), 0);
                  return (
                    <div key={parent.url} className="rounded-2xl border border-slate-200 bg-white p-5">
                      <div className="flex items-baseline justify-between gap-4 rounded-xl bg-night px-4 py-3 text-white">
                        <strong>{parent.label}</strong>
                        <span className="shrink-0 text-sm">{good} of {children.length * 2} links</span>
                      </div>
                      <ul className="mt-3 ml-4 border-l-2 border-slate-200">
                        {children.map((c) => (
                          <li key={c.url} className="relative flex flex-wrap items-center gap-x-3 gap-y-1 py-2 pl-6 text-[15px] before:absolute before:top-1/2 before:left-0 before:h-0.5 before:w-4 before:bg-slate-200">
                            <span className="min-w-0 grow">{c.label}</span>
                            {([["From main page", links(parent.url, c.url)], ["Back to main page", links(c.url, parent.url)]] as const).map(([label, ok]) => (
                              <span key={label} className={`rounded-md px-2 py-0.5 text-sm font-semibold ${ok ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>{label}: {ok ? "yes" : "missing"}</span>
                            ))}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-xl font-extrabold">Missing links</h2>
            <p className="mb-4 text-slate-500">The text of the first page mentions the second page, but does not link to it. Pages with the fewest links come first.</p>
            <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {ideas.slice(0, 40).map(({ from, to }) => (
                <li key={from.url + to.url} className="flex flex-wrap items-center gap-4 px-5 py-3.5 text-[15px]">
                  <span className="min-w-0 grow"><strong>{from.label}</strong> should link to <strong>{to.label}</strong><span className="block text-sm text-slate-500">Words in the text: “{phraseOf(to)}”</span></span>
                  <TaskButton title={`Link from ${from.label} to ${to.label}`} path={from.url} notes={`Link the words "${phraseOf(to)}" to ${to.url}`} />
                </li>
              ))}
              {!ideas.length && <li className="px-6 py-8 text-slate-500">No missing links found.</li>}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-extrabold">Pages without links</h2>
            <p className="mb-4 text-slate-500">No other page links to these from its text.</p>
            <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {orphans.map((p) => (
                <li key={p.url} className="flex items-center gap-4 px-5 py-3.5 text-[15px]">
                  <span className="min-w-0 grow"><strong>{p.label}</strong><span className="block truncate text-sm text-slate-500">{p.url}</span></span>
                  <TaskButton title={`Add links to ${p.label}`} path={p.url} notes="No other page links to this page from its text." />
                </li>
              ))}
              {!orphans.length && <li className="px-6 py-8 text-slate-500">Every page has at least one link.</li>}
            </ul>
          </section>
        </div>
      )}
    </>
  );
}
