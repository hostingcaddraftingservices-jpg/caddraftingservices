import Image from "@/components/SiteImage";
import FaqAccordion from "@/components/FaqAccordion";
import Icon from "@/components/Icon";
import { BarTitle, Coverage, HeroButtons, HeroMedia, Paragraphs, Projects, Quote, RelatedPosts, Rule, Sectors, type ServiceData, Stats, Trail } from "@/components/service/parts";
import { btnPrimary, itemTitle, lead, pageTitle, sectionPad, sectionTitle, telHref } from "@/lib/ui";

/** Design 4, "Conversion": compact hero, centered sections, accordion of services, workflow cards. */
export default function Design4({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <>
      <section className="border-b border-brand/15 bg-linear-to-r from-blush to-cream py-12 lg:py-16">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <Trail trail={trail} current={service.title} />
            <h1 className={`${pageTitle} text-[clamp(2.1rem,3.9vw,3.2rem)]!`}>{c.hero.title}</h1>
            <Rule />
            <Paragraphs text={c.hero.text} className="mt-6 max-w-[60ch] text-slate-700" />
            <HeroButtons phone={site.phone} />
          </div>
          <HeroMedia hero={c.hero} />
        </div>
      </section>
      <Stats stats={home.stats} />

      {c.intro.title && (
        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            {c.intro.image && (
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-white">
                <Image src={c.intro.image} alt="" fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover" />
              </div>
            )}
            <div className="border-l-4 border-brand pl-7">
              <h2 className={sectionTitle}>{c.intro.title}</h2>
              <Paragraphs text={c.intro.text} className="mt-5 text-slate-600" />
            </div>
          </div>
        </section>
      )}
      <Sectors intro={c.sectors} sectors={home.sectors} center />

      {c.offerings.items.length > 0 && (
        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <BarTitle>{c.offerings.title}</BarTitle>
              <p className={`mt-6 text-slate-600 ${lead}`}>{c.offerings.text}</p>
            </div>
            <FaqAccordion items={c.offerings.items.map((o) => ({ question: o.title, answer: o.text, href: o.href }))} firstOpen />
          </div>
        </section>
      )}

      {c.audience.items.length > 0 && (
        <section className={sectionPad}>
          <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
            <div>
              <BarTitle>{c.audience.title}</BarTitle>
              <p className={`mt-6 text-slate-600 ${lead}`}>{c.audience.text}</p>
              {c.hero.inputs.length > 0 && (
                <p className="mt-6 rounded-r-xl border-l-4 border-brand bg-blush p-5 leading-[1.6] font-semibold">{c.hero.inputsLabel}: {c.hero.inputs.join(", ")}.</p>
              )}
            </div>
            <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2">
              {c.audience.items.map((a, i) => (
                <li key={a.title} className={`flex gap-4 rounded-2xl p-5 ${i % 4 === 0 || i % 4 === 3 ? "bg-blush" : "border border-line bg-white"}`}>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand text-white"><Icon name={a.icon} size={18} strokeWidth={2.2} /></span>
                  <div><h3 className="font-extrabold">{a.title}</h3><p className="mt-1 text-[.95rem] leading-[1.55] text-slate-600">{a.text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {c.benefits.items.length > 0 && (
        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap text-center">
            <h2 className={sectionTitle}>{c.benefits.title}</h2>
            <Rule center />
            <p className={`mx-auto mt-6 max-w-[60ch] text-slate-600 ${lead}`}>{c.benefits.text}</p>
            <ul className="mt-12 flex flex-wrap justify-center gap-5 text-left">
              {c.benefits.items.map((b) => (
                <li key={b.title} className="w-full rounded-2xl border border-line bg-white p-7 sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-blush text-brand"><Icon name="tick" size={20} strokeWidth={3} /></span>
                  <h3 className={`mt-5 ${itemTitle}`}>{b.title}</h3>
                  <p className="mt-2 leading-[1.65] text-slate-600">{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={sectionPad}>
        <div className="wrap">
          <div className="grid items-center gap-10 rounded-3xl border-b-4 border-brand bg-night p-8 text-white lg:grid-cols-[1.4fr_1fr] lg:p-14">
            <div>
              <h2 className={sectionTitle}>{c.banner.title}</h2>
              <Rule />
              <p className={`mt-6 text-white/80 ${lead}`}>{c.banner.text}</p>
            </div>
            <div className="rounded-2xl bg-cream p-7 text-slate-900">
              <p className="leading-[1.6] font-semibold">Send one drawing or a full set. We will tell you what is possible.</p>
              <a href="#contact" className={`${btnPrimary} mt-5 block w-full`}>Contact us</a>
              <a href={telHref(site.phone)} className="mt-3 block rounded-lg border border-slate-900 px-6 py-3 text-center font-semibold hover:bg-night hover:text-white">Call {site.phone}</a>
            </div>
          </div>
        </div>
      </section>

      {c.process.steps.length > 0 && (
        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap text-center">
            <h2 className={sectionTitle}>{c.process.title}</h2>
            <Rule center />
            <ol className="mt-12 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-5">
              {c.process.steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl border-t-4 border-brand bg-white p-6">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-night font-black text-white">{i + 1}</span>
                  <h3 className={`mt-5 ${itemTitle} text-[1.1rem]!`}>{s.title}</h3>
                  <p className="mt-2 text-[.95rem] leading-[1.6] text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      {c.detail.title && (
        <section className={sectionPad}>
          <div className="wrap max-w-[860px]">
            <h2 className={sectionTitle}>{c.detail.title}</h2>
            <div className="rich mt-6" dangerouslySetInnerHTML={{ __html: c.detail.html }} />
          </div>
        </section>
      )}
      <Projects projects={c.projects} />
      <div className="border-t border-line"><Coverage regions={home.regions} email={site.email} /></div>
      <div className="border-t border-line"><RelatedPosts posts={posts} /></div>
      <Quote closing={c.closing} site={site} />
      {c.faqs.items.length > 0 && (
        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-14">
            <div><BarTitle>{c.faqs.title}</BarTitle></div>
            <FaqAccordion items={c.faqs.items} variant="table" firstOpen />
          </div>
        </section>
      )}
    </>
  );
}
