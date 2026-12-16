"use client";

import Link from "next/link";
import Image from "@/components/SiteImage";
import { useState } from "react";
import { useSite } from "@/components/site/SiteProvider";

/** Services listed like a drawing register, with the matching sheet printed in red beside it. */
export default function ServiceRegister() {
  const { services } = useSite().home;
  const [active, setActive] = useState(0);
  return (
    <div className="mt-12 grid gap-12 lg:grid-cols-[1.25fr_1fr]">
      <ul className="grid auto-rows-fr border-t-2 border-slate-900">
        {services.map((s, i) => (
          <li key={s.title} className="border-b border-slate-300">
            <Link
              href={s.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`grid h-full items-center gap-x-8 gap-y-2 py-6 pr-4 transition-[padding,background-color] duration-300 sm:grid-cols-[1fr_1.35fr] ${i === active ? "lg:bg-brand/5 lg:pl-5" : ""}`}
            >
              <span className={`text-[1.45rem] leading-[1.2] font-black tracking-[-0.02em] ${i === active ? "text-slate-900 lg:text-brand" : "text-slate-900"}`}>{s.title}</span>
              <span className="leading-[1.6] text-slate-600">{s.description}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative isolate overflow-hidden bg-brand max-lg:hidden">
        {services.map((s, i) => (
          <Image
            key={s.title}
            src={s.image}
            alt=""
            fill
            sizes="480px"
            className={`object-cover transition-opacity duration-500 ${s.title.startsWith("3D") ? "grayscale mix-blend-multiply" : "grayscale invert mix-blend-screen"} ${i === active ? "" : "opacity-0"}`}
          />
        ))}
        <p className="absolute inset-x-0 bottom-0 bg-white p-6 leading-[1.6] font-semibold text-slate-900">{services[active].includes.join(", ")}</p>
      </div>
    </div>
  );
}
