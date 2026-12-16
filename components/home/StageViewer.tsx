"use client";

import Image from "@/components/SiteImage";
import { useEffect, useState } from "react";

const stages = [
  { name: "Scan", image: "/images/services/scan-to-bim.webp", alt: "Point cloud of a building turning into a 3D model", note: "Point clouds converted into clean geometry" },
  { name: "Drawing", image: "/images/services/cad.webp", alt: "CAD floor plan, elevations and section", note: "Plans, elevations, and sections in 2D" },
  { name: "Model", image: "/images/services/bim.webp", alt: "BIM model showing structure and MEP systems", note: "Coordinated structure and MEP in 3D" },
  { name: "Render", image: "/images/services/3d-rendering.webp", alt: "Photorealistic rendering of a corner building", note: "Photorealistic visuals before construction" },
];

/** Hero viewer: each stage wipes over the previous one. Runs once through, then waits for the visitor. */
export default function StageViewer() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched || active === stages.length - 1) return;
    const timer = setTimeout(() => setActive(active + 1), 2600);
    return () => clearTimeout(timer);
  }, [active, touched]);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-white max-lg:aspect-4/3">
        {stages.map((s, i) => (
          <div
            key={s.name}
            aria-hidden={i !== active}
            className="absolute inset-0 bg-white transition-[clip-path] duration-1000 ease-[cubic-bezier(.7,0,.2,1)]"
            style={{ clipPath: i <= active ? "inset(0 0 0 0)" : "inset(0 0 0 100%)" }}
          >
            <Image src={s.image} alt={s.alt} fill sizes="(max-width: 1024px) 100vw, 600px" priority={i === 0} className="object-cover" />
          </div>
        ))}
      </div>
      <div role="group" aria-label="Project stage" className="mt-5 grid grid-cols-4 gap-2">
        {stages.map((s, i) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setTouched(true);
              setActive(i);
            }}
            className={`border-t-4 pt-3 text-left font-extrabold transition-colors ${
              i <= active ? "border-brand" : "border-slate-200"
            } ${i === active ? "text-slate-900" : "text-slate-500 hover:text-slate-900"}`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <p className="mt-2 text-slate-600">{stages[active].note}</p>
    </div>
  );
}
