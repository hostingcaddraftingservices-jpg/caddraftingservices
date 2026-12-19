import Image from "@/components/SiteImage";
import FaqAccordion from "@/components/FaqAccordion";
import Icon from "@/components/Icon";
import OfferingTabs from "@/components/service/OfferingTabs";
import { Banner, CheckList, Coverage, HeroButtons, HeroMedia, Paragraphs, Projects, Quote, RelatedPosts, Rule, type ServiceData, Stats, Tools, Trail } from "@/components/service/parts";
import { btnPrimary, itemTitle, lead, pageTitle, sectionPad, sectionTitle, telHref } from "@/lib/ui";

/** Design 2, "Workspace": framed hero image, red numbers band, tabs, quote wall, dark process. */
export default function Design2({ service, c, home, site, trail, posts }: ServiceData) {
  const [quote, ...quotes] = home.testimonials;
  return (
    <>
          <section className="relative overflow-hidden bg-[#e5e7eb] py-16 lg:py-24">
        <div className="pointer-events-none absolute inset-0 grid-paper-[40px] [--grid-line:#0f14230d]" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <Trail trail={trail} current={service.title} />
            <h1 className={`${pageTitle} text-[clamp(2.2rem,4.3vw,3.5rem)]!`}>{c.hero.title}</h1>
            <Paragraphs text={c.hero.text} className="mt-6 max-w-[56ch] text-slate-700" />
            <CheckList items={c.hero.points} className="mt-7 space-y-3" />
            <HeroButtons phone={site.phone} />
          </div>
          <HeroMedia hero={c.hero} framed />
        </div>
      </section>
      <Stats stats={home.stats} red />
      <Tools tools={home.tools} />

      <section className="pb-20 lg:pb-28">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
          {c.intro.title && (
            <div className="border-t-[3px] border-brand pt-7">
              <h2 className={`${sectionTitle} text-[clamp(1.6rem,2.6vw,2.2rem)]!`}>{c.intro.title}</h2>
              <Paragraphs text={c.intro.text} className="mt-5 text-slate-600" />
            </div>
          )}
          {c.hero.inputs.length > 0 && (
            <div className="border-t-[3px] border-brand pt-7">
              <h2 className={`${sectionTitle} text-[clamp(1.6rem,2.6vw,2.2rem)]!`}>{c.hero.inputsLabel}</h2>
              <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {c.hero.inputs.map((i) => <li key={i} className="border-b border-line py-3.5 text-[1.05rem] font-semibold text-slate-700">{i}</li>)}
              </ul>
            </div>
          )}
        </div>
        {c.detail.title && (
          <div className="wrap mt-16">
            <div className="grid gap-8 rounded-3xl bg-blush p-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14 lg:p-14">
              <div><h2 className={sectionTitle}>{c.detail.title}</h2><Rule /></div>
              <div className="rich" dangerouslySetInnerHTML={{ __html: c.detail.html }} />
            </div>
          </div>
        )}
      </section>

      {c.offerings.items.length > 0 && (
        <section className={`${sectionPad} bg-night text-white`}>
          <div className="wrap">
            <h2 className={sectionTitle}>{c.offerings.title}</h2>
            <p className={`mt-5 max-w-[62ch] text-white/75 ${lead}`}>{c.offerings.text}</p>
            <OfferingTabs items={c.offerings.items} />
          </div>
        </section>
      )}

      {quote && (
        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-14">
            <div>
              <span aria-hidden className="block h-12 text-[7rem] leading-[.9] font-black text-brand">&ldquo;</span>
              <h2 className={`mt-4 ${sectionTitle}`}>What our clients say</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <figure className="rounded-2xl bg-brand p-8 text-white sm:col-span-2">
                <blockquote className="text-[1.3rem] leading-[1.5] font-semibold">&ldquo;{quote.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 font-extrabold">{quote.name}<span className="block text-sm font-medium text-white/85">{quote.role}</span></figcaption>
              </figure>
              {quotes.slice(0, 4).map((t) => (
                <figure key={t.name} className="flex flex-col rounded-2xl bg-white p-7">
                  <blockquote className="leading-[1.65] text-slate-600">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-auto pt-5 font-extrabold">{t.name}<span className="block text-sm font-semibold text-brand">{t.role}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {c.audience.items.length > 0 && (
        <section className={sectionPad}>
          <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <h2 className={sectionTitle}>{c.audience.title}</h2>
              <p className={`mt-5 text-slate-600 ${lead}`}>{c.audience.text}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {c.audience.items.map((a) => (
                <li key={a.title} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 font-bold">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-night text-white"><Icon name={a.icon} size={19} strokeWidth={2} /></span>
                  {a.title}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {/* <div className="wrap pb-20 lg:pb-28"><Banner banner={c.banner} phone={site.phone} gradient /></div> */}

      {c.benefits.items.length > 0 && (
        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            <div className="self-start rounded-3xl bg-night p-8 text-white lg:p-10">
              <h2 className="text-[1.7rem] leading-[1.15] font-black tracking-[-0.02em]">What you can expect</h2>
              <CheckList items={[...c.hero.points, ...home.trustItems]} className="mt-7 space-y-4 [&_svg]:text-[#ff8a93]" />
            </div>
            <div>
              <h2 className={sectionTitle}>{c.benefits.title}</h2>
              <ul className="mt-8 divide-y divide-brand/15">
                {c.benefits.items.map((b) => (
                  <li key={b.title} className="flex gap-5 py-6 first:pt-0">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-brand text-brand"><Icon name="tick" size={20} strokeWidth={3} /></span>
                    <div><h3 className={itemTitle}>{b.title}</h3><p className="mt-1.5 leading-[1.65] text-slate-600">{b.text}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {c.process.steps.length > 0 && (
        <section className={`${sectionPad} bg-night text-white`}>
          <div className="wrap text-center">
            <h2 className={sectionTitle}>{c.process.title}</h2>
            <Rule center />
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {c.process.steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-white/12 bg-white/5 p-6">
                  <span className="mx-auto flex size-14 items-center justify-center rounded-full border-2 border-[#ff8a93] text-xl font-black">{i + 1}</span>
                  <h3 className={`mt-5 ${itemTitle} text-[1.1rem]!`}>{s.title}</h3>
                  <p className="mt-2 text-[.95rem] leading-[1.6] text-white/75">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      <Coverage regions={home.regions} email={site.email} />
      <Projects projects={c.projects} />
      <div className="border-t border-line"><RelatedPosts posts={posts} /></div>
      <Quote closing={c.closing} site={site} />
      {c.faqs.items.length > 0 && (
        <section className={sectionPad}>
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <h2 className={sectionTitle}>{c.faqs.title}</h2>
            <FaqAccordion items={c.faqs.items} variant="lines" firstOpen />
          </div>
        </section>
      )}
      <section className="relative isolate overflow-hidden py-24 text-center">
        {c.benefits.image && <Image src={c.benefits.image} alt="" fill sizes="100vw" className="-z-10 object-cover" />}
        <div className="absolute inset-0 -z-10 bg-[#faf9f6e6]" />
        <div className="wrap">
          <h2 className={sectionTitle}>{c.banner.title}</h2>
          <p className={`mx-auto mt-5 max-w-[56ch] text-slate-700 ${lead}`}>{c.banner.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#contact" className={btnPrimary}>Talk to our experts</a>
            <a href={telHref(site.phone)} className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold hover:border-slate-900">Call {site.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
