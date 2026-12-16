"use client";

import { useId, useState } from "react";
import Icon from "@/components/Icon";
import { semi } from "@/components/service/exact/ui";

const styles = {
  boxes: {
    list: "flex flex-col gap-3",
    head: "rounded-[12px] border bg-white px-[22px] py-[18px] min-h-[58.4px] gap-2.5",
    open: "border-brand border-l-4",
    closed: "border-line hover:border-brand/40",
    title: "text-[16px]/[21px]",
    answer: "mt-2 rounded-[12px] border border-line bg-white px-[22px] pt-[18px] pb-5",
    text: "text-[15px]/[26.25px] mb-[15px] text-slate-600",
  },
  joined: {
    list: "border border-line bg-white",
    head: "min-h-[60px] flex-row-reverse justify-between gap-4 px-[22px] py-[18px]",
    open: "",
    closed: "",
    title: "text-[16px]/[23.8px] lg:text-[17px]/[25px]",
    answer: "border-t border-line px-[22px] pt-2 pb-1",
    text: "text-[15px]/[26.25px] mb-[15px] text-slate-600",
  },
  lines: {
    list: "",
    head: "border-b py-6 gap-2.5",
    open: "border-brand",
    closed: "border-line",
    title: "text-[18px]/[25px] lg:text-[18px]/[27px]",
    answer: "",
    text: "text-[16px]/[28.8px] mb-[15px] text-slate-700",
  },
};

/** Plus and minus sign in front of each question. The first one is open. */
export default function Faq({ items, variant }: { items: { question: string; answer: string }[]; variant: keyof typeof styles }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  const s = styles[variant];
  return (
    <div className={s.list}>
      {items.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={variant === "joined" ? "border-b border-line last:border-0" : undefined}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center text-left transition-colors ${s.head} ${isOpen ? `${s.open} text-brand-dark` : `${s.closed} text-slate-900 hover:text-brand`}`}
              >
                <Icon name={isOpen ? "minus" : "plus"} size={14} strokeWidth={4} className="shrink-0" />
                <span className={`${semi} ${s.title} font-bold`}>{faq.question}</span>
              </button>
            </h3>
            <div id={`${id}-${i}`} hidden={!isOpen} className={s.answer}>
              <p className={`whitespace-pre-line ${s.text}`}>{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
