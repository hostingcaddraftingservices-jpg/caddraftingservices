"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, message } from "@/components/admin/api";
import { useIsMaster } from "@/components/admin/role";
import { PageTitle, quietBtn, useNotice } from "@/components/admin/ui";
import type { Enquiry } from "@/lib/cms/types";
import { channelOf } from "@/lib/lead-source";

const labels = { new: "New", read: "Read", done: "Done" };

export default function EnquiryInbox({ initial }: { initial: Enquiry[] }) {
  const router = useRouter();
  const [rows, setRows] = useState(initial);
  const setNotice = useNotice();
  const isMaster = useIsMaster();

  const setStatus = async (row: Enquiry, status: Enquiry["status"]) => {
    try {
      await api("enquiries", { method: "POST", body: { id: row.id, status } });
      setRows((old) => old.map((r) => (r.id === row.id ? { ...r, status } : r)));
      router.refresh();
    } catch (error) {
      setNotice({ type: "error", text: message(error) });
    }
  };
  const remove = async (row: Enquiry) => {
    if (!window.confirm(`Delete the enquiry from ${row.name}?`)) return;
    try {
      await api(`enquiries/${row.id}`, { method: "DELETE" });
      setRows((old) => old.filter((r) => r.id !== row.id));
      router.refresh();
    } catch (error) {
      setNotice({ type: "error", text: message(error) });
    }
  };

  return (
    <>
      <PageTitle title="Enquiries" note="Messages from the contact forms, newest first." />
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.id}>
            <details
              className={`rounded-2xl border bg-white ${r.status === "new" ? "border-brand/50" : "border-slate-200"}`}
              onToggle={(e) => e.currentTarget.open && r.status === "new" && setStatus(r, "read")}
            >
              <summary className="flex cursor-pointer flex-wrap items-center gap-x-5 gap-y-1 px-5 py-4">
                <strong>{r.name}</strong>
                <span className="text-slate-500">{r.service || "General enquiry"}</span>
                <time className="ml-auto text-sm text-slate-500" suppressHydrationWarning>{new Date(r.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</time>
                <span className={`rounded-lg px-2.5 py-1 text-sm font-bold ${r.status === "new" ? "bg-brand text-white" : "bg-slate-100 text-slate-600"}`}>{labels[r.status]}</span>
              </summary>
              <div className="border-t border-slate-200 p-5">
                <p className="leading-[1.7] whitespace-pre-line">{r.message}</p>
                <dl className="mt-5 grid gap-3 text-[15px] sm:grid-cols-2">
                  <div><dt className="text-slate-500">Email</dt><dd className="font-semibold break-words">{r.email}</dd></div>
                  {r.phone && <div><dt className="text-slate-500">Phone</dt><dd className="font-semibold">{r.phone}</dd></div>}
                  {r.company && <div><dt className="text-slate-500">Company</dt><dd className="font-semibold">{r.company}</dd></div>}
                  {r.page && <div><dt className="text-slate-500">Sent from page</dt><dd className="font-semibold">{r.page}</dd></div>}
                  {r.source?.landing && <div><dt className="text-slate-500">Came from</dt><dd className="font-semibold break-words">{[channelOf(r.source), r.source.referrer || r.source.source, r.source.campaign].filter(Boolean).join(", ")}</dd></div>}
                  {r.source?.landing && <div><dt className="text-slate-500">First page of the visit</dt><dd className="font-semibold break-words">{r.source.landing}</dd></div>}
                </dl>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={`mailto:${encodeURIComponent(r.email)}?subject=${encodeURIComponent("Your enquiry to CAD Drafting Services")}`} className={quietBtn}>Reply by email</a>
                  {r.status !== "done" ? <button type="button" onClick={() => setStatus(r, "done")} className={quietBtn}>Mark as done</button> : <button type="button" onClick={() => setStatus(r, "read")} className={quietBtn}>Reopen</button>}
                  {isMaster && <button type="button" onClick={() => remove(r)} className={`${quietBtn} text-brand!`}>Delete</button>}
                </div>
              </div>
            </details>
          </li>
        ))}
        {!rows.length && <li className="rounded-2xl border border-slate-200 bg-white p-10 text-slate-500">No enquiries yet. New messages from the website appear here.</li>}
      </ul>
    </>
  );
}
