"use client";

import { useRef, useState } from "react";
import { Card, quietBtn, useNotice } from "@/components/admin/ui";
import Icon from "@/components/Icon";
 
import type { Service } from "@/lib/cms/types";
import { exportService, ImportReport, importService } from "@/lib/cms/service-json";

const List = ({ title, items }: { title: string; items: string[] }) =>
  items.length > 0 && (
    <details className="rounded-xl border border-slate-200 bg-white">
      <summary className="cursor-pointer px-4 py-2.5 font-semibold">{title} ({items.length})</summary>
      <ul className="space-y-1.5 border-t border-slate-200 px-4 py-3 text-[15px] leading-[1.5] text-slate-600">
        {items.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </details>
  );

/** Import fills the whole form at once. Saving stays a separate click, so a wrong file does no harm. */
export default function JsonTransfer({ service, onImport }: { service: Service; onImport: (values: Partial<Service>) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const setNotice = useNotice();
  const [report, setReport] = useState<ImportReport | null>(null);

  const read = async (file?: File) => {
    if (!file) return;
    try {
      if (file.size > 2_000_000) throw new Error("The file is larger than 2 MB.");
      const result = importService(await file.text(), service);
      onImport(result.values);
      setReport(result.report);
      setNotice({ type: "success", text: "The form is filled. Check it, then click Update to save." });
    } catch (error) {
      setReport(null);
      setNotice({ type: "error", text: error instanceof Error ? error.message : "The file could not be read." });
    }
    if (input.current) input.current.value = "";
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([exportService(service)], { type: "application/json" }));
    Object.assign(document.createElement("a"), { href: url, download: `${service.slug || "service"}.json` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <Card title="Content as a file" note="Fill the whole page from one JSON file">
      <input ref={input} type="file" accept=".json,application/json" aria-label="JSON file" onChange={(e) => read(e.target.files?.[0])} className="sr-only" tabIndex={-1} />
      <button type="button" onClick={() => input.current?.click()} className={`${quietBtn} w-full`}><Icon name="upload" size={16} /> Import JSON</button>
      <button type="button" onClick={download} className={`${quietBtn} w-full`}>Download JSON</button>
      {report && (
        <div role="status" className="space-y-2">
          <p className="font-semibold text-green-700">{report.filled.length} sections filled. Not saved yet.</p>
          <List title="Filled sections" items={report.filled} />
          <List title="Still to confirm" items={report.pending} />
          <List title="Not in the file, old content kept" items={report.kept} />
          <List title="Not used by this design" items={report.unused} />
        </div>
      )}
    </Card>
  );
}