"use client";

import Image from "@/components/SiteImage";
import { useRef } from "react";
import Eyebrow from "@/components/Eyebrow";
import Icon from "@/components/Icon";
import { useSite } from "@/components/site/SiteProvider";
import { h2Responsive } from "@/lib/ui";

const controlBtn =
  "flex size-12 items-center justify-center rounded-full border-[1.5px] border-slate-300 bg-white text-slate-900 shadow-[0_4px_12px_#0f172a0a] transition-all duration-300 ease-out-expo hover:scale-105 hover:border-brand hover:bg-brand hover:text-white hover:shadow-[0_6px_16px_#d2042d40] active:scale-95";

/** Two lines: the last word, or "& word", goes on the second one. */
const titleLines = (title: string) => title.replace(/ ((?:& )?\S+)$/, "\n$1").split("\n");

export default function Industries() {
  const { sectors } = useSite().home;
  const track = useRef<HTMLDivElement>(null);

  /** Scrolls one card, wrapping around at either end. */
  const slide = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const [first, second] = Array.from(el.children) as HTMLElement[];
    const step = second.offsetLeft - first.offsetLeft;
    const max = el.scrollWidth - el.clientWidth;
    const atEnd = direction > 0 ? el.scrollLeft >= max - 5 : el.scrollLeft <= 5;
    el.scrollTo({ left: atEnd ? (direction > 0 ? 0 : max) : el.scrollLeft + direction * step });
  };

  return (
    <section className="relative overflow-hidden border-y border-slate-200 bg-[radial-gradient(120%_100%_at_50%_100%,#fff_50%,#f8fafc_100%)] py-[120px] max-[641px]:py-20">
      <div className="pointer-events-none absolute inset-0 grid-paper-[50px] [--grid-line:#0f172a04]" />
      <div className="wrap relative">
        <div className="relative mb-[50px] flex flex-col items-center text-center max-[769px]:mb-10">
          <Eyebrow className="mb-[18px]! text-[.8rem]">Expertise by Domain</Eyebrow>
          <h2 className={`mb-5 text-5xl leading-[1.15] font-black tracking-[-1.2px] text-slate-900 ${h2Responsive}`}>
            Industries We Serve
          </h2>
          <p className="max-w-[750px] text-[1.15rem] leading-[1.75] text-slate-600">
            We provide tailored drafting and modeling solutions across diverse construction sectors.
          </p>
          <div className="flex gap-3 max-[992px]:mt-6 min-[992px]:absolute min-[992px]:right-0 min-[992px]:bottom-0">
            <button type="button" aria-label="Previous Slide" onClick={() => slide(-1)} className={controlBtn}>
              <Icon name="arrowLeft" size={20} />
            </button>
            <button type="button" aria-label="Next Slide" onClick={() => slide(1)} className={controlBtn}>
              <Icon name="arrowRight" size={20} />
            </button>
          </div>
        </div>

        <div
          ref={track}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pt-2.5 pb-[30px] [scrollbar-width:none] min-[993px]:gap-6 min-[1201px]:gap-[30px]"
        >
          {sectors.map((s, i) => (
            <article
              key={s.image}
              className="group relative flex shrink-0 basis-full snap-start flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/85 p-[18px] shadow-[0_10px_30px_#0f172a05] transition-all duration-450 ease-out-expo hover:-translate-y-2 hover:border-brand/20 hover:shadow-[0_20px_40px_#0f172a0f,0_1px_3px_#d2042d0d] min-[641px]:basis-[calc(50%-10px)] min-[641px]:p-5 min-[993px]:basis-[calc(33.333%-16px)] min-[1201px]:basis-[calc(25%-22.5px)]"
            >
              <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-slate-100 shadow-[0_4px_15px_#0f172a0a]">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 992px) 50vw, 300px"
                  className="object-cover transition-transform duration-600 ease-out-expo group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-linear-to-b from-transparent from-50% to-night/25" />
                <span className="absolute top-3 left-3 rounded-full border border-brand/10 bg-white/90 px-3 py-1 text-[.8rem] font-extrabold tracking-[.5px] text-brand shadow-[0_2px_6px_#0000000d] transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="px-1 pt-[22px] pb-2.5">
                <h3 className="mb-2.5 text-xl leading-[1.25] font-black tracking-[-.4px] text-slate-900 transition-colors duration-300 group-hover:text-brand min-[641px]:min-h-[2.5em] min-[993px]:max-[1201px]:text-[1.15rem]">
                  {titleLines(s.title).map((line) => <span key={line} className="block">{line}</span>)}
                </h3>
                <p className="text-[.92rem] leading-[1.55] text-slate-600 transition-colors duration-300 group-hover:text-slate-800 min-[641px]:min-h-[4.8rem]">
                  {s.text}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-brand to-[#ef4444] transition-[width] duration-400 ease-out-expo group-hover:w-full" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
