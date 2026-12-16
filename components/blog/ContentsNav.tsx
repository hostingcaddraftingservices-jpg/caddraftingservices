"use client";

import { useEffect, useState } from "react";

/** Table of contents that highlights the section being read. */
export default function ContentsNav({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const update = () => {
      const passed = items.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 200);
      setActive((passed.at(-1) ?? items[0]).id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);

  return (
    <nav aria-label="In this article">
      <p className="font-extrabold text-slate-900">In this article</p>
      <ol className="mt-4">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={item.id === active ? "location" : undefined}
              className={`block border-l-[3px] py-2 pl-4 text-[.95rem] leading-[1.45] transition-colors ${
                item.id === active ? "border-brand font-bold text-brand" : "border-slate-200 text-slate-500 hover:text-slate-900"
              }`}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
