"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import Image from "@/components/SiteImage";
import ServicesMenu from "@/components/site/ServicesMenu";
import { useSite } from "@/components/site/SiteProvider";
import { rememberVisit } from "@/lib/lead-source";
import { btnPrimary, telHref } from "@/lib/ui";
import EngagementMegaMenu from "./EngagementMegaMenu";
import { engagementHref } from "./EngagementMenu";

const contactLink = "flex items-center gap-1.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-80";
const metaLink = "text-[13px] font-semibold text-white transition-opacity hover:opacity-80";
const bar = "h-0.5 w-full rounded bg-ink transition-all duration-300";

/** Line icons that the shared icon list does not have. Found by the name or the web address of the link. */
const socialIcons: [RegExp, string][] = [
  [/facebook|fb\.com/i, "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"],
  [/youtube|youtu\.be/i, "M6 5h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4zM10 9l5 3-5 3z"],
];
const SocialIcon = ({ name, href }: { name: string; href: string }) => {
  const path = socialIcons.find(([words]) => words.test(`${name} ${href}`))?.[1];
  return path ? (
    <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
  ) : (
    <Icon name={name} size={14} />
  );
};

export default function Header() {
  const { site, menu } = useSite();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const header = useRef<HTMLElement>(null);

  // For Admin > SEO to leads: the first page and the website the visitor came from.
  useEffect(rememberVisit, []);

  // The header is not pinned: it leaves the screen together with the page and comes back when the visitor scrolls up.
  useEffect(() => {
    const el = header.current;
    if (!el) return;
    let last = window.scrollY;
    let shift = 0;
    let timer: ReturnType<typeof setTimeout>;
    const move = (to: number, smooth: boolean) => {
      shift = to;
      el.style.transition = smooth ? "transform .4s ease-out, border-radius .3s ease" : "border-radius .3s ease";
      el.style.transform = to ? `translateY(-${to}px)` : "";
      // Bars that stick below the header, such as the one in articles, follow it with these two values.
      const root = document.documentElement.style;
      root.setProperty("--header-bottom", `${el.offsetHeight + (parseFloat(getComputedStyle(el).top) || 0) - to}px`);
      root.setProperty("--header-speed", smooth ? ".4s" : "0s");
    };
    move(0, false);
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const top = parseFloat(getComputedStyle(el).top) || 0; // -40px on large screens, for the top bar
      const height = el.offsetHeight + top;
      const limit = Math.min(height, Math.max(0, y + top));
      const step = y - last;
      if (Math.abs(step) < 2) return;
      last = y;
      if (step < 0 || el.querySelector('[aria-expanded="true"]')) {
        if (shift) move(0, true);
      } else if (shift < limit) {
        move(Math.min(limit, shift + step), false);
      }
      // Never stop with half a header on the screen.
      clearTimeout(timer);
      if (shift > 0 && shift < height && limit === height) timer = setTimeout(() => move(shift > height / 2 ? height : 0, true), 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const contactHref = pathname === "/" || pathname === "/pricing" || pathname === "/contact-us" || pathname.startsWith("/engagement-models") || pathname.startsWith("/services") ? "#contact" : "/#contact";
  // The "Contact Us" and "About Us" links open their own pages. Other links such as "/#services" scroll smoothly when the visitor is already on the home page.
  const resolve = (href: string) => (href === "/#contact" ? "/contact-us" : href === "/#about" ? "/about-us" : pathname === "/" && href.startsWith("/#") ? href.slice(1) : href);
  const isCurrent = (href: string) => !href.includes("#") && pathname.startsWith(href);

  return (
    <header
      ref={header}
      className="site-original sticky top-0 z-[1000] -mb-[20px] rounded-b-[20px] border-b border-line bg-alabaster/95 shadow-[0_10px_30px_-12px_#0f172a33] lg:-mb-[28px] lg:rounded-b-[28px] lg:has-[[data-mega=open]]:rounded-b-none text-ink backdrop-blur-[10px] has-[:focus-visible]:transform-none! lg:-top-10"
    >
      <div className="h-10 bg-brand text-xs text-white max-lg:hidden">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-10">
          <div className="flex items-center gap-[25px]">
            <a href={telHref(site.phone)} className={contactLink}>
              <Image src="/images/flags/usa.svg" alt="" width={16} height={12} className="h-3 w-4 rounded-xs border border-black/10 object-cover" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className={contactLink}>
              <Icon name="mail" size={14} />
              {site.email}
            </a>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/news-updates" className={metaLink}>News &amp; Updates</Link>
            <Link href="/blogs" className={metaLink}>Blog</Link>
            <div className="flex items-center gap-3 border-l border-white/35 pl-[15px]">
              {site.socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="text-white transition-all hover:-translate-y-px hover:opacity-80">
                  <SocialIcon name={s.name} href={s.href} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 lg:px-10">
        <Link href="/" onClick={close} aria-label={`${site.name} home`} className="shrink-0">
          <Image src={site.logo} alt={`${site.name} logo`} width={834} height={310} sizes="130px" priority className="h-12 w-auto" />
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
          className="flex h-[18px] w-6 flex-col justify-between lg:hidden"
        >
          <span className={`${bar} ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`${bar} ${open ? "opacity-0" : ""}`} />
          <span className={`${bar} ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>

        <nav
          id="main-nav"
          aria-label="Main"
          data-lenis-prevent
          className={`flex max-lg:absolute max-lg:top-full max-lg:right-0 max-lg:h-[calc(100dvh-80px)] max-lg:w-full max-lg:max-w-[380px] max-lg:flex-col max-lg:overflow-y-auto max-lg:border-l max-lg:border-line max-lg:bg-alabaster max-lg:px-8 max-lg:pt-6 max-lg:pb-[60px] max-lg:shadow-[-8px_0_30px_#0f172a0f] max-lg:transition-[translate,visibility] max-lg:duration-400 max-lg:ease-out-expo lg:items-center lg:gap-[30px] lg:text-[15px] lg:font-semibold ${
            open ? "" : "max-lg:invisible max-lg:translate-x-full"
          }`}
        >
          <ServicesMenu menu={menu} onNavigate={close} />
          {menu.links.map((l) =>
            l.href === engagementHref ? (
              <EngagementMegaMenu key={l.label} label={l.label} onNavigate={close} />
            ) : (
              <Link
                key={l.label}
                href={resolve(l.href)}
                onClick={close}
                className={`text-[15px] font-semibold text-ink transition-colors duration-300 hover:text-brand max-lg:border-b max-lg:border-line max-lg:py-4 max-lg:text-[16.5px] ${isCurrent(resolve(l.href)) ? "text-brand!" : ""}`}
              >
                {l.label}
              </Link>
            ),
          )}
          <Link href={contactHref} onClick={close} className={`${btnPrimary} text-[15px] font-semibold max-lg:mt-6 max-lg:py-3.5`}>{site.quoteButton}</Link>
        </nav>
      </div>
    </header>
  );
}