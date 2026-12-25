"use client";

import { useState } from "react";
import { message } from "@/components/admin/api";
import { AiOff, runTool, TaskButton } from "@/components/admin/seo/tools";
import { Card, inputClass, Labeled, PageTitle, primaryBtn, quietBtn, useNotice } from "@/components/admin/ui";
import type { Brief } from "@/lib/seo-tools";

const asText = (keyword: string, b: Brief) =>
  [
    `Keyword: ${keyword}`,
    `Search intent: ${b.intent}`,
    `Title ideas:\n${b.titles.map((t) => `- ${t}`).join("\n")}`,
    `Meta description: ${b.description}`,
    `Outline:\n${b.outline.map((o) => `H2: ${o.heading}\n${o.points.map((p) => `  - ${p}`).join("\n")}`).join("\n")}`,
    b.faqs.length && `Questions:\n${b.faqs.map((q) => `- ${q}`).join("\n")}`,
    b.related.length && `Related keywords: ${b.related.join(", ")}`,
    b.links.length && `Links to add:\n${b.links.map((l) => `- ${l.anchor}: ${l.path}`).join("\n")}`,
  ].filter(Boolean).join("\n\n");

export default function ContentBrief({ ready }: { ready: boolean }) {
  const notify = useNotice();
  const [keyword, setKeyword] = useState("");
  const [type, setType] = useState<"blog" | "service">("blog");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ keyword: string; brief: Brief } | null>(null);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      setResult({ keyword, brief: await runTool<Brief>({ action: "brief", keyword, type, notes }) });
    } catch (error) {
      notify({ type: "error", text: message(error) });
    }
    setBusy(false);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asText(result!.keyword, result!.brief));
      notify({ type: "success", text: "Brief copied." });
    } catch {
      notify({ type: "error", text: "The browser did not allow copying." });
    }
  };
  const b = result?.brief;
  const list = "list-disc space-y-1 pl-5";

  return (
    <>
      <PageTitle title="AI content brief" note="A plan for a new blog post or service page. The AI does not know search volumes, so check important keywords in Search Console or Keyword Planner." />
      {!ready && <AiOff />}
      <div className="grid items-start gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
        <Card title="Your keyword">
          <form onSubmit={create} className="space-y-5">
            <Labeled label="Keyword">{(id) => <input id={id} required minLength={2} maxLength={120} value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="scan to BIM cost" className={inputClass} />}</Labeled>
            <Labeled label="For">{(id) => <select id={id} value={type} onChange={(e) => setType(e.target.value as "blog" | "service")} className={inputClass}><option value="blog">Blog post</option><option value="service">Service page</option></select>}</Labeled>
            <Labeled label="Notes" help="Optional: readers, country, facts that must be in the text.">{(id) => <textarea id={id} rows={4} maxLength={2000} value={notes} onChange={(e) => setNotes(e.target.value)} className={inputClass} />}</Labeled>
            <button type="submit" disabled={busy || !ready} className={`${primaryBtn} w-full`}>{busy ? "Writing the plan..." : "Create brief"}</button>
          </form>
        </Card>
        {b ? (
          <Card title={result.keyword} note={b.intent} action={<span className="flex shrink-0 items-center gap-3"><button type="button" onClick={copy} className={`${quietBtn} px-3! py-1.5! text-sm!`}>Copy</button><TaskButton key={b.intent} title={`Write: ${b.titles[0]}`} notes={asText(result.keyword, b)} /></span>}>
            <div><h3 className="mb-2 font-bold">Title ideas</h3><ul className={list}>{b.titles.map((t) => <li key={t}>{t} <span className="text-sm text-slate-500">({t.length})</span></li>)}</ul></div>
            <div><h3 className="mb-2 font-bold">Meta description</h3><p>{b.description} <span className="text-sm text-slate-500">({b.description.length})</span></p></div>
            <div><h3 className="mb-2 font-bold">Outline</h3><ol className="space-y-4">{b.outline.map((o, i) => <li key={i}><p className="font-semibold">{i + 1}. {o.heading}</p><ul className={`${list} mt-1 text-[15px] text-slate-600`}>{o.points.map((p) => <li key={p}>{p}</li>)}</ul></li>)}</ol></div>
            {b.faqs.length > 0 && <div><h3 className="mb-2 font-bold">Questions to answer</h3><ul className={list}>{b.faqs.map((q) => <li key={q}>{q}</li>)}</ul></div>}
            {b.related.length > 0 && <div><h3 className="mb-2 font-bold">Related keywords</h3><p>{b.related.join(", ")}</p></div>}
            {b.links.length > 0 && <div><h3 className="mb-2 font-bold">Pages to link to</h3><ul className={list}>{b.links.map((l) => <li key={l.path}>{l.anchor} <span className="text-slate-500">{l.path}</span></li>)}</ul></div>}
          </Card>
        ) : (
          <p className="rounded-2xl border border-slate-200 bg-white p-10 text-slate-500">The plan appears here: search intent, titles, outline, questions, related keywords, and pages to link to.</p>
        )}
      </div>
    </>
  );
}
