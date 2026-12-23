"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";

/** The header shows this dropdown for the menu link that has this address. */
export const engagementHref = "/engagement-models";

const links = [
  { label: "All Engagement Models", href: engagementHref },
  { label: "Dedicated CAD Teams", href: "/engagement-models/dedicated-cad-teams" },
  { label: "Dedicated BIM Teams", href: "/engagement-models/dedicated-bim-teams" },
  { label: "Project-Based Engagement", href: "/engagement-models/project-based" },
  { label: "Hourly-Based Engagement", href: "/engagement-models/hourly-based" },
];

const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

/** A small dropdown on desktop, an accordion inside the drawer on mobile. */
export default function EngagementMenu({ label, onNavigate }: { label: string; onNavigate: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const hover = (next: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !isDesktop()) return;
    clearTimeout(timer.current);
    if (next) setOpen(true);
    else timer.current = setTimeout(() => setOpen(false), 200);
  };
  const navigate = () => {
    clearTimeout(timer.current);
    setOpen(false);
    onNavigate();
  };
  const current = pathname.startsWith(engagementHref);

  return (
    <div
      className="max-lg:border-b max-lg:border-line lg:relative lg:py-[27px]"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(e) => isDesktop() && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="engagement-menu"
        // A mouse click on desktop must not close the menu that hovering just opened.
        onClick={(e) => setOpen(e.detail > 0 && isDesktop() ? true : !open)}
        className={`inline-flex items-center gap-1 whitespace-nowrap transition-colors duration-300 hover:text-brand max-lg:w-full max-lg:justify-between max-lg:py-4 max-lg:text-[16.5px] max-lg:font-semibold ${current ? "text-brand" : ""}`}
      >
        {label}
        <span aria-hidden className={`ml-1 text-[11px] transition-transform duration-300 ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      <ul
        id="engagement-menu"
        className={`${open ? "" : "hidden"} max-lg:pb-3 max-lg:pl-4 lg:absolute lg:top-full lg:left-0 lg:z-[1000] lg:w-[290px] lg:rounded-b-[20px] lg:border-t-[3px] lg:border-brand lg:bg-[#faf9f6] lg:p-5 lg:shadow-[0_30px_50px_-10px_rgba(56,56,56,.25)]`}
      >
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              onClick={navigate}
              className={`group flex items-start gap-3 py-1 text-[15px] leading-[1.75] font-medium transition-colors hover:text-brand ${pathname === l.href ? "text-brand" : "text-slate-900"}`}
            >
              <Icon name="chevron" size={10} strokeWidth={4} className="mt-2 shrink-0 text-brand transition-transform group-hover:translate-x-1" />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}