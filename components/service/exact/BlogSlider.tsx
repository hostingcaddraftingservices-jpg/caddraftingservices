"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";

/** Horizontal slider: 3 cards visible on desktop, 2 on tablet, 1 (and a bit) on mobile.
 *  Swipe or use the arrows; the arrows hide when everything already fits. */
export default function BlogSlider({ children }: { children: React.ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [can, setCan] = useState({ prev: false, next: false });

  const update = useCallback(() => {
    const el = list.current;
    if (!el) return;
    setCan({
      prev: el.scrollLeft > 4,
      next: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = list.current;
    if (!el) return;
    const item = el.querySelector("li");
    const step = item ? item.getBoundingClientRect().width + 24 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const arrow =
    "flex size-12 items-center justify-center rounded-full border border-line bg-white text-[20px] font-bold text-ink shadow-[0_8px_20px_-10px_#12080966] transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white disabled:pointer-events-none disabled:opacity-35";

  return (
    <div>
      <ul
        ref={list}
        onScroll={update}
        className="-mx-2 flex snap-x snap-mandatory gap-6 overflow-x-auto px-2 pt-3 pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <li className="shrink-0 basis-[86%] snap-start sm:basis-[calc((100%-24px)/2)] lg:basis-[calc((100%-48px)/3)]">
            {child}
          </li>
        ))}
      </ul>

      {(can.prev || can.next) && (
        <div className="mt-2 flex justify-center gap-3">
          <button type="button" aria-label="Previous articles" onClick={() => go(-1)} disabled={!can.prev} className={arrow}>
            ←
          </button>
          <button type="button" aria-label="Next articles" onClick={() => go(1)} disabled={!can.next} className={arrow}>
            →
          </button>
        </div>
      )}
    </div>
  );
}