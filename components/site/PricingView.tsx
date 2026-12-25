import Link from "next/link";
import Image from "@/components/SiteImage";
import Faq from "@/components/service/exact/Faq";
import QuoteForm from "@/components/service/exact/QuoteForm";
import { BlueprintCta, ExactPage } from "@/components/service/exact/sections";
import type { pricing as pricingContent } from "@/lib/cms/default-content";
import { telHref } from "@/lib/ui";

const grid = "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)";
/** Clock, document, and people. Further plans start again with the first icon. */
const icons = [
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2",
  "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.3a6.5 6.5 0 0 1 3.5 5.7",
];
const columns = ["", "max-w-[560px]", "lg:grid-cols-2 max-w-[1000px]", "lg:grid-cols-3", "sm:grid-cols-2 xl:grid-cols-4"];

const Svg = ({ d, size = 26, width = 1.8 }: { d: string; size?: number; width?: number }) => (
  <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

type Props = { pricing: typeof pricingContent; faqs: { question: string; answer: string }[]; phone: string; email: string };

/** The pricing page, in the look of the service and contact pages. */
export default function PricingView({ pricing, faqs, phone, email }: Props) {
  const { plans, closing } = pricing;
  const contacts = [{ label: "Call us", value: phone, href: telHref(phone) }, { label: "Email us", value: email, href: `mailto:${email}` }].filter((c) => c.value);

  return (
    <ExactPage flat>
      <section className="bg-white pb-16 lg:pb-24">
        {/* Dark drawing board. The plans below overlap its lower edge. */}
        <div
          className="pt-12 pb-40 text-white lg:pt-16 lg:pb-52"
          style={{ backgroundColor: "#0f172a", backgroundImage: `radial-gradient(60% 90% at 0% 100%, rgba(210,4,45,.5), transparent 65%), radial-gradient(45% 80% at 100% 0%, rgba(210,4,45,.28), transparent 65%), ${grid}`, backgroundSize: "auto, auto, 48px 48px, 48px 48px" }}
        >
          <div className="wrap">
            <nav aria-label="Breadcrumb" className="text-[13px] text-white/75">
              <ol className="flex flex-wrap"><li className="after:mx-2 after:content-['/']"><Link href="/" className="hover:text-white hover:underline">Home</Link></li><li aria-current="page">Pricing</li></ol>
            </nav>
            <div className={pricing.image ? "mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16" : "mx-auto mt-8 flex max-w-[760px] flex-col items-center text-center"}>
              <div className={pricing.image ? "" : "contents"}>
                {pricing.label && <p className="text-[14px] font-bold tracking-[1.6px] uppercase">{pricing.label}</p>}
                <h1 className="mt-3 text-[34px]/[1.12] font-extrabold text-white! md:text-[44px]/[1.1] lg:text-[54px]/[1.08]">{pricing.title}</h1>
                <span aria-hidden className="mt-5 block h-[3px] w-14 rounded-full bg-brand" />
                <p className="mt-5 max-w-[560px] text-[17px]/[29px] whitespace-pre-line text-white/85 lg:text-[18px]/[30px]">{pricing.text}</p>
                {pricing.buttons.length > 0 && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {pricing.buttons.map((b, i) => (
                      <Link key={i} href={b.href || "#contact"} className={`inline-flex h-13 items-center gap-2.5 rounded-full px-7 text-[16px] font-bold text-white! transition-colors duration-300 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white ${i === 0 ? "bg-brand hover:bg-brand-dark" : "border border-white/40 hover:border-white hover:bg-white/10"}`}>
                        {b.label} {i === 0 && <Svg d="M5 12h14M13 6l6 6-6 6" size={18} width={2.4} />}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              {pricing.image && (
                <div className="relative">
                  {/* Red corner lines behind the picture */}
                  <span aria-hidden className="absolute -top-3 -right-3 h-2/3 w-2/3 rounded-tr-[32px] border-t-[3px] border-r-[3px] border-brand" />
                  <div className="relative aspect-16/10 overflow-hidden rounded-[24px] bg-white/10">
                    <Image src={pricing.image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 620px" className="object-cover" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div id="plans" className="relative scroll-mt-8" style={{ marginTop: "clamp(-150px, -11vw, -110px)" }}>
          {/* The margin is a style on its own block, because the "wrap" class resets margins. */}
          <div className="wrap">
          <ul className={`mx-auto grid gap-6 ${columns[Math.min(plans.length, 4)]}`}>
            {plans.map((p, i) => {
              const hot = p.recommended;
              return (
                <li key={i} className={`group relative flex flex-col overflow-hidden rounded-[24px] border p-7 transition-transform duration-500 hover:-translate-y-1.5 motion-reduce:transition-none lg:p-9 ${hot ? "border-brand bg-linear-to-br from-brand to-brand-dark text-white" : "border-slate-200 bg-white text-slate-900 hover:border-brand/50"}`}>
                  {hot && <span aria-hidden className="absolute inset-0" style={{ backgroundImage: grid, backgroundSize: "40px 40px" }} />}
                  <div className="relative flex grow flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <span className={`flex size-14 items-center justify-center rounded-2xl ${hot ? "bg-white text-brand" : "bg-brand/8 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white"}`}><Svg d={icons[i % icons.length]} /></span>
                      {hot && <span className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold text-brand-dark">Recommended</span>}
                    </div>
                    <h2 className={`mt-6 text-[26px]/[1.2] font-extrabold ${hot ? "text-white!" : "text-slate-900!"}`}>{p.name}</h2>
                    <p className={`mt-3 text-[16px]/[27px] lg:min-h-[108px] ${hot ? "text-white/90" : "text-slate-600"}`}>{p.text}</p>
                    <dl className={`mt-6 mb-8 border-t ${hot ? "border-white/25" : "border-slate-200"}`}>
                      {p.facts.map((f, n) => (
                        <div key={n} className={`flex gap-3.5 border-b py-3.5 ${hot ? "border-white/25" : "border-slate-200"}`}>
                          <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${hot ? "bg-white text-brand" : "bg-brand/10 text-brand"}`}><Svg d="M5 12.5l4.5 4.5L19 7.5" size={13} width={3.5} /></span>
                          <div className="min-w-0">
                            <dt className={`text-[14px]/[20px] ${hot ? "text-white/85" : "text-slate-600"}`}>{f.label}</dt>
                            <dd className="text-[16px]/[24px] font-bold">{f.value}</dd>
                          </div>
                        </div>
                      ))}
                    </dl>
                    <a href="#contact" className={`mt-auto flex h-13 items-center justify-center gap-2.5 rounded-full text-[16px] font-bold transition-colors duration-300 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand ${hot ? "bg-white text-brand-dark! hover:bg-slate-100" : "bg-[#0f172a] text-white! hover:bg-brand"}`}>
                      {p.button || "Contact us"} <Svg d="M5 12h14M13 6l6 6-6 6" size={18} width={2.4} />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 bg-slate-100 py-14 lg:py-[88px]">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
          <div>
            <h2 className="text-[30px]/[1.18] font-extrabold text-slate-900! lg:text-[40px]/[1.15]">{pricing.faqTitle}</h2>
            <span aria-hidden className="mt-4 block h-[3px] w-14 rounded-full bg-brand" />
            <p className="mt-5 mb-8 text-[16px]/[27px] text-slate-600">{pricing.faqText}</p>
            <Faq items={pricing.faqs.length ? pricing.faqs : faqs} variant="boxes" />
          </div>
          <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white [&_form]:min-h-0! [&_form]:rounded-none!">
            <div className="px-5 pt-8 md:px-10 lg:pt-10">
              <h2 className="text-[26px]/[1.2] font-extrabold text-slate-900! lg:text-[32px]/[1.2]">{pricing.formTitle}</h2>
              <p className="mt-3 text-[16px]/[27px] text-slate-600">{pricing.formText}</p>
              <dl className="mt-6 divide-y divide-slate-200 rounded-2xl bg-slate-100 px-5">
                {contacts.map((c) => (
                  <div key={c.label} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3.5">
                    <dt className="text-[14px] text-slate-600">{c.label}</dt>
                    <dd className="min-w-0 text-[16px] font-bold break-words"><a href={c.href} className="text-slate-900 transition-colors hover:text-brand hover:underline">{c.value}</a></dd>
                  </div>
                ))}
              </dl>
            </div>
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* Always shown. An empty title falls back to a short one. */}
      <BlueprintCta closing={{ ...closing, title: closing.title || "Let's discuss your project" }} buttons={closing.buttons.length ? closing.buttons : [{ label: "Contact us", href: "#contact" }]} />
    </ExactPage>
  );
}
