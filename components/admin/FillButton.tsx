"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, message } from "@/components/admin/api";
import { quietBtn, useNotice } from "@/components/admin/ui";

/** Adds dummy data to the empty sections of every service. */
export default function FillButton() {
  const router = useRouter();
  const notify = useNotice();
  const [busy, setBusy] = useState(false);

  const run = async () => {
    if (!window.confirm("Add dummy data to the empty sections of all services? Sections that you emptied on purpose will appear again. Your own text stays.")) return;
    setBusy(true);
    try {
      const { changed } = await api<{ changed: number }>("fill", { method: "POST" });
      notify({ type: "success", text: changed ? `Dummy data added to ${changed} services.` : "All services are already filled." });
      router.refresh();
    } catch (error) {
      notify({ type: "error", text: message(error) });
    }
    setBusy(false);
  };

  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-blush p-6">
      <div>
        <h2 className="font-extrabold">Empty sections?</h2>
        <p className="text-slate-600">Fill them with dummy text, images, and sample projects. Your own text stays.</p>
      </div>
      <button type="button" onClick={run} disabled={busy} className={quietBtn}>{busy ? "Adding..." : "Add dummy data"}</button>
    </div>
  );
}
