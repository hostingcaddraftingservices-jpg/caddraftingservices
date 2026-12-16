"use client";

import Image from "@/components/SiteImage";
import { useState } from "react";
import Icon from "@/components/Icon";

type Side = { src: string; label: string };

/** Drag, tap, or use the arrow keys to compare two images of the same view. */
export default function CompareSlider({ before, after }: { before: Side; after: Side }) {
  const [position, setPosition] = useState(50);
  const sizes = "(max-width: 1024px) 100vw, 460px";
  const tag = "absolute bottom-5 rounded-[4px] bg-[#1c1c1cd9] px-3.5 py-2 text-xs font-extrabold tracking-[1px] text-white uppercase";

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-[20px] border-4 border-[#3a3a3a] bg-white shadow-[0_30px_60px_-20px_#000000b3] has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-white">
      <Image src={after.src} alt={after.label} fill priority sizes={sizes} className="object-cover" />
      <span className={`${tag} right-5 border-r-[3px] border-brand`}>{after.label}</span>

      <div className="absolute inset-0 bg-white" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={before.src} alt={before.label} fill priority sizes={sizes} className="object-cover" />
        <span className={`${tag} left-5 border-l-[3px] border-slate-400`}>{before.label}</span>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-brand" style={{ left: `${position}%` }}>
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full border-4 border-brand bg-white text-brand">
          <Icon name="compare" size={18} strokeWidth={2} />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Compare ${before.label} with ${after.label}`}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
