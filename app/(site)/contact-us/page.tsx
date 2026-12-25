import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/service/exact/QuoteForm";
import { getContent, getSite } from "@/lib/cms";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/seo";
import { telHref } from "@/lib/ui";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/contact-us");

const icons = {
  mail: "M3.5 5.5h17v13h-17zM4 6.5l8 6.5 8-6.5",
  phone: "M5 4h4l1.5 4.5L8 10.5a12 12 0 0 0 5.5 5.5l2-2.5L20 15v4a1.5 1.5 0 0 1-1.6 1.5C10.5 20 4 13.5 3.5 5.6A1.5 1.5 0 0 1 5 4z",
};

/** Texts: Admin > Contact page. Email, phone, and social links: Admin > Company details. */
export default async function ContactPage() {
  const [contact, site] = await Promise.all([getContent("contact"), getSite()]);
  const ways = [
    { icon: icons.mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: icons.phone, label: "Phone", value: site.phone, href: telHref(site.phone) },
  ].filter((w) => w.value);

  return (
    <div className="site-original bg-slate-100 text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ label: "Home", href: "/" }, { label: "Contact Us", href: "/contact-us" }]))} />
      <section
        className="pt-20 pb-52 text-white lg:pt-28 lg:pb-60"
        style={{
          backgroundColor: "#0f172a",
          backgroundImage: "radial-gradient(90% 120% at 0% 100%, rgba(210, 4, 45, .5), transparent 60%), linear-gradient(rgba(255, 255, 255, .05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, .05) 1px, transparent 1px)",
          backgroundSize: "auto, 48px 48px, 48px 48px",
        }}
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-10">
          <nav aria-label="Breadcrumb" className="text-[13px] text-white/75">
            <ol className="flex flex-wrap"><li className="after:mx-2 after:content-['/']"><Link href="/" className="hover:text-white hover:underline">Home</Link></li><li aria-current="page">Contact Us</li></ol>
          </nav>
          {contact.label && <p className="mt-6 text-[14px] font-bold tracking-[1.6px] uppercase">{contact.label}</p>}
          <h1 className="mt-3 max-w-[760px] text-[32px] leading-[1.15] font-extrabold text-white! md:text-[44px] lg:text-[52px]">{contact.title}</h1>
          <div className="mt-5 max-w-[620px] space-y-3 text-[17px] leading-[1.7] text-white/85">
            {contact.text.split(/\n{2,}/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto -mt-36 w-full max-w-[1440px] scroll-mt-28 px-5 pb-20 lg:-mt-44 lg:px-10 lg:pb-28">
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <div className="overflow-hidden rounded-3xl border border-line bg-white [&_form]:min-h-0! [&_form]:rounded-none! [&_form]:shadow-none!">
            {(contact.formTitle || contact.formText) && (
              <div className="px-5 pt-8 md:px-10 lg:pt-10">
                {contact.formTitle && <h2 className="text-[26px] leading-[1.25] font-extrabold text-slate-900">{contact.formTitle}</h2>}
                {contact.formText && <p className="mt-1.5 text-[15px] text-slate-600">{contact.formText}</p>}
              </div>
            )}
            <QuoteForm />
          </div>

          <aside className="space-y-4">
            {ways.map((w) => (
              <a key={w.label} href={w.href} className="group flex items-center gap-4 rounded-3xl border border-line bg-white p-6 transition-colors duration-300 hover:border-brand">
                <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-brand text-white">
                  <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={w.icon} /></svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] text-slate-600">{w.label}</span>
                  <span className="block text-[17px] font-bold break-words text-slate-900 transition-colors duration-300 group-hover:text-brand">{w.value}</span>
                </span>
              </a>
            ))}
            {site.socials.length > 0 && (
              <div className="rounded-3xl border border-line bg-white p-6">
                <h2 className="text-[17px] font-bold text-slate-900">Follow us</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {site.socials.map((s) => (
                    <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-line px-4 py-2 text-[14px] font-semibold text-slate-800 transition-colors hover:border-brand hover:text-brand">{s.name}</a></li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
