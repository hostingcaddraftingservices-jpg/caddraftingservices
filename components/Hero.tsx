"use client";

import Image from "@/components/SiteImage";
import { useEffect, useState } from "react";
import { useSite } from "@/components/site/SiteProvider";
import { btnPrimary } from "@/lib/ui";

export default function Hero() {
  const { heroSlides } = useSite().home;
  const [active, setActive] = useState(0);
  const slide = heroSlides[active];

  useEffect(() => {
    const timer = setTimeout(() => setActive((active + 1) % heroSlides.length), 6000);
    return () => clearTimeout(timer);
  }, [active, heroSlides.length]);

  return (
    // min-height instead of a fixed height: on short screens or long titles the hero grows,
    // so the button is never cut. pb leaves room for the slide dots and the rounded bottom curve.
    <section className="relative flex min-h-[max(600px,90vh)] items-center overflow-hidden bg-black pt-24 pb-32">
      {heroSlides.map((s, i) => (
        <div
          key={s.title}
          className={`absolute inset-0 transition-[opacity,scale] duration-1000 ${i === active ? "" : "scale-105 opacity-0"}`}
        >
          <Image src={s.image} alt="" fill sizes="100vw" priority={i === 0} className="object-cover" />
        </div>
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#0a0a0ae6_0%,#82000099_100%)]" />

      <div key={active} className="wrap relative z-2 animate-hero-in text-center">
        <h1 className="mb-6 bg-[linear-gradient(135deg,#fff_45%,#ff333d_100%)] bg-clip-text text-[64px] leading-[1.15] font-extrabold text-transparent drop-shadow-[0_4px_12px_#0006] max-[1025px]:text-[2.8rem] max-[769px]:text-[2.2rem]">
          {slide.title}
        </h1>
        <p className="mx-auto mb-10 max-w-[800px] text-[22px] leading-[1.6] text-white/90 max-[769px]:text-[18px]">{slide.text}</p>
        <a href="#contact" className={btnPrimary}>Free Consultation</a>
      </div>

      <div className="absolute bottom-14 left-1/2 z-2 flex -translate-x-1/2 gap-3">
        {heroSlides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Show slide ${i + 1}: ${s.title}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className="group py-4"
          >
            <span className={`block h-1 w-10 rounded-full transition-all duration-300 ${i === active ? "bg-brand" : "bg-white/30 group-hover:bg-white/60"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}