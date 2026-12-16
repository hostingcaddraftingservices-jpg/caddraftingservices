"use client";

import { createContext, useContext, useEffect, useId, useState } from "react";

/* Small building blocks of the admin panel. */

export const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[15px] text-slate-900 transition-[border-color,box-shadow] focus:border-brand focus:shadow-[0_0_0_3px_#c904281a] focus:outline-none disabled:opacity-60";
export const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60";
export const quietBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[15px] font-bold text-slate-800 transition-colors hover:border-slate-400 disabled:opacity-60";

export function Card({ title, note, action, children }: { title?: string; note?: React.ReactNode; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-[#fdfcfa]">
      {title && (
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="font-extrabold text-slate-900">{title}</h2>
            {note && <p className="text-sm text-slate-500">{note}</p>}
          </div>
          {action}
        </header>
      )}
      <div className="space-y-5 p-6">{children}</div>
    </section>
  );
}

type LabelProps = { label: string; help?: string; count?: string; children: (id: string) => React.ReactNode };

export function Labeled({ label, help, count, children }: LabelProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-semibold text-slate-800">
        {label} {count && <span className="font-normal text-slate-500">({count})</span>}
      </label>
      {children(id)}
      {help && <p className="mt-1.5 text-sm text-slate-500">{help}</p>}
    </div>
  );
}

export function Toggle({ label, help, checked, onChange }: { label: string; help?: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3">
      <span>
        <span className="block font-semibold text-slate-800">{label}</span>
        {help && <span className="block text-sm text-slate-500">{help}</span>}
      </span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span className="relative h-7 w-12 shrink-0 rounded-full bg-slate-300 transition-colors peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5" />
    </label>
  );
}

export type Notice = { type: "success" | "error"; text: string } | null;

const NoticeContext = createContext<(notice: Notice) => void>(() => {});

/** Shows a message at the bottom of the screen: const notify = useNotice(). */
export const useNotice = () => useContext(NoticeContext);

/** Lives in the admin frame, so a message stays visible when the page below it changes. */
export function NoticeProvider({ children }: { children: React.ReactNode }) {
  const [notice, setNotice] = useState<Notice>(null);
  return (
    <NoticeContext.Provider value={setNotice}>
      {children}
      <Toast notice={notice} onClose={() => setNotice(null)} />
    </NoticeContext.Provider>
  );
}

/** Success messages close by themselves. */
function Toast({ notice, onClose }: { notice: Notice; onClose: () => void }) {
  useEffect(() => {
    if (notice?.type !== "success") return;
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [notice, onClose]);

  if (!notice) return null;
  return (
    <div
      role={notice.type === "error" ? "alert" : "status"}
      className={`fixed bottom-6 left-1/2 z-[1200] flex max-w-[90vw] -translate-x-1/2 items-center gap-5 rounded-xl px-5 py-3.5 font-semibold text-white shadow-[0_20px_40px_#00000033] ${notice.type === "error" ? "bg-brand-dark" : "bg-night"}`}
    >
      {notice.text}
      <button type="button" onClick={onClose} className="shrink-0 text-sm underline">Close</button>
    </div>
  );
}

export function PageTitle({ title, note, children }: { title: string; note?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-[2rem] leading-[1.15] font-black tracking-[-0.03em] text-slate-900">{title}</h1>
        {note && <p className="mt-1 max-w-[70ch] text-slate-500">{note}</p>}
      </div>
      <div className="flex flex-wrap gap-3">{children}</div>
    </div>
  );
}
