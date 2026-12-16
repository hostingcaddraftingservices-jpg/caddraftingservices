"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import SectionHeader from "@/components/SectionHeader";
import { useSite } from "@/components/site/SiteProvider";

export default function Process() {
  const { processSteps } = useSite().home;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const step = processSteps[active];

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setActive((active + 1) % processSteps.length), 4000);
    return () => clearTimeout(timer);
  }, [active, paused]);

  return (
    <section className="relative overflow-hidden border-y border-slate-200 bg-blush pt-[100px] pb-[115px]">
      <div className="pointer-events-none absolute -bottom-20 left-1/2 h-[300px] w-[700px] -translate-x-1/2 bg-[radial-gradient(#de424a0d_0%,transparent_70%)]" />
      <div
        className="relative mx-auto max-w-[860px] px-5"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <SectionHeader
          eyebrow="Process"
          title="Our"
          accent="Proven Process"
          subtitle="A structured, governance-driven workflow ensuring precision, accountability, and on-time delivery - every time."
        />

        <ol className="mb-11 flex items-start justify-center">
          {processSteps.map((s, i) => (
            <li key={s.title} className="flex min-w-0 items-start min-[769px]:shrink-0">
              {i > 0 && (
                <div
                  className={`mt-[25px] h-0.5 w-[110px] shrink-0 transition-colors duration-400 max-[769px]:w-[55px] max-[601px]:w-3 max-[481px]:mt-5 ${
                    i <= active ? "bg-linear-to-r from-coral to-[#ff6b6b]" : "bg-slate-200"
                  }`}
                />
              )}
              <button
                type="button"
                aria-label={`Step ${i + 1}: ${s.title}`}
                aria-current={i === active ? "step" : undefined}
                onClick={() => setActive(i)}
                className="flex w-20 flex-col items-center gap-2.5 max-[481px]:w-[58px]"
              >
                <span
                  className={`flex size-[52px] items-center justify-center rounded-full border-2 text-[.78rem] font-extrabold tracking-[.5px] transition-all duration-300 max-[481px]:size-[42px] max-[481px]:text-[.7rem] ${
                    i === active
                      ? "scale-112 border-coral bg-coral text-white shadow-[0_0_0_5px_#de424a1f,0_8px_24px_#de424a4d]"
                      : i < active
                        ? "border-coral/35 bg-coral/8 text-coral"
                        : "border-slate-300 bg-white text-slate-400 shadow-[0_2px_8px_#0000000f]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`text-center text-[.7rem] leading-[1.35] transition-colors duration-300 ${
                    i === active ? "font-bold text-coral" : "font-semibold text-slate-400"
                  }`}
                >
                  {s.title}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div
          key={active}
          className="animate-card-in rounded-[20px] border border-[#e8edf3] bg-white px-12 pt-14 pb-11 text-center shadow-[0_4px_6px_#0000000a,0_20px_50px_#0000000f] max-[769px]:px-6 max-[769px]:pt-10 max-[769px]:pb-8"
        >
          <div className="mx-auto mb-7 flex size-[68px] items-center justify-center rounded-2xl bg-linear-135 from-coral to-[#ff6b6b] text-white shadow-[0_10px_28px_#de424a47]">
            <Icon name={step.icon} size={30} strokeWidth={2.2} />
          </div>
          <h3 className="mb-3.5 text-[1.55rem] font-black tracking-[-.3px] text-slate-900 max-[769px]:text-[1.3rem]">{step.title}</h3>
          <p className="mx-auto mb-9 max-w-[520px] leading-[1.8] text-slate-500 min-[560px]:min-h-[5.4em]">{step.text}</p>
        </div>
      </div>
    </section>
  );
}
