"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import Image from "@/components/SiteImage";
import type { SiteContent } from "@/lib/cms/types";

/** Shown when no menu is saved in the admin panel. */
const starterColumns = [
  {
    title: "Architectural BIM Services",
    links: [
      { label: "Architectural BIM Services", href: "/architectural-bim-services" },
      { label: "Revit Family Creation Services", href: "/revit-family-creation-services" },
    ],
  },
  {
    title: "Structural BIM Services",
    links: [{ label: "Structural BIM Services", href: "/structural-bim-modeling" }],
  },
  {
    title: "MEP BIM Services",
    links: [
      { label: "MEP BIM Services", href: "/mep-bim-services" },
      { label: "Mechanical BIM Services", href: "/mechanical-bim-services" },
      { label: "Electrical BIM Services", href: "/electrical-bim-services" },
      { label: "Plumbing BIM Services", href: "/plumbing-bim-services" },
    ],
  },
  {
    title: "3D Rendering Services",
    links: [{ label: "3D Rendering Services", href: "/3d-rendering-services" }],
  },
];
/** The "all services" link at the end of the mobile menu. */
const starterPromo = { button: "All BIM Services", href: "/services" };

const ease = "cubic-bezier(.22, 1, .36, 1)";
const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

/** Opening and closing for a wide menu in the header. Only one of them is open at a time. */
export function useMegaMenu(name: string) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const close = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new CustomEvent("mega-menu", { detail: name }));
    const other = (e: Event) => isDesktop() && (e as CustomEvent).detail !== name && setOpen(false);
    const outside = (e: PointerEvent) => isDesktop() && !root.current?.contains(e.target as Node) && setOpen(false);
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("mega-menu", other);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("mega-menu", other);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open, name]);
  // Short delays: the menu does not open when the mouse only passes by, and stays open while it moves diagonally.
  const hover = (next: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !isDesktop()) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), next ? 80 : 250);
  };
  return {
    open,
    close,
    rootProps: {
      ref: root,
      onPointerEnter: hover(true),
      onPointerLeave: hover(false),
      onBlur: (e: React.FocusEvent) => { if (isDesktop() && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); },
    },
    // A mouse click on desktop must not close the menu that hovering just opened.
    onButtonClick: (e: React.MouseEvent) => {
      clearTimeout(timer.current);
      setOpen(e.detail > 0 && isDesktop() ? true : !open);
    },
  };
}

/** Places the desktop dropdown under the menu, at the right edge of the page. Inline, so it never depends on generated CSS classes. */
export const dropdownPlace = (open: boolean, width: number): React.CSSProperties => ({
  position: "absolute", top: "100%", right: "max(40px, calc((100% - 1440px) / 2 + 40px))", zIndex: 999,
  width, maxWidth: "calc(100% - 80px)", paddingTop: 12,
  opacity: open ? 1 : 0, visibility: open ? "inherit" : "hidden",
  transform: open ? "none" : "translateY(-10px) scale(.985)", transformOrigin: "60% 0",
  transition: `opacity .22s ease, transform .35s ${ease}, visibility 0s ${open ? "0s" : ".35s"}`,
});
export const dropdownCard: React.CSSProperties = {
  maxHeight: "calc(100vh - 150px)", overflowX: "hidden", overflowY: "auto", background: "#fff",
  border: "1px solid #e5e7eb", borderRadius: 24, boxShadow: "0 40px 80px -24px rgba(15, 23, 42, .45), 0 8px 24px -12px rgba(15, 23, 42, .2)",
};
/** A white arrow on the dropdown that points at the name of the open menu. Goes inside the button, which must be "relative". */
export function MenuPointer({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden
      className="max-lg:hidden motion-reduce:transition-none!"
      style={{
        position: "absolute", left: "50%", top: "calc(100% + 30px)", width: 24, height: 12, marginLeft: -12, zIndex: 1000, pointerEvents: "none",
        // The soft edge keeps the white arrow visible on light pages.
        filter: "drop-shadow(0 -1px 1px rgba(15, 23, 42, .28))",
        opacity: open ? 1 : 0, transform: open ? "none" : "translateY(6px)", transition: `transform .35s ${ease}, opacity .2s ease`,
      }}
    >
      <span style={{ display: "block", height: "100%", background: "#fff", clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
    </span>
  );
}

/** Dark blueprint paper, as in the closing section of the service pages. */
export const blueprint: React.CSSProperties = {
  backgroundColor: "#0f172a",
  backgroundImage:
    "radial-gradient(120% 90% at 0% 100%, rgba(210, 4, 45, .5), transparent 60%), linear-gradient(rgba(255, 255, 255, .055) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, .055) 1px, transparent 1px)",
  backgroundSize: "auto, 22px 22px, 22px 22px",
};

/** The mobile accordion. */
export const drawerStyle = (open: boolean): React.CSSProperties => ({
  gridTemplateRows: open ? "1fr" : "0fr", visibility: open ? "inherit" : "hidden",
  transition: `grid-template-rows .35s ${ease}, visibility 0s ${open ? "0s" : ".35s"}`,
});

/** Picture and line icon of each main service. A service that is not listed here gets the last entry. */
const looks: Record<string, { image: string; icon: string }> = {
  "CAD Drafting Services": { image: "/images/bim/draw-floor-plan.webp", icon: "M4 4h16v16H4zM4 11h7V4M11 15v5M15 11h5" },
  "Architectural BIM Services": { image: "/images/bim/arch-building.webp", icon: "M4 21V8l8-5 8 5v13M2 21h20M9 21v-5h6v5M8 11h2M14 11h2" },
  "Structural BIM Services": { image: "/images/bim/steel-frame.webp", icon: "M5 3v18M19 3v18M2 21h20M5 6h14M5 13h14M5 13l14-7M5 21l14-8" },
  "MEP BIM Services": { image: "/images/bim/mep-duct.webp", icon: "M3 7h9a4 4 0 0 1 4 4v10M3 13h7v8M3 5v10M8 21h10M16 7h5M16 4v6" },
  "3D Rendering Services": { image: "/images/bim/render-dusk.webp", icon: "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10" },
  "Scan to BIM Services": { image: "/images/bim/scan-split.webp", icon: "M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M3 12h18M8 8h8M8 16h8" },
};
const otherLook = { image: "/images/bim/arch-building.webp", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" };

/** On desktop a dropdown with the main services on the left and the services of the chosen one next to it, an accordion inside the drawer on mobile. On desktop a heading links to its main service page. */
export default function ServicesMenu({ menu, onNavigate }: { menu: SiteContent["menu"]; onNavigate: () => void }) {
  const pathname = usePathname();
  const { open, close, rootProps, onButtonClick } = useMegaMenu("services");
  const saved = (menu.columns ?? []).filter((c) => c.links?.length > 0);
  const columns = saved.length > 0 ? saved : starterColumns;
  // Starts on the group of the page the visitor is on.
  const [picked, setPicked] = useState<number | null>(null);
  const active = Math.min(picked ?? Math.max(0, columns.findIndex((c) => c.links.some((l) => l.href === pathname && l.href !== "/services"))), columns.length - 1);
  const pickTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const touch = useRef(false);
  useEffect(() => () => clearTimeout(pickTimer.current), []);
  // The pictures load when the menu opens for the first time, not with every page.
  const [seen, setSeen] = useState(false);
  useEffect(() => { if (open) setSeen(true); }, [open]);
  const promo = menu.promo?.href ? menu.promo : starterPromo;
  // The menu stays in the page while closed so that closing can animate too. Its links only prefetch once it opens.
  const prefetch = open ? undefined : false;
  const navigate = () => {
    close();
    setPicked(null);
    onNavigate();
  };

  return (
    <div
      {...rootProps}
      className="max-lg:border-b max-lg:border-[#eaeaea] lg:py-[27px]"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mega-menu"
        onClick={onButtonClick}
        className={`relative inline-flex items-center gap-1 transition-colors duration-300 hover:text-brand max-lg:w-full max-lg:justify-between max-lg:py-4 max-lg:text-[16.5px] max-lg:font-semibold ${open ? "text-brand" : ""}`}
      >
        {menu.servicesLabel}
        <span aria-hidden className={`ml-1 text-[11px] transition-transform duration-300 ${open ? "rotate-180" : ""}`}>▾</span>
        <MenuPointer open={open} />
      </button>

      <div id="mega-menu">
          <div
            className="grid motion-reduce:transition-none! lg:hidden"
            style={drawerStyle(open)}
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

          <div data-lenis-prevent className="motion-reduce:transition-none! max-lg:hidden" style={dropdownPlace(open, 1060)}>
            <div style={dropdownCard}>
              {/* Each group sits right behind its own button, so the Tab key reaches it. All groups share one grid cell, which keeps the height steady. */}
              <ul style={{ position: "relative", display: "grid", gridTemplateColumns: "290px minmax(0, 1fr)", gridTemplateRows: `12px repeat(${columns.length}, auto) minmax(12px, 1fr)` }}>
                <li aria-hidden style={{ ...blueprint, gridColumn: 1, gridRow: "1 / -1" }} />
                {columns.map((c, i) => {
                  const look = looks[c.title] ?? otherLook;
                  const main = c.links.find((l) => l.label === c.title);
                  const links = main && c.links.length > 1 ? c.links.filter((l) => l !== main) : c.links;
                  const href = (main ?? c.links[0]).href;
                  const on = i === active;
                  return (
                    <li key={c.title} style={{ display: "contents" }}>
                      <Link
                        href={href}
                        prefetch={prefetch}
                        style={{ gridColumn: 1, gridRow: i + 2, position: "relative" }}
                        className={`mx-3 my-0.5 flex items-center gap-3 rounded-xl px-2.5 py-2 text-[13.5px] leading-[1.3] font-semibold transition-colors duration-200 ${on ? "bg-white text-brand-dark" : "text-white/85 hover:text-white"}`}
                        onPointerDown={(e) => { touch.current = e.pointerType !== "mouse"; }}
                        onPointerEnter={(e) => {
                          if (e.pointerType !== "mouse") return;
                          clearTimeout(pickTimer.current);
                          pickTimer.current = setTimeout(() => setPicked(i), 90);
                        }}
                        onPointerLeave={() => clearTimeout(pickTimer.current)}
                        onFocus={() => { if (!touch.current) setPicked(i); }}
                        onClick={(e) => {
                          // On a touch screen the first tap shows the services, the second one opens the page.
                          if (touch.current && !on) {
                            e.preventDefault();
                            setPicked(i);
                          } else navigate();
                          touch.current = false;
                        }}
                      >
                        <span className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-200 ${on ? "bg-brand text-white" : "bg-white/10 text-white"}`}>
                          <svg aria-hidden width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={look.icon} /></svg>
                        </span>
                        <span className="flex-1">{c.title}</span>
                        <Icon name="chevron" size={11} strokeWidth={4} className={`shrink-0 transition-transform duration-200 ${on ? "translate-x-0.5 text-brand" : "opacity-50"}`} />
                      </Link>

                      <div
                        className="motion-reduce:transition-none!"
                        style={{
                          gridColumn: 2, gridRow: "1 / -1", display: "grid", gridTemplateColumns: "minmax(0, 1fr) 212px", gap: 20, padding: "18px 20px 18px 16px", alignItems: "start",
                          opacity: on ? 1 : 0, visibility: on ? "inherit" : "hidden", transform: on ? "none" : "translateY(-8px)",
                          transition: on ? `opacity .3s ease, transform .4s ${ease}` : "none",
                        }}
                      >
                        <ul style={{ display: "grid", gridTemplateColumns: links.length > 5 ? "repeat(2, minmax(0, 1fr))" : "minmax(0, 1fr)", gap: "3px 6px" }}>
                          {links.map((l) => {
                            const current = pathname === l.href && pathname !== "/services";
                            return (
                              <li key={l.label}>
                                <Link
                                  href={l.href}
                                  prefetch={prefetch}
                                  onClick={navigate}
                                  aria-current={current ? "page" : undefined}
                                  className={`group flex h-full min-h-[52px] items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] leading-[1.35] font-semibold transition-colors duration-200 hover:bg-brand/[.07] hover:text-brand ${current ? "bg-brand/[.07] text-brand" : "text-ink"}`}
                                >
                                  <span aria-hidden className={`h-5 w-[3px] shrink-0 rounded-full transition-all duration-300 group-hover:h-7 group-hover:bg-brand ${current ? "bg-brand" : "bg-brand/25"}`} />
                                  <span className="flex-1">{l.label}</span>
                                  <Icon name="chevron" size={11} strokeWidth={4} className="shrink-0 -translate-x-1 text-brand opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>

                        <Link href={href} prefetch={prefetch} onClick={navigate} className="group block overflow-hidden rounded-2xl border border-line transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_18px_34px_-20px_#90000a99]">
                          <span className="block overflow-hidden bg-slate-100" style={{ aspectRatio: "4 / 3" }}>
                            {seen && <Image src={look.image} alt="" width={424} height={318} sizes="212px" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />}
                          </span>
                          <span className="flex items-center justify-between gap-2 px-3.5 py-3 text-[13px] leading-[1.35] font-bold text-ink transition-colors group-hover:text-brand">
                            {c.title}
                            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:translate-x-0.5"><Icon name="chevron" size={11} strokeWidth={4} /></span>
                          </span>
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
      </div>
    </div>
  );
}