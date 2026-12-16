"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { useSite } from "@/components/site/SiteProvider";

const field = "block h-[38px] w-full rounded-[2px] border border-[#ccc] bg-white px-2.5 text-[16px] text-ink focus:border-brand focus:outline-2 focus:outline-brand/25";
const label = "mb-1 block text-[16px]/[20.8px] text-slate-900";
const hint = "mt-1 block text-[13px]/[16.9px] text-slate-700";
const Star = () => <span aria-hidden className="text-brand"> *</span>;

type State = { status: "idle" | "sending" | "sent" | "error"; message?: string };

export default function QuoteForm() {
  const { site, home } = useSite();
  const [state, setState] = useState<State>({ status: "idle" });

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { first, last, ...rest } = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState({ status: "sending" });
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...rest, name: `${first} ${last}`.trim(), page: window.location.pathname }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      form.reset();
      setState({ status: "sent" });
    } catch (error) {
      setState({ status: "error", message: error instanceof Error && error.message ? error.message : "The message was not sent. Check your connection and try again." });
    }
  };

  const card = "flex flex-col rounded-[22px] bg-white text-ink shadow-[0_30px_70px_rgba(0,0,0,.35)] px-5 pt-8 pb-8 md:px-11 lg:min-h-[904px] lg:pt-[78px] lg:pb-[60px]";

  if (state.status === "sent") {
    return (
      <div role="status" className={card}>
        <p className="text-[28px] font-bold text-slate-900">Message sent</p>
        <p className="mt-3 text-[17px]/[28px] text-slate-600">We have received your request and will reply within 24 hours.</p>
        <button type="button" onClick={() => setState({ status: "idle" })} className="mt-6 self-start font-bold text-brand underline underline-offset-4">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={`${card} tracking-normal`}>
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <fieldset className="grid gap-x-5 gap-y-3 sm:col-span-2 sm:grid-cols-2">
          <legend className={label}>Name<Star /></legend>
          <div><input id="q-first" name="first" autoComplete="given-name" required maxLength={60} className={field} /><label htmlFor="q-first" className={hint}>First</label></div>
          <div><input id="q-last" name="last" autoComplete="family-name" required maxLength={59} className={field} /><label htmlFor="q-last" className={hint}>Last</label></div>
        </fieldset>
        <div><label htmlFor="q-email" className={label}>Email<Star /></label><input id="q-email" name="email" type="email" autoComplete="email" required maxLength={200} placeholder="Email" className={field} /></div>
        <div><label htmlFor="q-phone" className={label}>Phone<Star /></label><input id="q-phone" name="phone" type="tel" autoComplete="tel" required maxLength={40} className={field} /></div>
        <div><label htmlFor="q-company" className={label}>Company name</label><input id="q-company" name="company" autoComplete="organization" maxLength={160} className={field} /></div>
        <div>
          <label htmlFor="q-service" className={label}>Your project scope</label>
          <select id="q-service" name="service" className={field}>
            <option value="">Select</option>
            {home.serviceOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2"><label htmlFor="q-message" className={label}>Describe your project scope<Star /></label><textarea id="q-message" name="message" required maxLength={5000} className={`${field} h-[120px]! py-2`} /></div>
        <div className="sm:col-span-2">
          <p className={label}>Project files</p>
          <a href={`mailto:${site.email}?subject=Project%20files`} className="flex h-[109.5px] flex-col items-center justify-center gap-1.5 rounded-[2px] border border-[#ccc] bg-[#fcfcfc] text-center text-[15px]/[22.5px] transition-colors hover:border-brand">
            <Icon name="upload" size={34} strokeWidth={1.6} className="text-brand" />
            Email your files to {site.email}
          </a>
          <p className={hint}>Drawings, models, scans, or a download link help us quote faster.</p>
        </div>
      </div>
      {/* Hidden from people; only spam bots fill this in. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <p className="mt-8 text-[14px]/[22px] text-slate-600">Your details and files stay confidential. We can sign an NDA before you share anything.</p>
      {state.status === "error" && <p role="alert" className="mt-3 text-[14px]/[20px] text-brand">{state.message} You can also write to <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.</p>}
      <button type="submit" disabled={state.status === "sending"} className="mt-6 self-start bg-brand px-5 py-2 text-[16px]/[28.8px] text-white transition-colors hover:bg-brand-dark disabled:opacity-60 lg:mt-auto">
        {state.status === "sending" ? "Sending..." : "Enquiry Now"}
      </button>
    </form>
  );
}
