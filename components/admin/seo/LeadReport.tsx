"use client";

import Link from "next/link";
import { useState } from "react";
import { inputClass, PageTitle, quietBtn } from "@/components/admin/ui";
import type { Enquiry } from "@/lib/cms/types";
import { channelOf } from "@/lib/lead-source";

type Lead = Pick<Enquiry, "page" | "service" | "status" | "created_at" | "source">;
const DAY = 86_400_000;
const periods = [{ days: 7, label: "Last 7 days" }, { days: 30, label: "Last 30 days" }, { days: 90, label: "Last 90 days" }, { days: 365, label: "Last 12 months" }];

const count = (leads: Lead[], name: (l: Lead) => string) => {
  const totals = new Map<string, number>();
  leads.forEach((l) => totals.set(name(l), (totals.get(name(l)) ?? 0) + 1));
  return [...totals].sort((a, b) => b[1] - a[1]);
};

function Ranking({ title, note, rows, total }: { title: string; note: string; rows: [string, number][]; total: number }) {
  const top = rows[0]?.[1] ?? 1;
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="font-extrabold">{title}</h2>
      <p className="text-sm text-slate-500">{note}</p>
      <table className="mt-4 w-full text-[15px]">
        <thead className="sr-only"><tr><th>Name</th><th>Leads</th><th>Share</th></tr></thead>
        <tbody>
          {rows.slice(0, 10).map(([name, n]) => (
            <tr key={name}>
              <td className="py-1.5 pr-4">
                <span className="block break-words">{name}</span>
                <span aria-hidden className="mt-1 block h-1.5 rounded-full bg-slate-100"><span className="block h-full rounded-full bg-brand" style={{ width: `${(n / top) * 100}%` }} /></span>
              </td>
              <td className="w-12 text-right align-top font-bold tabular-nums pt-1.5">{n}</td>
              <td className="w-14 text-right align-top text-slate-500 tabular-nums pt-1.5">{Math.round((n / total) * 100)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function LeadReport({ leads }: { leads: Lead[] }) {
  const [days, setDays] = useState(30);
  const [now] = useState(() => Date.now());
  const age = (l: Lead) => (now - Date.parse(l.created_at)) / DAY;
  const shown = leads.filter((l) => age(l) < days);
  const before = leads.filter((l) => age(l) >= days && age(l) < days * 2).length;
  const known = shown.filter((l) => l.source?.landing);
  const search = shown.filter((l) => channelOf(l.source) === "Organic search").length;

  const download = () => {
    // A leading apostrophe stops spreadsheet programs from running a value as a formula.
    const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
    const rows = shown.map((l) => [l.created_at.slice(0, 10), channelOf(l.source), l.source?.referrer ?? "", l.source?.source ?? "", l.source?.medium ?? "", l.source?.campaign ?? "", l.source?.landing ?? "", l.page, l.service, l.status]);
    const csv = [["Date", "Channel", "Came from", "utm_source", "utm_medium", "utm_campaign", "First page", "Form page", "Service", "Status"], ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
    link.download = `leads-${days}-days.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  const cards = [
    { label: "Leads", value: shown.length, note: `${before} in the period before` },
    { label: "From organic search", value: search, note: "Google, Bing and others" },
    { label: "Answered or closed", value: shown.filter((l) => l.status === "done").length, note: "Marked as done" },
    { label: "Source recorded", value: known.length, note: "Older leads have no source" },
  ];
  return (
    <>
      <PageTitle title="SEO to leads" note="Which channels and pages bring enquiries.">
        <select aria-label="Period" value={days} onChange={(e) => setDays(Number(e.target.value))} className={`${inputClass} w-auto!`}>
          {periods.map((p) => <option key={p.days} value={p.days}>{p.label}</option>)}
        </select>
        <button type="button" onClick={download} disabled={!shown.length} className={quietBtn}>Download CSV</button>
      </PageTitle>
      <ul className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <li key={c.label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <span className="font-semibold text-slate-600">{c.label}</span>
            <span className="mt-1 block text-[2rem] leading-[1.1] font-black tracking-[-0.03em]">{c.value}</span>
            <span className="mt-1 block text-sm text-slate-500">{c.note}</span>
          </li>
        ))}
      </ul>
      {shown.length ? (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <Ranking title="Channels" note="Where the visit started" rows={count(shown, (l) => channelOf(l.source))} total={shown.length} />
          <Ranking title="Form pages" note="The page on which the form was sent" rows={count(shown, (l) => l.page || "Unknown")} total={shown.length} />
          {known.length > 0 && <Ranking title="First pages" note="The page on which the visitor arrived" rows={count(known, (l) => l.source?.landing ?? "")} total={known.length} />}
          <Ranking title="Services" note="Chosen in the form" rows={count(shown, (l) => l.service || "Not chosen")} total={shown.length} />
        </div>
      ) : (
        <p className="rounded-2xl border border-slate-200 bg-white p-10 text-slate-500">No enquiries in this period. <Link href="/admin/enquiries" className="font-bold text-brand underline">Open enquiries</Link></p>
      )}
    </>
  );
}
