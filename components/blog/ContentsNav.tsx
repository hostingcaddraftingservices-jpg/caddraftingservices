"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { blogWrap } from "@/lib/ui";

/** Sticky bar below the header: the sections of the article, a line that shows how much has been read, and a quote button. */
export default function ContentsNav({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState("");
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const update = () => {
      const passed = items.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 220);
      setActive(passed.at(-1)?.id ?? "");
      const article = document.getElementById("article-text")?.getBoundingClientRect();
      if (article && line.current) {
        const read = (window.innerHeight * 0.6 - article.top) / article.height;
        line.current.style.transform = `scaleX(${Math.min(1, Math.max(0, read))})`;
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  // Keeps the current section in view when the list is wider than the screen.
  useEffect(() => {
    const el = list.current;
    const link = el?.querySelector<HTMLElement>("[aria-current]");
    if (el) el.scrollTo({ left: link ? link.offsetLeft - 16 : 0, behavior: "smooth" });
  }, [active]);

  return (
    <div className="sticky top-(--header-bottom,0px) z-[900] border-b border-slate-200 bg-white/95 backdrop-blur-[10px] transition-[top] duration-(--header-speed) ease-out">
      <div className={`${blogWrap} flex items-center gap-6`}>
        <nav aria-label="In this article" className="min-w-0 grow">
          <ol ref={list} className="relative -ml-2.5 flex overflow-x-auto pr-6 [mask-image:linear-gradient(90deg,#000_calc(100%-28px),transparent)] [scrollbar-width:none]">
            {items.map((item) => (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  aria-current={item.id === active ? "location" : undefined}
                  className={`block px-2.5 py-4 text-[.95rem] whitespace-nowrap transition-colors ${item.id === active ? "font-bold text-brand" : "font-medium text-slate-500 hover:text-slate-900"}`}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <Link href="/#contact" className="shrink-0 rounded-lg bg-brand px-4 py-2 text-[.95rem] font-bold text-white transition-colors hover:bg-brand-dark max-sm:hidden">Get a free quote</Link>
      </div>
      <span ref={line} aria-hidden style={{ transform: "scaleX(0)" }} className="absolute -bottom-px left-0 h-[3px] w-full origin-left bg-brand" />
    </div>
  );
}
