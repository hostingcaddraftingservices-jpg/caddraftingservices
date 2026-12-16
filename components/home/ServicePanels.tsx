"use client";

import Link from "next/link";
import Image from "@/components/SiteImage";
import { useState } from "react";
import { useSite } from "@/components/site/SiteProvider";

/** Six panels share one row; the one you point at opens up. Stacked on phones and tablets. */
export default function ServicePanels() {
  const { services } = useSite().home;
  const [active, setActive] = useState(0);
  return (
    <ul className="mt-12 flex gap-2 max-lg:flex-col lg:h-[520px]">
      {services.map((s, i) => {
        const open = i === active;
        const isPhoto = s.title.startsWith("3D");
        return (
          <li
            key={s.title}
            onMouseEnter={() => setActive(i)}
            className={`relative isolate min-w-0 overflow-hidden rounded-xl bg-night transition-[flex-grow] duration-600 ease-out-expo lg:basis-0 ${open ? "lg:grow-[6]" : "lg:grow"}`}
          >
            <Link href={s.href} onFocus={() => setActive(i)} className="block h-full min-h-[320px] lg:min-h-0">
              <Image
                src={s.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className={`-z-10 object-cover transition-opacity duration-500 ${isPhoto ? "" : "hue-rotate-180 invert"} ${open ? "opacity-90" : "lg:opacity-35"}`}
              />
              <span className={`absolute inset-0 -z-10 bg-linear-to-t from-night from-15% via-night/80 via-45% to-transparent transition-opacity ${open ? "" : "lg:opacity-0"}`} />
              <span
                aria-hidden
                className={`absolute bottom-6 left-1/2 -translate-x-1/2 rotate-180 text-xl font-extrabold whitespace-nowrap transition-opacity duration-300 [writing-mode:vertical-rl] max-lg:hidden ${open ? "opacity-0" : "delay-200"}`}
              >
                {s.title}
              </span>
              <span className={`absolute inset-x-0 bottom-0 p-7 transition-opacity duration-300 lg:w-[540px] ${open ? "lg:delay-250" : "lg:opacity-0"}`}>
                <span className="block text-[1.75rem] leading-[1.2] font-black tracking-[-0.02em]">{s.title}</span>
                <span className="mt-2 block leading-[1.6] text-slate-200">{s.description}</span>
                <span className="mt-3 block text-sm leading-[1.6] font-semibold text-white">{s.includes.join(", ")}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
