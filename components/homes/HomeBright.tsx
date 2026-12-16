import Link from "next/link";
import Image from "@/components/SiteImage";
import ContactSection from "@/components/home/ContactSection";
import LatestPosts from "@/components/home/LatestPosts";
import Quotes from "@/components/home/Quotes";
import StageViewer from "@/components/home/StageViewer";
import { getHome, getSite } from "@/lib/cms";
import { btnPrimary, btnQuiet, itemTitle, lead, pageTitle, sectionPad, sectionTitle, telHref } from "@/lib/ui";

/** Home 2: bright and simple. The hero shows one project going from scan to render. */
export default async function HomeBright() {
  const { aboutParagraphs, processSteps, sectors, services, standards, stats, tools } = await getHome();
  const { phone } = await getSite();
  return (
    <main className="bg-cream text-slate-900">
        <section className="bg-blush py-14 lg:py-20">
          <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <h1 className={pageTitle}>From site scan to finished render</h1>
              <p className={`mt-6 max-w-[50ch] text-slate-600 ${lead}`}>
                Exact CAD drawings and BIM models for buildings, MEP, landscapes, and interiors, created by experienced staff
                so contractors can work effectively.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#contact" className={btnPrimary}>Get a free quote</a>
                <a href={telHref(phone)} className={`${btnQuiet} border-slate-300 hover:border-slate-900`}>Call {phone}</a>
              </div>
            </div>
            <StageViewer />
          </div>
        </section>

        <section aria-label="Software we use" className="border-b border-slate-200">
          <ul className="wrap grid grid-cols-2 items-center gap-x-8 gap-y-6 py-10 sm:grid-cols-3 lg:grid-cols-6">
            {tools.map((t) => (
              <li key={t.name}>
                <Image src={t.image} alt={t.name} width={600} height={149} sizes="170px" className="h-11 w-full object-contain object-left" />
              </li>
            ))}
          </ul>
        </section>

        <section id="services" className={sectionPad}>
          <div className="wrap">
            <h2 className={`max-w-[18ch] ${sectionTitle}`}>CAD and BIM services for every project stage</h2>
            <ul className="mt-12 grid auto-rows-fr gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <li key={s.title}>
                  <Link href={s.href} className="group flex h-full flex-col">
                    <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-slate-100">
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
                        className="object-cover mix-blend-multiply transition-transform duration-700 ease-out-expo group-hover:scale-105"
                      />
                    </div>
                    <h3 className={`mt-6 transition-colors group-hover:text-brand ${itemTitle}`}>{s.title}</h3>
                    <p className="mt-2 leading-[1.6] text-slate-600">{s.description}</p>
                    <p className="mt-auto pt-4 text-sm leading-[1.6] font-semibold text-slate-900">{s.includes.join(", ")}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className={`${sectionPad} bg-brand text-white`}>
          <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
            <h2 className={sectionTitle}>Precision. Compliance. Global scale.</h2>
            <div className={`space-y-5 text-white/90 ${lead}`}>
              <p>{aboutParagraphs[0]}</p>
              <p>{aboutParagraphs[2]}</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/40 pt-10 sm:grid-cols-3 lg:col-span-2 lg:grid-cols-5">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 leading-[1.4] text-white/90">{s.label}</dt>
                  <dd className="text-[2.75rem] leading-none font-black tracking-[-0.04em]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={sectionPad}>
          <div className="wrap">
            <h2 className={sectionTitle}>Our proven process</h2>
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {processSteps.map((s, i) => (
                <li key={s.title} className="border-t-4 border-slate-900 pt-5">
                  <span className="text-[2rem] leading-none font-black text-brand">{i + 1}</span>
                  <h3 className={`mt-4 ${itemTitle} text-[1.1rem]!`}>{s.title}</h3>
                  <p className="mt-2 text-[.95rem] leading-[1.6] text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap">
            <h2 className={sectionTitle}>Industries we serve</h2>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {sectors.map((s) => (
                <li key={s.image} className="group relative isolate flex h-[300px] flex-col justify-end overflow-hidden rounded-2xl p-6 text-white">
                  <Image src={s.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px" className="-z-10 object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                  <div className="absolute inset-0 -z-10 bg-linear-to-t from-night/95 via-night/65 via-50% to-transparent" />
                  <h3 className={itemTitle}>{s.title}</h3>
                  <p className="mt-1.5 min-h-[4.5em] text-[.92rem] leading-[1.5] text-slate-200">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={sectionPad}>
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div>
              <h2 className={sectionTitle}>Built to your standards</h2>
              <p className={`mt-5 text-slate-600 ${lead}`}>Every project is checked against the codes and standards it has to meet.</p>
            </div>
            <ul className="gap-x-10 text-slate-700 sm:columns-2">
              {standards.map((s) => (
                <li key={s} className="break-inside-avoid border-b border-slate-200 py-3 leading-[1.5]">{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <Quotes />
        <LatestPosts layout="feature" />
        <ContactSection tone="light" />
    </main>
  );
}
