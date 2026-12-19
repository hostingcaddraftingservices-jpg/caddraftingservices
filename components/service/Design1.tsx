import FaqAccordion from "@/components/FaqAccordion";
import { Banner, Coverage, CtaStrip, DarkBenefits, Detail, HeroButtons, HeroMedia, IconCards, Inputs, Paragraphs, Projects, Quote, RelatedPosts, Sectors, type ServiceData, SplitIntro, Stats, StepsWithImage, Tools, Trail } from "@/components/service/parts";
import { lead, pageTitle, sectionPad, sectionTitle } from "@/lib/ui";

/** Design 1, "Studio": image hero, service cards, dark benefits, step-by-step process.
 *  .stack-sections (globals.css) gives every section a rounded bottom curve and
 *  alternates Warm Alabaster / Limestone Cream. Sections that must keep their own
 *  colour (dark or red) are wrapped in data-keep-bg="ink" | "night" | "brand". */
export default function Design1({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <div className="stack-sections">
      <section className="py-14 lg:py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <Trail trail={trail} current={service.title} />
            {c.hero.eyebrow && <p className="mb-3 font-extrabold text-brand">{c.hero.eyebrow}</p>}
            <h1 className={`${pageTitle} text-[clamp(2.2rem,4.3vw,3.5rem)]!`}>{c.hero.title}</h1>
            <Paragraphs text={c.hero.text} className="mt-6 max-w-[58ch] text-slate-700" />
            <HeroButtons phone={site.phone} />
            <Inputs hero={c.hero} />
          </div>
          <HeroMedia hero={c.hero} />
        </div>
      </section>
      <Stats stats={home.stats} />
      <Tools tools={home.tools} />
      <SplitIntro intro={c.intro} />
      {c.offerings.items.length > 0 && (
        <section className={sectionPad}>
          <div className="wrap">
            <h2 className={sectionTitle}>{c.offerings.title}</h2>
            <p className={`mt-5 max-w-[62ch] text-slate-600 ${lead}`}>{c.offerings.text}</p>
            <IconCards items={c.offerings.items} />
          </div>
        </section>
      )}
      {/* Full-width section so the banner gets its own curve */}
      {/* <section className="py-20 lg:py-28">
        <div className="wrap"><Banner banner={c.banner} phone={site.phone} /></div>
      </section> */}
      <Detail detail={c.detail} />
      <div data-keep-bg="ink"><DarkBenefits benefits={c.benefits} /></div>
      <StepsWithImage process={c.process} columns={5} />
      <Sectors intro={c.sectors} sectors={home.sectors} />
      <Projects projects={c.projects} />
      {home.testimonials.length > 0 && (
        <section className={sectionPad}>
          <div className="wrap">
            <h2 className={sectionTitle}>What our clients say</h2>
            <ul className="mt-10 grid gap-5 lg:grid-cols-3">
              {home.testimonials.slice(0, 3).map((t) => (
                <li key={t.name} className="flex flex-col rounded-2xl border border-line bg-white p-8">
                  <blockquote className="text-[1.08rem] leading-[1.7] text-slate-700">&ldquo;{t.quote}&rdquo;</blockquote>
                  <p className="mt-auto pt-6 font-extrabold">{t.name}<span className="block text-sm font-semibold text-brand">{t.role}</span></p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <Coverage regions={home.regions} email={site.email} />
      {c.faqs.items.length > 0 && (
        <section className={sectionPad}>
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <h2 className={sectionTitle}>{c.faqs.title}</h2>
            <FaqAccordion items={c.faqs.items} firstOpen />
          </div>
        </section>
      )}
      <RelatedPosts posts={posts} />
      <Quote closing={c.closing} site={site} />
      <div data-keep-bg="brand"><CtaStrip phone={site.phone} /></div>
    </div>
  );
}