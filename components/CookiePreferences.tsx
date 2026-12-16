"use client";

import { useRef, useState } from "react";
import { btnPrimary } from "@/lib/ui";

const KEY = "analytics-consent";

/** Stores the visitor's choice under "analytics-consent" ("yes" / "no"). Check it before loading any analytics script. */
export default function CookiePreferences() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [analytics, setAnalytics] = useState(false);

  const open = () => {
    try {
      setAnalytics(localStorage.getItem(KEY) === "yes");
    } catch {}
    dialog.current?.showModal();
  };
  const save = () => {
    try {
      localStorage.setItem(KEY, analytics ? "yes" : "no");
    } catch {}
    dialog.current?.close();
  };

  return (
    <>
      <button type="button" onClick={open} className="underline underline-offset-3 transition-colors hover:text-brand">
        Cookie Preferences
      </button>
      <dialog ref={dialog} className="m-auto w-[min(440px,90vw)] rounded-2xl bg-white p-8 text-left text-slate-600 shadow-2xl backdrop:bg-night/50">
        <h2 className="mb-4 text-xl font-extrabold text-slate-900">Cookie Preferences</h2>
        <label className="mb-3 flex items-center justify-between">
          Essential cookies (always on)
          <input type="checkbox" checked disabled className="size-4 accent-brand" />
        </label>
        <label className="mb-6 flex items-center justify-between">
          Analytics cookies
          <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="size-4 accent-brand" />
        </label>
        <button type="button" onClick={save} className={`${btnPrimary} w-full`}>Save preferences</button>
      </dialog>
    </>
  );
}
