"use client";

import Image from "@/components/SiteImage";
import { useRef } from "react";

/** Dark CAD canvas: full-width crosshair and live coordinates follow the pointer. */
export default function ModelSpace({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const readout = useRef<HTMLParagraphElement>(null);

  // Written straight to the DOM, so moving the pointer never re-renders the page.
  const track = (e: React.PointerEvent) => {
    const el = root.current;
    if (!el || e.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    if (readout.current) readout.current.textContent = `X ${(x * 25).toFixed(0)}  Y ${((box.height - y) * 25).toFixed(0)}  mm`;
  };

  return (
    <section
      ref={root}
      onPointerMove={track}
      className="relative isolate overflow-hidden bg-night text-white [--x:72%] [--y:34%]"
    >
      <div className="absolute inset-0 -z-20 grid-paper-[40px] [--grid-line:#ffffff0a]" />
      <div className="absolute inset-y-0 right-0 -z-10 w-full opacity-30 [mask-image:linear-gradient(90deg,transparent_12%,#000_60%)] lg:w-[68%] lg:opacity-90">
        <Image src="/images/services/cad.webp" alt="" fill priority sizes="(max-width: 1024px) 100vw, 68vw" className="object-cover object-[40%_42%] hue-rotate-180 invert mix-blend-screen" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 max-lg:hidden">
        <div className="absolute inset-y-0 left-(--x) w-px bg-white/45" />
        <div className="absolute inset-x-0 top-(--y) h-px bg-white/45" />
        <div className="absolute top-(--y) left-(--x) size-4 -translate-1/2 border border-brand-bright" />
      </div>
      {children}
      <p ref={readout} aria-hidden className="absolute right-6 bottom-5 bg-night px-3 py-1 text-sm whitespace-pre tabular-nums text-slate-300 max-lg:hidden">X 25920  Y 12400  mm</p>
    </section>
  );
}
