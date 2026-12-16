import Link from "next/link";
import Image from "@/components/SiteImage";
import CookiePreferences from "@/components/CookiePreferences";
import { getHome, getSite } from "@/lib/cms";
import { telHref } from "@/lib/ui";

const heading =
  "relative mb-5 pb-2.5 text-lg after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-10 after:bg-brand";

export default async function Footer() {
  const [site, { services }] = await Promise.all([getSite(), getHome()]);
  return (
    <footer className="site-original border-t border-[#eaeaea] bg-[#f8f9fa] pt-[60px] text-muted">
      <div className="wrap grid gap-[30px] pb-[72px] min-[641px]:grid-cols-2 min-[993px]:grid-cols-[2fr_1.2fr_1fr] min-[993px]:gap-10">
        <div>
          <Link href="/" className="mb-5 inline-block">
            <Image src={site.logo} alt={`${site.name} logo`} width={834} height={310} sizes="162px" className="h-[60px] w-auto" />
          </Link>
          <p>
            {site.footerText}
          </p>
          <div className="mt-[25px] flex flex-wrap gap-[15px]">
            {site.badges.map((badge) => (
              <Image
                key={badge.image}
                src={badge.image}
                alt={badge.alt}
                width={250}
                height={250}
                sizes="55px"
                className="h-[55px] w-auto opacity-95 transition-all duration-300 hover:-translate-y-[3px] hover:opacity-100"
              />
            ))}
          </div>
        </div>
        <div>
          <h4 className={`${heading} text-ink`}>Core Services</h4>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s.title}>
                <Link href={s.href} className="transition-colors hover:text-brand">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className={`${heading} text-ink`}>Contact Us</h4>
          <p className="mb-2.5">
            Email: <a href={`mailto:${site.email}`} className="inline-block hover:text-brand">{site.email}</a>
          </p>
          <p>
            Phone: <a href={telHref(site.phone)} className="hover:text-brand">{site.phone}</a>
          </p>
        </div>
      </div>
      <div className="bg-[#e9ecef] py-5 text-sm/[22.4px]">
        <div className="wrap flex flex-wrap items-center justify-center gap-4 text-center">
          <span>{site.copyright}</span>
          <span aria-hidden>|</span>
          <Link href="/privacy-policy" className="text-brand transition-colors hover:text-brand-dark">Privacy Policy</Link>
          <span aria-hidden>|</span>
          <CookiePreferences />
        </div>
      </div>
    </footer>
  );
}
