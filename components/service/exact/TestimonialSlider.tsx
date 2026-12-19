"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";

/** Slider for review cards: 1 card on phones, 2 on tablets, 3 on desktop.
 *  Arrows, dots, swipe and the keyboard all work. It moves on its own every
 *  6 seconds, stops while the mouse or keyboard focus is on it, and never moves
 *  on its own for people who have turned on "reduce motion". */
export default function TestimonialSlider({
  children,
  label = "Client reviews",
  interval = 6000,
  tone = "light",
}: {
  children: React.ReactNode;
  label?: string;
  interval?: number;
  /** "dark" styles the arrows and dots for a dark section. */
  tone?: "light" | "dark";
}) {
  const items = Children.toArray(children);
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [positions, setPositions] = useState(1);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  /** Width of one card plus the gap after it. */
  const step = useCallback(() => {
    const t = track.current;
    const first = t?.firstElementChild as HTMLElement | null;
    if (!t || !first) return 0;
    return first.offsetWidth + (parseFloat(getComputedStyle(t).columnGap) || 0);
  }, []);

  /** How many stops the slider has, given how many cards fit at once. */
  const measure = useCallback(() => {
    const t = track.current;
    const s = step();
    if (!t || !s) return;
    const perView = Math.max(1, Math.round((t.clientWidth + 1) / s));
    setPositions(Math.max(1, items.length - perView + 1));
    setIndex(Math.round(t.scrollLeft / s));
  }, [items.length, step]);

  useEffect(() => {
    measure();
    const t = track.current;
    if (!t) return;
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = useCallback(
    (i: number) => {
      const t = track.current;
      if (!t) return;
      const last = positions - 1;
      const next = i < 0 ? last : i > last ? 0 : i;
      t.scrollTo({ left: next * step(), behavior: reduced ? "auto" : "smooth" });
    },
    [positions, reduced, step],
  );

  // Moves on its own unless paused, motion is reduced, or there is nothing to move to.
  useEffect(() => {
    if (paused || reduced || positions < 2) return;
    const id = window.setInterval(() => go(index + 1), interval);
    return () => window.clearInterval(id);
  }, [go, index, interval, paused, positions, reduced]);

  const onScroll = () => {
    const s = step();
    if (s && track.current) setIndex(Math.round(track.current.scrollLeft / s));
  };

  const onDark = tone === "dark";
  const arrow = `flex size-12 items-center justify-center rounded-full border transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
    onDark
      ? "border-white/15 bg-white/5 text-white backdrop-blur-sm"
      : "border-line bg-white text-slate-900 shadow-[0_8px_20px_-12px_rgba(18,8,9,.35)]"
  }`;
  const dotIdle = onDark ? "w-2.5 bg-white/25 hover:bg-white/50" : "w-2.5 bg-slate-900/20 hover:bg-slate-900/40";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
      }}
    >
      <ul
        ref={track}
        onScroll={onScroll}
        className="-mx-3 flex snap-x snap-mandatory scroll-px-3 gap-5 overflow-x-auto px-3 pt-2 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((child, i) => (
          <li
            key={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
            className="flex w-full shrink-0 snap-start md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
          >
            {child}
          </li>
        ))}
      </ul>

      {positions > 1 && (
        <div className="mt-4 flex items-center justify-center gap-5">
          <button type="button" aria-label="Previous review" onClick={() => go(index - 1)} className={arrow}>
            <span aria-hidden className="text-[18px]/[1]">←</span>
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: positions }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to review ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  i === index ? "w-8 bg-brand" : dotIdle
                }`}
              />
            ))}
          </div>
          <button type="button" aria-label="Next review" onClick={() => go(index + 1)} className={arrow}>
            <span aria-hidden className="text-[18px]/[1]">→</span>
          </button>
        </div>
      )}
    </div>
  );
}