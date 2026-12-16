"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import { useId, useState } from "react";
import type { ServiceContent } from "@/lib/cms/types";

/** Service names on the left, details of the chosen one on the right. */
export default function OfferingTabs({ items }: { items: ServiceContent["offerings"]["items"] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const move = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + items.length) % items.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[320px_1fr]">
      <div role="tablist" aria-orientation="vertical" onKeyDown={move} className="flex flex-col gap-2.5">
        {items.map((item, i) => (
          <button
            key={item.title}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`rounded-xl border px-5 py-4 text-left font-bold transition-colors ${
              i === active ? "border-brand bg-brand text-white" : "border-white/15 bg-white/5 text-white/85 hover:border-white/40"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="grid overflow-hidden rounded-2xl bg-cream text-slate-900 md:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-center p-8 lg:p-10">
          <h3 className="text-[1.75rem] leading-[1.15] font-black tracking-[-0.025em]">{items[active].title}</h3>
          <p className="mt-4 text-[1.1rem] leading-[1.7] text-slate-600">{items[active].text}</p>
          {items[active].href && (
            <Link href={items[active].href} className="mt-6 self-start border-b-2 border-brand pb-1 font-bold hover:text-brand">View service</Link>
          )}
        </div>
        {items[active].image && (
          <div className="relative min-h-[240px]">
            <Image key={items[active].image} src={items[active].image} alt="" fill sizes="(max-width: 768px) 100vw, 420px" className="object-cover" />
          </div>
        )}
      </div>
    </div>
  );
}
