"use client";

import { useEffect, useState } from "react";
import Image from "@/components/SiteImage";
import Icon from "@/components/Icon";
import SectionHeader from "@/components/SectionHeader";
import { useSite } from "@/components/site/SiteProvider";

/** Dummy pictures for the card's left side, one per step (they repeat if there are more steps).
 *  Swap these for real process photos whenever you have them. */
const stepImages = [
  "/images/draw-floor-plan.webp",
  "/images/cad-to-bim-conversion-reduces-risk-5658e4b9.webp",
  "/images/mep-systems.webp",
  "/images/scan-split.webp",
  "/images/render-dusk.webp",
];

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
    <section className="relative overflow-hidden border-y border-line bg-blush pt-[100px] pb-[115px]">
      <div className="pointer-events-none absolute -bottom-20 left-1/2 h-[300px] w-[700px] -translate-x-1/2 bg-[radial-gradient(#d2042d08_0%,transparent_70%)]" />
      <div
        className="relative mx-auto max-w-[1100px] px-5"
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
                    i <= active ? "bg-linear-to-r from-brand to-brand-bright" : "bg-line"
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
                      ? "scale-112 border-brand bg-brand text-white shadow-[0_0_0_5px_#d2042d1f,0_8px_24px_#d2042d40]"
                      : i < active
                        ? "border-brand/35 bg-brand/8 text-brand"
                        : "border-line bg-white text-slate-500 shadow-[0_2px_8px_#0f172a0f]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`text-center text-[.7rem] leading-[1.35] transition-colors duration-300 ${
                    i === active ? "font-bold text-brand" : "font-semibold text-slate-500"
                  }`}
                >
                  {s.title}
                </span>
              </button>
            </li>
          ))}
        </ol>

        {/* Step card: image on the left, content on the right (stacked on mobile) */}
        <div
          key={active}
          className="grid animate-card-in overflow-hidden rounded-[24px] border border-line bg-white p-3 shadow-[0_4px_6px_#0f172a08,0_24px_50px_-20px_#0f172a26] min-[769px]:grid-cols-[0.95fr_1.05fr]"
        >
          {/* Left: image */}
          <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-ink min-[769px]:aspect-auto min-[769px]:min-h-[340px]">
            <Image
              src={stepImages[active % stepImages.length]}
              alt={step.title}
              fill
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink/60 via-ink/10 to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-[.72rem] font-bold tracking-[.15em] text-white uppercase backdrop-blur-md">
              Step {String(active + 1).padStart(2, "0")} / {String(processSteps.length).padStart(2, "0")}
            </span>
          </div>

          {/* Right: content */}
          <div className="relative flex flex-col justify-center px-6 py-8 min-[769px]:px-10 min-[769px]:py-10">
            <span
              aria-hidden
              className="pointer-events-none absolute top-4 right-6 text-[5.5rem] leading-none font-black text-slate-100 select-none max-[769px]:text-[4rem]"
            >
              {String(active + 1).padStart(2, "0")}
            </span>
            <div className="relative mb-6 grid size-[60px] place-items-center rounded-2xl bg-linear-135 from-brand to-brand-bright text-white shadow-[0_10px_28px_#d2042d33] [&_svg]:block">
              <Icon name={step.icon} size={26} strokeWidth={2.2} />
            </div>
            <span className="relative mb-3 h-[3px] w-10 rounded-full bg-brand" />
            <h3 className="relative mb-3.5 text-[1.55rem] leading-tight font-black tracking-[-.3px] text-ink max-[769px]:text-[1.3rem]">
              {step.title}
            </h3>
            <p className="relative leading-[1.8] text-slate-600">{step.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}