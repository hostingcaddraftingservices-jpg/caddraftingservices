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
      { label: "Architectural BIM Services", href: "/services/architectural-bim-services" },
      { label: "Architectural 3D Modeling Services", href: "/services/architectural-3d-modeling-services" },
      { label: "Structural BIM Services", href: "/services/structural-bim-modeling" },
      { label: "Tekla BIM Services", href: "/services/tekla-bim-services" },
      { label: "MEP BIM Services", href: "/services/mep-bim-services" },
      { label: "Mechanical BIM Services", href: "/services/mechanical-bim-services" },
      { label: "Electrical BIM Services", href: "/services/electrical-bim-services" },
      { label: "Plumbing BIM Services", href: "/services/plumbing-bim-services" },
    ],
  },
  {
    title: "Drafting",
    links: [
      { label: "Revit Drafting Services", href: "/services/revit-drafting-services" },
      { label: "Architectural Drafting Services", href: "/services/architectural-drafting-services" },
      { label: "Mechanical Drafting Services", href: "/services/mechanical-drafting-services" },
      { label: "Electrical Drafting Services", href: "/services/electrical-drafting-services" },
      { label: "Plumbing Drafting Services", href: "/services/plumbing-drafting-services" },
      { label: "Shop Drawings Services", href: "/services/shop-drawings-services" },
    ],
  },
  {
    title: "Coordination",
    links: [
      { label: "BIM Coordination Services", href: "/services/bim-coordination-services" },
      { label: "Clash Detection Services", href: "/services/clash-detection-services" },
      { label: "BIM Consulting Services", href: "/services/bim-consulting-services" },
      { label: "4D Construction Simulation Services", href: "/services/4d-construction-simulation-services" },
    ],
  },
  {
    title: "Conversion & Visuals",
    links: [
      { label: "CAD to BIM Services", href: "/services/architectural-bim-services#cad-to-bim" },
      { label: "Scan to BIM Services", href: "/#contact" },
      { label: "Revit Family Creation Services", href: "/services/architectural-bim-services#revit-families" },
      { label: "3D Rendering Services", href: "/services/architectural-3d-modeling-services#rendering" },
    ],
  },
];
const starterPromo = { title: "15000+ BIM Projects", text: "Get a Free Quote in 24 Hours", button: "All BIM Services", href: "/services" };

const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

/** Four columns and a dark box on desktop, an accordion inside the drawer on mobile. Headings are not links. */
export default function ServicesMenu({ menu, onNavigate }: { menu: SiteContent["menu"]; onNavigate: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const saved = (menu.columns ?? []).filter((c) => c.links?.length > 0);
  const columns = saved.length > 0 ? saved : starterColumns;
  const promo = menu.promo?.href ? menu.promo : starterPromo;
  // Only read while the menu is open, so never on the server.
  const desktop = open && isDesktop();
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

      {open && (
        <div id="mega-menu">
          {!desktop && <div className="pb-4 pl-4">
            {columns.map((c, i) => (
              <details key={c.title} name="services" open={i === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between py-2.5 text-[15px] font-semibold text-muted group-open:text-brand [&::-webkit-details-marker]:hidden">
                  {c.title}
                  <Icon name="chevron" size={15} className="transition-transform group-open:rotate-90" />
                </summary>
                <ul className="border-l-2 border-brand/25 pb-2 pl-4 text-[14.5px] text-muted">
                  {c.links.map((l) => (
                    <li key={l.label}><Link href={l.href} onClick={navigate} className="block py-1.5 hover:text-brand">{l.label}</Link></li>
                  ))}
                </ul>
              </details>
            ))}
            <Link href={promo.href} onClick={navigate} className="mt-2 block py-1.5 text-[15px] font-semibold text-brand">{promo.button}</Link>
          </div>}

          {/* Position and size are inline, so the panel never depends on generated CSS classes. */}
          {desktop && (
            <div
              data-lenis-prevent
              style={{
                position: "absolute", top: "100%", left: 0, right: 0, zIndex: 999, padding: "28px 30px",
                display: "grid", gridTemplateColumns: "minmax(0, 1fr) 244px", gap: 28,
                maxHeight: "calc(100vh - 80px)", overflowY: "auto", background: "#faf9f6",
                borderTop: "3px solid #c90428", borderRadius: "0 0 20px 20px", boxShadow: "0 30px 50px -10px rgba(56, 56, 56, .25)",
              }}
            >
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`, gap: 28 }}>
                {columns.map((c) => (
                  <div key={c.title}>
                    {/* A heading, not a link */}
                    <p className="border-b border-brand/15 pb-2.5 text-[13px] leading-[1.3] font-extrabold tracking-[0.1em] text-brand-dark uppercase">{c.title}</p>
                    <ul className="mt-2.5">
                      {c.links.map((l) => (
                        <li key={l.label}>
                          <Link
                            href={l.href}
                            onClick={navigate}
                            className={`group flex items-center gap-[18px] py-1 pl-0.5 text-[15px] leading-[1.75] font-medium transition-colors hover:text-brand ${pathname === l.href && pathname !== "/services" ? "text-brand" : "text-slate-900"}`}
                          >
                            <Icon name="chevron" size={10} strokeWidth={4} className="shrink-0 text-brand transition-transform group-hover:translate-x-1" />
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", minHeight: 348, padding: "0 20px", borderRadius: 16, borderLeft: "4px solid #c90428", background: "#383838", color: "#fff" }}
              >
                <p className="text-[25px] leading-[1.15] font-bold">{promo.title}</p>
                <p className="mt-3 text-[14px] font-medium text-white/75">{promo.text}</p>
                <Link href={promo.href} onClick={navigate} className="mt-3.5 inline-flex items-center gap-2.5 rounded-full bg-brand px-5 py-2 text-[15px] font-bold whitespace-nowrap text-white transition-colors hover:bg-brand-dark">
                  {promo.button} <Icon name="arrowRight" size={16} strokeWidth={3} />
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
