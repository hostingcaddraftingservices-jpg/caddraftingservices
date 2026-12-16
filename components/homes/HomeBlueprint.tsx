import Image from "@/components/SiteImage";
import ContactSection from "@/components/home/ContactSection";
import IsoBuilding from "@/components/home/IsoBuilding";
import LatestPosts from "@/components/home/LatestPosts";
import ServiceRegister from "@/components/home/ServiceRegister";
import { getHome, getSite } from "@/lib/cms";
import { btnQuiet, itemTitle, lead, pageTitle, sectionPad, sectionTitle, telHref } from "@/lib/ui";

const titleBlock = [
  { label: "Services", value: "CAD, BIM, Scan to BIM, 3D rendering" },
  { label: "Software", value: "AutoCAD, Revit, Navisworks, 3ds Max" },
  { label: "Standards", value: "ISO 19650, AIA, RIBA, IBC" },
  { label: "First response", value: "Within 24 hours" },
];

/** Home 3: the page as a red blueprint sheet, with a building that draws itself and a title block. */
export default async function HomeBlueprint() {
  const { aboutParagraphs, countries, processSteps, sectors, standards, stats, testimonials } = await getHome();
  const { phone } = await getSite();
  return (
    <main className="bg-cream text-slate-900">
        <section className="relative overflow-hidden bg-brand text-white">
          <div className="absolute inset-0 grid-paper-[32px] [--grid-line:#ffffff14]" />
          <div className="wrap relative grid items-center gap-8 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pt-10">
            <div className="pb-4 lg:pb-12">
              <h1 className={pageTitle}>Drawings your site team can build from</h1>
              <p className={`mt-6 max-w-[48ch] text-white/90 ${lead}`}>
                CAD drafting, BIM models, and shop drawings for architects, engineers, and contractors, checked by senior
                engineers before delivery.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#contact" className="rounded-lg bg-white px-6 py-3 font-semibold text-brand transition-colors hover:bg-night hover:text-white">Get a free quote</a>
                <a href={telHref(phone)} className={`${btnQuiet} border-white/60 hover:bg-white hover:text-brand`}>Call {phone}</a>
              </div>
            </div>
            <IsoBuilding className="mx-auto h-auto w-full max-w-[560px] lg:max-h-[640px]" />
          </div>
          <dl className="relative border-t border-white/50">
            <div className="wrap grid sm:grid-cols-2 lg:grid-cols-4">
              {titleBlock.map((t) => (
                <div key={t.label} className="border-white/50 py-5 max-sm:border-b max-sm:last:border-0 sm:pr-6 lg:not-first:border-l lg:not-first:pl-6">
                  <dt className="text-sm text-white/85">{t.label}</dt>
                  <dd className="mt-1 leading-[1.4] font-bold">{t.value}</dd>
                </div>
              ))}
            </div>
          </dl>
        </section>

        <section id="services" className={sectionPad}>
          <div className="wrap">
            <h2 className={sectionTitle}>Services, sheet by sheet</h2>
            <ServiceRegister />
          </div>
        </section>

        <section id="about" className={`${sectionPad} bg-blush`}>
          <div className="wrap">
            <h2 className={`max-w-[16ch] ${sectionTitle}`}>Precision. Compliance. Global scale.</h2>
            <div className={`mt-8 grid gap-x-16 gap-y-5 text-slate-600 lg:grid-cols-2 ${lead}`}>
              <p>{aboutParagraphs[0]}</p>
              <p>{aboutParagraphs[2]}</p>
            </div>
            {/* Each figure sits on a dimension line, like a measurement on a drawing. */}
            <dl className="mt-16 grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="pr-4 leading-[1.4] text-slate-600">{s.label}</dt>
                  <dd>
                    <span className="text-[2.75rem] leading-none font-black tracking-[-0.04em]">{s.value}</span>
                    <span aria-hidden className="relative my-4 block h-3 border-l-2 border-brand">
                      <span className="absolute top-1/2 right-0 left-0 h-0.5 -translate-y-1/2 bg-brand" />
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={sectionPad}>
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div>
              <div className="lg:sticky lg:top-28">
                <h2 className={sectionTitle}>Our proven process</h2>
                <p className={`mt-5 text-slate-600 ${lead}`}>A structured workflow for precision, accountability, and on-time delivery.</p>
              </div>
            </div>
            <ol className="grid auto-rows-fr">
              {processSteps.map((s, i) => (
                <li key={s.title} className="relative grid grid-cols-[56px_1fr] gap-6 pb-10 last:pb-0">
                  {i < processSteps.length - 1 && <span aria-hidden className="absolute top-14 bottom-0 left-[27px] w-0.5 bg-slate-200" />}
                  <span className="flex size-14 items-center justify-center rounded-full border-2 border-brand text-xl font-black text-brand">{i + 1}</span>
                  <div className="pt-3">
                    <h3 className={itemTitle}>{s.title}</h3>
                    <p className="mt-2 max-w-[60ch] leading-[1.7] text-slate-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${sectionPad} bg-night text-white`}>
          <div className="wrap">
            <h2 className={sectionTitle}>Industries we serve</h2>
            <ul className="mt-12 grid auto-rows-fr gap-x-12 sm:grid-cols-2">
              {sectors.map((s) => (
                <li key={s.image} className="flex items-center gap-6 border-t border-white/20 py-5">
                  <Image src={s.image} alt="" width={612} height={408} sizes="130px" className="h-[88px] w-[130px] shrink-0 object-cover max-sm:h-20 max-sm:w-24" />
                  <div>
                    <h3 className={itemTitle}>{s.title}</h3>
                    <p className="mt-1 text-[.95rem] leading-[1.5] text-slate-300">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={sectionPad}>
          <div className="wrap grid gap-16 lg:grid-cols-2">
            <div>
              <h2 className={sectionTitle}>Standards we draw to</h2>
              <p className={`mt-6 text-slate-600 ${lead}`}>{standards.join(", ")}.</p>
            </div>
            <div>
              <h2 className={sectionTitle}>Countries we work in</h2>
              <ul className="mt-6 grid grid-cols-2 gap-y-3.5 sm:grid-cols-3">
                {countries.map((c) => (
                  <li key={c.name} className="flex items-center gap-3 font-semibold text-slate-700">
                    <Image src={c.flag} alt="" width={28} height={20} unoptimized className="h-5 w-7 object-cover outline outline-slate-200" />
                    {c.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap">
            <h2 className={sectionTitle}>What our clients say</h2>
            <ul className="mt-12 grid auto-rows-fr gap-x-16 gap-y-10 md:grid-cols-2">
              {testimonials.slice(0, 4).map((t) => (
                <li key={t.name} className="flex flex-col border-l-[3px] border-brand pl-7">
                  <blockquote className="text-[1.15rem] leading-[1.65] font-medium text-slate-800">&ldquo;{t.quote}&rdquo;</blockquote>
                  <p className="mt-auto pt-5">
                    <span className="font-extrabold">{t.name}</span>
                    <span className="block text-slate-500">{t.role}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <LatestPosts layout="grid" />
        <ContactSection tone="red" />
    </main>
  );
}
