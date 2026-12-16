import Image from "@/components/SiteImage";
import ContactSection from "@/components/home/ContactSection";
import LatestPosts from "@/components/home/LatestPosts";
import ModelSpace from "@/components/home/ModelSpace";
import Quotes from "@/components/home/Quotes";
import ServicePanels from "@/components/home/ServicePanels";
import { getHome, getSite } from "@/lib/cms";
import { btnPrimary, btnQuiet, itemTitle, lead, pageTitle, sectionPad, sectionTitle, telHref } from "@/lib/ui";

/** Home 4: the dark drafting canvas of a CAD program, with a working crosshair. */
export default async function HomeDark() {
  const { aboutParagraphs, processSteps, sectors, standards, stats, tools } = await getHome();
  const { phone } = await getSite();
  return (
    <main className="bg-night text-white">
        <ModelSpace>
          <div className="wrap flex min-h-[min(82vh,780px)] flex-col justify-center py-24">
            <h1 className={`max-w-[13ch] ${pageTitle}`}>CAD and BIM drawn to the millimeter</h1>
            <p className={`mt-6 max-w-[44ch] text-slate-200 ${lead}`}>
              Drafting, modeling, and rendering for architects, engineers, contractors, and design firms worldwide.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#contact" className={btnPrimary}>Get a free quote</a>
              <a href={telHref(phone)} className={`${btnQuiet} border-white/40 bg-night hover:bg-white hover:text-slate-900`}>Call {phone}</a>
            </div>
          </div>
        </ModelSpace>

        <section id="services" className={sectionPad}>
          <div className="wrap">
            <h2 className={sectionTitle}>What we draw, model, and render</h2>
            <ServicePanels />
          </div>
        </section>

        <section id="about" className="bg-cream text-slate-900">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[380px]">
              <Image src="/images/services/3d-rendering.webp" alt="Photorealistic rendering of a corner building at dusk" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className={`max-w-[640px] px-5 lg:px-16 ${sectionPad}`}>
              <h2 className={sectionTitle}>Precision. Compliance. Global scale.</h2>
              <p className={`mt-6 text-slate-600 ${lead}`}>{aboutParagraphs[0]}</p>
              <dl className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
                {stats.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-6 py-3.5">
                    <dt className="text-slate-600">{s.label}</dt>
                    <dd className="text-[1.9rem] leading-none font-black tracking-[-0.03em] text-brand">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className={sectionPad}>
          <div className="wrap">
            <h2 className={sectionTitle}>Our proven process</h2>
            <ol className="mt-12 grid auto-rows-fr gap-px overflow-hidden rounded-xl bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
              {processSteps.map((s, i) => (
                <li key={s.title} className="bg-night p-8">
                  <span className="text-[2rem] leading-none font-black text-brand-bright">{i + 1}</span>
                  <h3 className={`mt-5 ${itemTitle}`}>{s.title}</h3>
                  <p className="mt-2 leading-[1.65] text-slate-300">{s.text}</p>
                </li>
              ))}
              <li className="flex flex-col justify-between gap-6 bg-brand p-8">
                <p className="text-[1.6rem] leading-[1.25] font-black tracking-[-0.02em]">Ready for step 1? Send us your drawings.</p>
                <a href="#contact" className="self-start rounded-lg bg-white px-6 py-3 font-semibold text-brand transition-colors hover:bg-night hover:text-white">Start a project</a>
              </li>
            </ol>
          </div>
        </section>

        <section className={`${sectionPad} bg-cream text-slate-900`}>
          <div className="wrap">
            <h2 className={sectionTitle}>Industries we serve</h2>
            <ul className="mt-12 grid auto-rows-fr gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {sectors.map((s) => (
                <li key={s.image} className="group">
                  <div className="relative aspect-4/3 overflow-hidden rounded-xl">
                    <Image src={s.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                  </div>
                  <h3 className={`mt-4 ${itemTitle}`}>{s.title}</h3>
                  <p className="mt-1.5 text-[.95rem] leading-[1.6] text-slate-600">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Quotes dark />

        <section className={`${sectionPad} bg-blush text-slate-900`}>
          <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className={sectionTitle}>The software you already use</h2>
              <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {tools.map((t) => (
                  <li key={t.name} className="flex h-24 items-center rounded-xl bg-white px-5">
                    <Image src={t.image} alt={t.name} width={600} height={149} sizes="160px" className="h-auto w-full" />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={sectionTitle}>The codes you build to</h2>
              <p className={`mt-8 text-slate-600 ${lead}`}>{standards.join(", ")}.</p>
            </div>
          </div>
        </section>

        <LatestPosts layout="grid" dark />
        <ContactSection tone="dark" />
    </main>
  );
}
