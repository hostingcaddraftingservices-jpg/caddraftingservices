"use client";

import Image from "@/components/SiteImage";
import Eyebrow from "@/components/Eyebrow";
import { useSite } from "@/components/site/SiteProvider";
import { h2Responsive } from "@/lib/ui";

/** Two lines: the last word, or "& word", goes on the second one. */
const titleLines = (title: string) => title.replace(/ ((?:& )?\S+)$/, "\n$1").split("\n");

/** Industries grid: every card is shown at once (no slider).
 *  1 column on phones, 2 on tablets, 3 on laptops, 4 on wide screens.
 *  flex-wrap + justify-center keeps an unfinished last row centred. */
export default function Industries() {
  const { sectors } = useSite().home;

  return (
    <section className="relative overflow-hidden border-y border-line bg-cream py-[120px] max-[641px]:py-20">
      <div className="pointer-events-none absolute inset-0 grid-paper-[50px] [--grid-line:#0f172a08]" />
      {/* Soft red glow behind the grid */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/5 blur-3xl" />

      <div className="wrap relative">
        <div className="mb-[60px] flex flex-col items-center text-center max-[769px]:mb-10">
          <Eyebrow className="mb-[18px]! text-[.8rem]">Expertise by Domain</Eyebrow>
          <h2 className={`mb-5 text-5xl leading-[1.15] font-black tracking-[-1.2px] text-ink ${h2Responsive}`}>
            Industries We Serve
          </h2>
          <p className="max-w-[750px] text-[1.15rem] leading-[1.75] text-slate-600">
            We provide tailored drafting and modeling solutions across diverse construction sectors.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5 min-[993px]:gap-6 min-[1201px]:gap-[30px]">
          {sectors.map((s, i) => (
            <article
              key={s.image}
              className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-[18px] shadow-[0_1px_2px_#0f172a08,0_10px_30px_-12px_#0f172a14] transition-all duration-500 ease-out-expo hover:-translate-y-2 hover:border-brand/25 hover:shadow-[0_30px_60px_-20px_#d2042d40] min-[641px]:w-[calc(50%-10px)] min-[641px]:p-5 min-[993px]:w-[calc(33.333%-16px)] min-[1201px]:w-[calc(25%-22.5px)]"
            >
              {/* Red accent bar that grows along the top edge on hover */}
              <span className="pointer-events-none absolute top-0 left-1/2 z-10 h-[3px] w-0 -translate-x-1/2 rounded-full bg-linear-to-r from-brand-dark via-brand to-brand-dark transition-all duration-500 ease-out-expo group-hover:w-2/3" />

              <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-mist">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 992px) 50vw, (max-width: 1200px) 33vw, 340px"
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-ink/35" />
                {/* Red tint that fades in on hover */}
                <div className="absolute inset-0 bg-linear-to-t from-brand/45 via-brand/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                {/* Soft shine that sweeps across on hover */}
                <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-linear-to-r from-transparent via-white/30 to-transparent transition-all duration-1000 ease-out group-hover:left-[150%]" />
                <span className="absolute top-3 left-3 rounded-full border border-white/50 bg-white/90 px-3 py-1 text-[.8rem] font-extrabold tracking-[.5px] text-brand shadow-[0_2px_6px_#0f172a14] backdrop-blur-md transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex grow flex-col px-1 pt-[22px] pb-2.5">
                <span className="mb-3 h-[3px] w-8 rounded-full bg-brand/80 transition-all duration-500 ease-out-expo group-hover:w-14" />
                <h3 className="mb-2.5 text-xl leading-[1.25] font-black tracking-[-.4px] text-ink transition-colors duration-300 group-hover:text-brand min-[641px]:min-h-[2.5em] min-[993px]:max-[1201px]:text-[1.15rem]">
                  {titleLines(s.title).map((line) => <span key={line} className="block">{line}</span>)}
                </h3>
                <p className="text-[.92rem] leading-[1.6] text-slate-600 transition-colors duration-300 group-hover:text-slate-800">
                  {s.text}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-brand to-brand-bright transition-[width] duration-500 ease-out-expo group-hover:w-full" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}