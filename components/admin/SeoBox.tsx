"use client";

import Link from "next/link";
import { Card, inputClass, Labeled } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { DESCRIPTION, editHref, inRange, TITLE } from "@/lib/seo-rules";

type Values = { seo_title: string; seo_description: string; focus_keyword: string };
type Props = {
  value: Values;
  onChange: (value: Partial<Values>) => void;
  title: string;
  excerpt: string;
  path: string;
  siteUrl: string;
  siteName: string;
  hasImage: boolean;
  /** Plain text of the page, for the keyword and length checks */
  text: string;
  minWords: number;
  saved: boolean;
};

export default function SeoBox({ value, onChange, title, excerpt, path, siteUrl, siteName, hasImage, text, minWords, saved }: Props) {
  const seoTitle = value.seo_title || `${title} | ${siteName}`;
  const description = value.seo_description || excerpt;
  const keyword = value.focus_keyword.trim().toLowerCase();
  const words = text.split(/\s+/).filter(Boolean).length;
  const has = (s: string) => s.toLowerCase().includes(keyword);

  const checks = [
    { ok: inRange(seoTitle.length, TITLE), label: `Title length: ${seoTitle.length} characters (${TITLE.min} to ${TITLE.max} is best)` },
    { ok: inRange(description.length, DESCRIPTION), label: `Description length: ${description.length} characters (${DESCRIPTION.min} to ${DESCRIPTION.max} is best)` },
    { ok: path.split("/").pop()!.length > 0 && path.split("/").pop()!.length <= 60, label: "Short, readable address" },
    { ok: hasImage, label: "Has a main image" },
    { ok: words >= minWords, label: `Content length: ${words} words (${minWords} or more is best)` },
    ...(keyword
      ? [
          { ok: has(seoTitle), label: "Keyword is in the title" },
          { ok: has(description), label: "Keyword is in the description" },
          { ok: has(path.replace(/-/g, " ")), label: "Keyword is in the address" },
          { ok: has(text), label: "Keyword is in the content" },
        ]
      : []),
  ];
  const score = Math.round((checks.filter((c) => c.ok).length / checks.length) * 100);

  return (
    <Card title="Search engines (SEO)" note="How this page appears on Google" action={<span className={`rounded-lg px-3 py-1 text-sm font-black ${score >= 80 ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>{score}/100</span>}>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="truncate text-sm text-slate-600">{siteUrl.replace(/^https?:\/\//, "")}{path}</p>
        <p className="mt-1 line-clamp-1 text-lg text-[#1a0dab]">{seoTitle}</p>
        <p className="mt-0.5 line-clamp-2 text-sm text-slate-600">{description || "Add a description."}</p>
      </div>
      <Labeled label="SEO title" count={`${value.seo_title.length}/${TITLE.max}`} help="Leave empty to use the page title.">
        {(id) => <input id={id} value={value.seo_title} onChange={(e) => onChange({ seo_title: e.target.value })} maxLength={200} className={inputClass} />}
      </Labeled>
      <Labeled label="SEO description" count={`${value.seo_description.length}/${DESCRIPTION.max}`} help="Leave empty to use the short description.">
        {(id) => <textarea id={id} rows={3} value={value.seo_description} onChange={(e) => onChange({ seo_description: e.target.value })} maxLength={400} className={inputClass} />}
      </Labeled>
      <Labeled label="Focus keyword" help="Used for the checks below and the Keywords page.">
        {(id) => <input id={id} value={value.focus_keyword} onChange={(e) => onChange({ focus_keyword: e.target.value })} maxLength={100} className={inputClass} />}
      </Labeled>
      <ul className="space-y-2 text-[15px]">
        {checks.map((c) => (
          <li key={c.label} className={`flex gap-2.5 ${c.ok ? "text-slate-700" : "text-slate-500"}`}>
            <Icon name={c.ok ? "tick" : "close"} size={16} strokeWidth={3} className={`mt-1 shrink-0 ${c.ok ? "text-green-700" : "text-brand"}`} />
            <span><span className="sr-only">{c.ok ? "Good: " : "Improve: "}</span>{c.label}</span>
          </li>
        ))}
      </ul>
      {saved && <Link href={editHref(path)} className="inline-block font-bold text-brand underline underline-offset-4">Robots, sharing, schema, and image settings</Link>}
    </Card>
  );
}
