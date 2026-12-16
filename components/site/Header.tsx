"use client";

import Image from "@/components/SiteImage";
import localFont from "next/font/local";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "@/components/Icon";
import { useSite } from "@/components/site/SiteProvider";
import { telHref } from "@/lib/ui";

/* The header has its own font. Remove barlow.className below to use the website font instead. */
const barlow = localFont({
  src: [
    { path: "../../app/fonts/barlow-500.woff2", weight: "500" },
    { path: "../../app/fonts/barlow-600.woff2", weight: "600" },
    { path: "../../app/fonts/barlow-700.woff2", weight: "700" },
    { path: "../../app/fonts/barlow-800.woff2", weight: "800" },
  ],
});

const navLink =
  "relative flex h-full items-center font-semibold whitespace-nowrap text-slate-900 transition-colors hover:text-brand after:absolute after:-inset-x-3 after:bottom-0 after:h-[3px] after:bg-brand after:transition-opacity";
const pill =
  "inline-flex items-center justify-center gap-2.5 rounded-full bg-brand font-bold whitespace-nowrap text-white transition-colors hover:bg-brand-dark";

export default function Header() {
  const { site, menu } = useSite();
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);
  const [mega, setMega] = useState(false);

  const closeAll = () => {
    setDrawer(false);
    setMega(false);
  };
  const contactHref = pathname === "/" || pathname === "/pricing" || pathname.startsWith("/services") ? "#contact" : "/#contact";
  // "/#about" scrolls smoothly when the visitor is already on the home page.
  const resolve = (href: string) => (href === "/#contact" ? contactHref : pathname === "/" && href.startsWith("/#") ? href.slice(1) : href);
  const isCurrent = (href: string) => !href.includes("#") && pathname.startsWith(href);
  const servicesActive = mega || pathname.startsWith("/services");

  return (
    // The 40px top bar scrolls away, the navbar itself stays pinned.
    <header className={`${barlow.className} sticky top-0 z-[1000] border-b-[3px] border-brand bg-white tracking-[0.02em] lg:-top-10`}>
      <div className="h-10 bg-night text-[14px] max-lg:hidden">
        <div className="flex h-full items-center justify-between px-6 text-[13.5px]">
          <p className="flex items-center gap-[18px] font-medium text-white/75">
            <Icon name="pinSolid" size={14} className="text-[#ff7a88]" />
            {site.tagline}
          </p>
          <div className="flex items-center gap-[22px] font-bold text-white">
            <a href={telHref(site.phone)} className="flex items-center gap-3.5 transition-colors hover:text-[#ff9aa5]">
              <Icon name="phoneSolid" size={13} className="text-[#ff7a88]" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3.5 transition-colors hover:text-[#ff9aa5]">
              <Icon name="mailSolid" size={14} className="text-[#ff7a88]" />
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="flex h-[72px] items-center px-5 lg:px-6">
        <Link href="/" onClick={closeAll} aria-label={`${site.name} home`} className="shrink-0">
          <Image src={site.logo} alt={`${site.name} logo`} width={834} height={310} sizes="150px" priority className="h-[52px] w-auto" />
        </Link>

        <nav aria-label="Main" className="ml-8 flex h-full items-center gap-4 text-[15px] max-lg:hidden min-[1200px]:ml-[58px] min-[1200px]:gap-6">
          <Link href="/" className={`${navLink} ${pathname === "/" ? "text-brand" : "after:opacity-0"}`}>Home</Link>
          <div
            className="h-full"
            onPointerEnter={(e) => e.pointerType === "mouse" && setMega(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setMega(false)}
            onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setMega(false)}
            onKeyDown={(e) => e.key === "Escape" && setMega(false)}
          >
            <button
              type="button"
              aria-expanded={mega}
              aria-controls="mega-menu"
              onClick={(e) => setMega(e.detail > 0 ? true : !mega)}
              className={`${navLink} gap-1.5 ${servicesActive ? "text-brand" : "after:opacity-0"}`}
            >
              {menu.servicesLabel}
              <Icon name="chevronDown" size={16} strokeWidth={3} />
            </button>

            {mega && (
              <div
                id="mega-menu"
                data-lenis-prevent
                className="absolute inset-x-0 top-full max-h-[calc(100dvh-112px)] animate-menu-in overflow-y-auto rounded-b-[20px] border-t-[3px] border-brand bg-cream shadow-[0_30px_50px_-10px_#38383840]"
              >
                <div className="grid grid-cols-[1fr_244px] gap-7 px-[30px] pt-7 pb-7">
                  <div className="grid grid-cols-4 gap-7">
                    {menu.columns.map((column) => (
                      <div key={column.title}>
                        <p className="border-b border-brand/15 pb-2.5 text-[13px] leading-[1.3] font-extrabold tracking-[0.12em] text-brand-dark uppercase">{column.title}</p>
                        <ul className="mt-2.5">
                          {column.links.map((l) => (
                            <li key={l.label}>
                              <Link
                                href={l.href}
                                onClick={closeAll}
                                className={`group flex items-center gap-[18px] py-1 pl-0.5 text-[15px] leading-[1.75] font-medium transition-colors hover:text-brand ${pathname === l.href ? "text-brand" : "text-slate-900"}`}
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
                  <div className="flex min-h-[348px] flex-col items-start justify-center rounded-2xl border-l-4 border-brand bg-night px-5 text-white">
                    <p className="text-[25px] leading-[1.1] font-bold">{menu.promo.title}</p>
                    <p className="mt-3 text-[14px] font-medium text-white/75">{menu.promo.text}</p>
                    <Link href={menu.promo.href} onClick={closeAll} className={`${pill} mt-3.5 px-5 py-2 text-[15px]`}>
                      {menu.promo.button} <Icon name="arrowRight" size={16} strokeWidth={3} />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
          {menu.links.map((l) => (
            <Link key={l.label} href={resolve(l.href)} className={`${navLink} ${isCurrent(l.href) ? "text-brand" : "after:opacity-0"}`}>{l.label}</Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-5 min-[1200px]:gap-11">
          <Link href="/search" aria-label="Search" className="text-slate-900 transition-colors hover:text-brand">
            <Icon name="search" size={21} strokeWidth={3.4} />
          </Link>
          <Link href={contactHref} className={`${pill} px-[22px] py-2 text-[16px] max-lg:hidden`}>
            {site.quoteButton} <Icon name="arrowRight" size={17} strokeWidth={3} />
          </Link>
          <button
            type="button"
            aria-label={drawer ? "Close menu" : "Open menu"}
            aria-expanded={drawer}
            aria-controls="mobile-nav"
            onClick={() => setDrawer(!drawer)}
            className="text-slate-900 lg:hidden"
          >
            <Icon name={drawer ? "close" : "menu"} size={28} />
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        data-lenis-prevent
        className={`absolute top-full right-0 h-[calc(100dvh-72px)] w-full max-w-[400px] overflow-y-auto border-l border-line bg-cream px-6 pt-4 pb-14 text-[17px] font-semibold text-slate-900 shadow-[-8px_0_30px_#0000000f] transition-[translate,visibility] duration-400 ease-out-expo lg:hidden ${
          drawer ? "" : "invisible translate-x-full"
        }`}
      >
        <Link href="/" onClick={closeAll} className="block border-b border-line py-4">Home</Link>
        <details className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 group-open:text-brand [&::-webkit-details-marker]:hidden">
            {menu.servicesLabel}
            <Icon name="chevronDown" size={18} className="transition-transform group-open:rotate-180" />
          </summary>
          <div className="space-y-6 pb-6">
            {menu.columns.map((column) => (
              <div key={column.title}>
                <p className="text-[13px] font-extrabold tracking-[0.12em] text-brand-dark uppercase">{column.title}</p>
                <ul className="mt-1 border-l-2 border-brand/20 pl-4 text-[15.5px] font-medium">
                  {column.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} onClick={closeAll} className="block py-2">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link href={menu.promo.href} onClick={closeAll} className="block font-bold text-brand underline underline-offset-4">{menu.promo.button}</Link>
          </div>
        </details>
        {menu.links.map((l) => (
          <Link key={l.label} href={resolve(l.href)} onClick={closeAll} className="block border-b border-line py-4">{l.label}</Link>
        ))}
        <Link href={contactHref} onClick={closeAll} className={`${pill} mt-6 w-full py-3`}>{site.quoteButton} <Icon name="arrowRight" size={17} strokeWidth={3} /></Link>
        <a href={telHref(site.phone)} className="mt-4 block text-center">{site.phone}</a>
      </nav>
    </header>
  );
}
