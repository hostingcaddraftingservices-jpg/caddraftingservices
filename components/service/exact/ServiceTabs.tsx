"use client";

import Link from "next/link";
import { useId, useState } from "react";
import Image from "@/components/SiteImage";
import { semi } from "@/components/service/exact/ui";
import type { ServiceContent } from "@/lib/cms/types";

/** Service names on the left, picture and text of the chosen one on the right. */
export default function ServiceTabs({ items }: { items: ServiceContent["offerings"]["items"] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const item = items[active] ?? items[0];
  const move = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + items.length) % items.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className="grid gap-7 lg:grid-cols-[322.5fr_801.5fr]">
      <div role="tablist" aria-orientation="vertical" onKeyDown={move} className="flex flex-col gap-2">
        {items.map((t, i) => (
          <button
            key={i}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`rounded-[10px] border px-5 py-4 text-left text-[16px]/[26px] font-semibold transition-colors lg:text-[16px]/[30.6px] ${
              i === active ? "border-brand bg-brand text-white" : "border-white/15 bg-white/5 text-white/80 hover:border-white/40 hover:text-white"
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="overflow-hidden rounded-[20px] border border-white/15 bg-white/5">
        {item.image && (
          <div className="relative h-[220px] overflow-hidden rounded-[14px] bg-white lg:h-[340px]">
            <Image key={item.image} src={item.image} alt="" fill sizes="(max-width: 1024px) 100vw, 800px" className="object-cover" />
          </div>
        )}
        <div className="px-5 pt-4 pb-5 lg:px-7">
          <h3 className={`${semi} text-[24px]/[1.2] font-bold text-white lg:text-[24px]/[33.6px]`}>{item.title}</h3>
          <p className="mt-4 text-[16px]/[27.2px] whitespace-pre-line text-white/75 lg:text-[17px]/[29.75px]">{item.text}</p>
          {item.href && <Link href={item.href} className="mt-4 inline-block text-[17px]/[29.75px] font-bold text-[#ff9aa2] underline-offset-4 hover:underline">View this service</Link>}
        </div>
      </div>
    </div>
  );
}
