"use client";

import { useState } from "react";
import { useSite } from "@/components/site/SiteProvider";
import { btnPrimary } from "@/lib/ui";

const field =
  "w-full rounded-lg border border-line bg-white px-4 py-3 text-[16px] text-ink transition-[border-color,box-shadow] duration-300 focus:border-brand focus:shadow-[0_0_0_3px_#d2042d1a] focus:outline-none";
const label = "mb-2 block text-sm font-semibold";

type State = { status: "idle" | "sending" | "sent" | "error"; message?: string };

/** `short` is the form of home design 1: one column, without phone and company. */
export default function ContactForm({ short = false }: { short?: boolean }) {
  const { site, home } = useSite();
  const [state, setState] = useState<State>({ status: "idle" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ status: "sending" });
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), page: window.location.pathname }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      form.reset();
      setState({ status: "sent" });
    } catch (error) {
      setState({ status: "error", message: error instanceof Error && error.message ? error.message : "The message was not sent. Check your connection and try again." });
    }
  };

  if (state.status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-line bg-white p-10">
        <p className="text-2xl font-black text-slate-900">Message sent</p>
        <p className="mt-3 leading-[1.7] text-slate-600">We have received your request and will reply within 24 hours.</p>
        <button type="button" onClick={() => setState({ status: "idle" })} className="mt-6 font-bold text-brand underline underline-offset-4">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={short ? "grid gap-y-6 rounded-xl border border-line bg-white p-10 pb-[50px] shadow-[0_10px_30px_#00000014] max-[769px]:p-5" : "grid gap-x-5 gap-y-5 rounded-2xl border border-line bg-white p-8 shadow-[0_20px_50px_-30px_#3b0a1466] max-[769px]:p-5 sm:grid-cols-2"}>
      <div>
        <label htmlFor="name" className={label}>Full Name</label>
        <input id="name" name="name" autoComplete="name" required maxLength={120} placeholder="John Doe" className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>Email Address</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} placeholder="john@company.com" className={field} />
      </div>
      {!short && (
        <>
          <div>
            <label htmlFor="phone" className={label}>Phone (optional)</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className={field} />
          </div>
          <div>
            <label htmlFor="company" className={label}>Company (optional)</label>
            <input id="company" name="company" autoComplete="organization" maxLength={160} className={field} />
          </div>
        </>
      )}
      <div className={short ? undefined : "sm:col-span-2"}>
        <label htmlFor="service" className={label}>Service of Interest</label>
        <select id="service" name="service" className={field}>
          <option value="">Select a service...</option>
          {home.serviceOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className={short ? undefined : "sm:col-span-2"}>
        <label htmlFor="message" className={label}>Project Details</label>
        <textarea id="message" name="message" rows={5} required maxLength={5000} placeholder="Tell us about your project..." className={field} />
      </div>
      {/* Hidden from people; only spam bots fill this in. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <div className={short ? undefined : "sm:col-span-2"}>
        <button type="submit" disabled={state.status === "sending"} className={`${btnPrimary} w-full py-3.5 text-[16px] disabled:opacity-60`}>
          {state.status === "sending" ? "Sending..." : "Send Message"}
        </button>
        {state.status === "error" && (
          <p role="alert" className="mt-3 text-sm text-brand">
            {state.message} You can also write to <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
