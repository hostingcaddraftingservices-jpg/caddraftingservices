"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { useSite } from "@/components/site/SiteProvider";

/** Look of every input. The focus ring is an outline, because some pages switch off all shadows. */
const field =
  "block h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 text-[15px] text-ink outline-0 outline-brand/15 transition-[border-color,background-color,outline-width] duration-200 placeholder:text-slate-500 hover:border-slate-400 focus:border-brand focus:bg-white focus:outline-4";
const withIcon = `${field} peer pl-11!`;
const label = "mb-1.5 block text-[14px]/[20px] font-semibold text-slate-800";
const Star = () => <span aria-hidden className="text-brand"> *</span>;

const icons = {
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5a7.5 7.5 0 0 1 15 0",
  mail: "M3.5 5.5h17v13h-17zM4 6.5l8 6.5 8-6.5",
  phone: "M5 4h4l1.5 4.5L8 10.5a12 12 0 0 0 5.5 5.5l2-2.5L20 15v4a1.5 1.5 0 0 1-1.6 1.5C10.5 20 4 13.5 3.5 5.600A1.5 1.5 0 0 1 5 4z",
  building: "M5 21V4.500h9V21M14 9h5v12M3 21h18M8 8.500h3M8 12.500h3M8 16.500h3",
  layers: "M12 3.500l9 5-9 5-9-5zM3.5 13l8.5 4.700L20.5 13",
};
/** Icon inside an input, turns red while the visitor types. Comes after the input. */
const FieldIcon = ({ name }: { name: keyof typeof icons }) => (
  <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute top-[15px] left-4 text-slate-500 transition-colors duration-200 peer-focus:text-brand">
    <path d={icons[name]} />
  </svg>
);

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

  const card = "flex flex-col rounded-[22px] bg-white text-ink shadow-[0_30px_70px_rgba(0,0,0,.35)] px-5 pt-8 pb-8 md:px-10 lg:pt-10 lg:pb-10";

  if (state.status === "sent") {
    return (
      <div role="status" className={`${card} min-h-[420px] items-start justify-center`}>
        <span className="flex size-16 items-center justify-center rounded-full bg-brand text-white">
          <svg aria-hidden width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.500l4.5 4.500L19 7.5" /></svg>
        </span>
        <p className="mt-6 text-[28px]/[34px] font-bold text-slate-900">Message sent</p>
        <p className="mt-3 text-[17px]/[28px] text-slate-600">We have received your request and will reply within 24 hours.</p>
        <button type="button" onClick={() => setState({ status: "idle" })} className="mt-6 font-bold text-brand underline underline-offset-4">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={`${card} tracking-normal lg:min-h-[904px]`}>
      <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <fieldset className="grid gap-x-4 gap-y-3 sm:col-span-2 sm:grid-cols-2">
          <legend className={label}>Name<Star /></legend>
          <div className="relative"><input id="q-first" name="first" autoComplete="given-name" required maxLength={60} placeholder="First" className={withIcon} /><FieldIcon name="user" /><label htmlFor="q-first" className="sr-only">First</label></div>
          <div className="relative"><input id="q-last" name="last" autoComplete="family-name" required maxLength={59} placeholder="Last" className={withIcon} /><FieldIcon name="user" /><label htmlFor="q-last" className="sr-only">Last</label></div>
        </fieldset>
        <div>
          <label htmlFor="q-email" className={label}>Email<Star /></label>
          <div className="relative"><input id="q-email" name="email" type="email" autoComplete="email" required maxLength={200} placeholder="Email" className={withIcon} /><FieldIcon name="mail" /></div>
        </div>
        <div>
          <label htmlFor="q-phone" className={label}>Phone<Star /></label>
          <div className="relative"><input id="q-phone" name="phone" type="tel" autoComplete="tel" required maxLength={40} placeholder="Phone" className={withIcon} /><FieldIcon name="phone" /></div>
        </div>
        <div>
          <label htmlFor="q-company" className={label}>Company name</label>
          <div className="relative"><input id="q-company" name="company" autoComplete="organization" maxLength={160} placeholder="Company name" className={withIcon} /><FieldIcon name="building" /></div>
        </div>
        <div>
          <label htmlFor="q-service" className={label}>Your project scope</label>
          <div className="relative">
            <select id="q-service" name="service" className={`${withIcon} cursor-pointer appearance-none truncate pr-10!`}>
              <option value="">Select</option>
              {home.serviceOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
            <FieldIcon name="layers" />
            <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute top-[17px] right-4 text-slate-500"><path d="M5 9l7 7 7-7" /></svg>
          </div>
        </div>
        <div className="sm:col-span-2"><label htmlFor="q-message" className={label}>Describe your project scope<Star /></label><textarea id="q-message" name="message" required maxLength={5000} placeholder="Describe your project scope" className={`${field} h-[120px]! py-3`} /></div>
        <div className="sm:col-span-2">
          <p className={label}>Project files</p>
          <a href={`mailto:${site.email}?subject=Project%20files`} className="flex h-[109.5px] flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-center text-[15px]/[22.5px] transition-colors hover:border-brand hover:bg-brand/5">
            <Icon name="upload" size={34} strokeWidth={1.6} className="text-brand" />
            Email your files to {site.email}
          </a>
          <p className="mt-1.5 text-[13px]/[18px] text-slate-600">Drawings, models, scans, or a download link help us quote faster.</p>
        </div>
      </div>
      {/* Hidden from people; only spam bots fill this in. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <p className="mt-5 text-[14px]/[22px] text-slate-600">Your details and files stay confidential. We can sign an NDA before you share anything.</p>
      {state.status === "error" && <p role="alert" className="mt-4 rounded-xl border border-brand/25 bg-brand/5 px-4 py-3 text-[14px]/[20px] text-brand-dark">{state.message} You can also write to <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.</p>}
      <div className="pt-6 lg:mt-auto">
        <button type="submit" disabled={state.status === "sending"} className="group flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-linear-to-r from-brand to-brand-dark px-6 text-[16px] font-bold text-white transition-[filter] duration-300 hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand disabled:opacity-60">
          {state.status === "sending" ? "Sending..." : "Enquiry Now"}
          {state.status === "sending" ? (
            <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none" />
          ) : (
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          )}
        </button>
      </div>
    </form>
  );
}
