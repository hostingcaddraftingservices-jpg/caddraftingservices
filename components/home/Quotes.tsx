"use client";

import { useState } from "react";
import { useSite } from "@/components/site/SiteProvider";
import { sectionPad, sectionTitle } from "@/lib/ui";

/** One large client quote at a time; pick a client to change it. */
export default function Quotes({ dark = false }: { dark?: boolean }) {
  const { testimonials } = useSite().home;
  const [active, setActive] = useState(0);
  return (
    <section className={`${sectionPad} ${dark ? "bg-night text-white" : "bg-blush text-slate-900"}`}>
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 className={sectionTitle}>What our clients say</h2>
          <ul className="mt-8">
            {testimonials.map((t, i) => (
              <li key={t.name}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`w-full border-l-[3px] py-2.5 pl-5 text-left transition-colors ${
                    i === active
                      ? "border-brand"
                      : dark
                        ? "border-white/15 text-slate-400 hover:text-white"
                        : "border-slate-200 text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <span className="block font-extrabold">{t.name}</span>
                  <span className="text-sm">{t.role}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        {/* All quotes share one grid cell, so the section keeps the height of the longest. */}
        <div aria-live="polite" className="grid items-center">
          {testimonials.map((t, i) => (
            <blockquote
              key={t.name}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 text-[clamp(1.35rem,2.5vw,2.1rem)] leading-[1.4] font-semibold tracking-[-0.02em] transition-opacity duration-400 ${i === active ? "" : "pointer-events-none opacity-0"}`}
            >
              &ldquo;{t.quote}&rdquo;
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
