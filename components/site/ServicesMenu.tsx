"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import type { SiteContent } from "@/lib/cms/types";

/** Shown when no menu is saved in the admin panel. */
const starterColumns = [
  {
    title: "BIM Modeling",
    links: [
      { label: "Architectural BIM Services", href: "/architectural-bim-services" },
      { label: "Architectural 3D Modeling Services", href: "/architectural-3d-modeling-services" },
      { label: "Structural BIM Services", href: "/structural-bim-modeling" },
      { label: "Tekla BIM Services", href: "/tekla-bim-services" },
      { label: "MEP BIM Services", href: "/mep-bim-services" },
      { label: "Mechanical BIM Services", href: "/mechanical-bim-services" },
      { label: "Electrical BIM Services", href: "/electrical-bim-services" },
      { label: "Plumbing BIM Services", href: "/plumbing-bim-services" },
    ],
  },
  {
    title: "Drafting",
    links: [
      { label: "Revit Drafting Services", href: "/revit-drafting-services" },
      { label: "Architectural Drafting Services", href: "/architectural-drafting-services" },
      { label: "Mechanical Drafting Services", href: "/mechanical-drafting-services" },
      { label: "Electrical Drafting Services", href: "/electrical-drafting-services" },
      { label: "Plumbing Drafting Services", href: "/plumbing-drafting-services" },
      { label: "Shop Drawings Services", href: "/shop-drawings-services" },
    ],
  },
  {
    title: "Coordination",
    links: [
      { label: "BIM Coordination Services", href: "/bim-coordination-services" },
      { label: "Clash Detection Services", href: "/clash-detection-services" },
      { label: "BIM Consulting Services", href: "/bim-consulting-services" },
      { label: "4D Construction Simulation Services", href: "/4d-construction-simulation-services" },
    ],
  },
  {
    title: "Conversion & Visuals",
    links: [
      { label: "CAD to BIM Services", href: "/cad-to-bim-services" },
      { label: "Scan to BIM Services", href: "/scan-to-bim-services" },
      { label: "Revit Family Creation Services", href: "/revit-family-creation-services" },
      { label: "3D Rendering Services", href: "/3d-rendering-services" },
    ],
  },
];
/** The "all services" link at the end of the mobile menu. */
const starterPromo = { button: "All BIM Services", href: "/services" };

const ease = "cubic-bezier(.22, 1, .36, 1)";
const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

/** Four columns on desktop, an accordion inside the drawer on mobile. Headings are not links. */
export default function ServicesMenu({ menu, onNavigate }: { menu: SiteContent["menu"]; onNavigate: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const saved = (menu.columns ?? []).filter((c) => c.links?.length > 0);
  const columns = saved.length > 0 ? saved : starterColumns;
  const promo = menu.promo?.href ? menu.promo : starterPromo;
  // The menu stays in the page while closed so that closing can animate too. Its links only prefetch once it opens.
  const prefetch = open ? undefined : false;
  // A short delay keeps the menu open while the mouse moves diagonally to the headings.
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const hover = (next: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !isDesktop()) return;
    clearTimeout(timer.current);
    if (next) setOpen(true);
    else timer.current = setTimeout(() => setOpen(false), 300);
  };
  const navigate = () => {
    clearTimeout(timer.current);
    setOpen(false);
    onNavigate();
  };

  return (
    <div
      className="max-lg:border-b max-lg:border-[#eaeaea] lg:py-[27px]"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(e) => isDesktop() && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mega-menu"
        // A mouse click on desktop must not close the menu that hovering just opened.
        onClick={(e) => setOpen(e.detail > 0 && isDesktop() ? true : !open)}
        className="inline-flex items-center gap-1 transition-colors duration-300 hover:text-brand max-lg:w-full max-lg:justify-between max-lg:py-4 max-lg:text-[16.5px] max-lg:font-semibold"
      >
        {menu.servicesLabel}
        <span aria-hidden className={`ml-1 text-[11px] transition-transform duration-300 ${open ? "rotate-180" : ""}`}>▾</span>
      </button>

      <div id="mega-menu" data-mega={open ? "open" : "closed"}>
          <div
            className="grid motion-reduce:transition-none! lg:hidden"
            style={{ gridTemplateRows: open ? "1fr" : "0fr", visibility: open ? "inherit" : "hidden", transition: `grid-template-rows .35s ${ease}, visibility 0s ${open ? "0s" : ".35s"}` }}
          >
            <div className="min-h-0 overflow-hidden pl-4">
              {columns.map((c, i) => (
                <details key={c.title} name="services" open={i === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-2.5 text-[15px] font-semibold text-muted group-open:text-brand [&::-webkit-details-marker]:hidden">
                    {c.title}
                    <Icon name="chevron" size={15} className="transition-transform group-open:rotate-90" />
                  </summary>
                  <ul className="border-l-2 border-brand/25 pb-2 pl-4 text-[14.5px] text-muted">
                    {c.links.map((l) => (
                      <li key={l.label}><Link href={l.href} prefetch={prefetch} onClick={navigate} className="block py-1.5 hover:text-brand">{l.label}</Link></li>
                    ))}
                  </ul>
                </details>
              ))}
              <Link href={promo.href} prefetch={prefetch} onClick={navigate} className="mt-2 mb-4 block py-1.5 text-[15px] font-semibold text-brand">{promo.button}</Link>
            </div>
          </div>

          {/* Position and size are inline, so the panel never depends on generated CSS classes. */}
          <div
            data-lenis-prevent
            className="motion-reduce:transition-none! max-lg:hidden"
            style={{
              position: "absolute", top: "100%", left: 0, right: 0, zIndex: 999, padding: "28px max(40px, calc((100% - 1440px) / 2 + 40px))",
              maxHeight: "calc(100vh - 80px)", overflowY: "auto", background: "#faf9f6",
              borderTop: "3px solid #c90428", borderRadius: "0 0 20px 20px", boxShadow: "0 30px 50px -10px rgba(56, 56, 56, .25)",
              // Unrolls from under the header; the negative sides leave room for the shadow.
              clipPath: open ? "inset(0 -60px -90px -60px)" : "inset(0 -60px 100% -60px)",
              opacity: open ? 1 : 0, visibility: open ? "inherit" : "hidden",
              transition: `clip-path .4s ${ease}, opacity .25s ease, visibility 0s ${open ? "0s" : ".4s"}`,
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns.length}, auto)`, gap: 28 }}>
              {columns.map((c) => (
                <div key={c.title}>
                  {/* A heading, not a link */}
                  <p className="border-b border-brand/15 pb-2.5 text-[13px] leading-[1.3] font-extrabold tracking-[0.1em] text-brand-dark uppercase">{c.title}</p>
                  <ul className="mt-2.5">
                    {c.links.map((l) => (
                      <li key={l.label}>
                        <Link
                          href={l.href}
                          prefetch={prefetch}
                          onClick={navigate}
                          className={`group flex items-start gap-3 py-1 pl-0.5 text-[15px] leading-[1.75] font-medium transition-colors hover:text-brand ${pathname === l.href && pathname !== "/services" ? "text-brand" : "text-slate-900"}`}
                        >
                          <Icon name="chevron" size={10} strokeWidth={4} className="mt-2 shrink-0 text-brand transition-transform group-hover:translate-x-1" />
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            </div>
      </div>
    </div>
  );
}