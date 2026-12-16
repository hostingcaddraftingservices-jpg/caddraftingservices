"use client";

import Link from "next/link";
import { useId, useState } from "react";
import Icon from "@/components/Icon";

type Item = { question: string; answer: string; href?: string };

const styles = {
  /** Separate white boxes */
  boxes: { list: "flex flex-col gap-4", item: "rounded-2xl border border-slate-300 bg-white hover:border-brand/30", open: "border-brand/40 border-l-[5px] border-l-brand", pad: "px-6 py-[22px]", answer: "px-6 pb-6" },
  /** Home design 1 */
  original: { list: "flex flex-col gap-4", item: "rounded-2xl border border-slate-300 bg-white hover:border-brand/30 hover:shadow-[0_4px_20px_#0f172a08]", open: "border-brand/40", pad: "px-6 py-[22px]", answer: "px-6 pb-6 text-[.95rem] leading-[1.6]!" },
  /** Thin lines, no boxes */
  lines: { list: "divide-y divide-slate-300 border-y border-slate-300", item: "", open: "", pad: "py-5", answer: "pb-6 pr-12" },
  /** One joined table */
  table: { list: "divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white", item: "", open: "bg-blush", pad: "px-6 py-5", answer: "px-6 pb-6" },
};

export default function FaqAccordion({ items, variant = "boxes", firstOpen = false }: { items: Item[]; variant?: keyof typeof styles; firstOpen?: boolean }) {
  const [open, setOpen] = useState<number | null>(firstOpen ? 0 : null);
  const id = useId();
  const s = styles[variant];

  return (
    <div className={s.list}>
      {items.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div key={faq.question} className={`group overflow-hidden transition-all duration-300 ease-out-expo ${s.item} ${isOpen ? s.open : ""}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-5 text-left ${s.pad}`}
              >
                <span className={`text-[1.1rem] leading-[1.4] font-extrabold transition-colors group-hover:text-brand ${isOpen ? "text-brand" : "text-slate-900"}`}>
                  {faq.question}
                </span>
                <span className={`flex size-8 shrink-0 items-center justify-center rounded-full ${variant === "original" && !isOpen ? "bg-slate-100 text-slate-600 transition-colors group-hover:bg-brand/8 group-hover:text-brand" : "bg-brand/8 text-brand"}`}>
                  <Icon name="plus" size={16} className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-${i}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-out-expo ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className={`leading-[1.65] whitespace-pre-line text-slate-600 ${s.answer}`}>{faq.answer}
                  {faq.href && <Link href={faq.href} className="mt-3 block font-bold text-brand underline-offset-4 hover:underline">View service</Link>}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
