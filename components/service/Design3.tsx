import FaqAccordion from "@/components/FaqAccordion";
import { Banner, BarTitle, Coverage, CtaStrip, DarkBenefits, Detail, HeroButtons, HeroMedia, IconCards, Inputs, Paragraphs, Projects, Quote, RelatedPosts, Sectors, type ServiceData, SplitIntro, Stats, StepsWithImage, Trail } from "@/components/service/parts";
import { lead, pageTitle, sectionPad, sectionTitle } from "@/lib/ui";

/** Design 3, "Coordination": red hero with the before/after slider, "who we help" cards, steps in three columns. */
export default function Design3({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <>
          <section className="relative overflow-hidden bg-[#e5e7eb] py-14 lg:py-20">
        <div aria-hidden className="absolute inset-y-0 right-0 w-[34%] bg-brand max-lg:hidden" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <Trail trail={trail} current={service.title} />
            {c.hero.eyebrow && <p className="mb-5 inline-block rounded-md bg-brand px-3.5 py-1.5 text-sm font-bold text-white">{c.hero.eyebrow}</p>}
            <h1 className={`${pageTitle} text-[clamp(2.2rem,4.2vw,3.4rem)]!`}>{c.hero.title}</h1>
            <Paragraphs text={c.hero.text} className="mt-6 max-w-[56ch] text-slate-700" />
            <HeroButtons phone={site.phone} />
            <Inputs hero={c.hero} />
          </div>
          <HeroMedia hero={c.hero} />
        </div>
      </section>
      <Stats stats={home.stats} />
      <SplitIntro intro={c.intro} />
      {c.offerings.items.length > 0 && (
        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap">
            <h2 className={sectionTitle}>{c.offerings.title}</h2>
            <p className={`mt-5 max-w-[62ch] text-slate-600 ${lead}`}>{c.offerings.text}</p>
            <IconCards items={c.offerings.items} />
            {/* <div className="mt-5"><Banner banner={c.banner} phone={site.phone} /></div> */}
          </div>
        </section>
      )}
      <Detail detail={c.detail} />
      {c.audience.items.length > 0 && (
        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap">
            <BarTitle>{c.audience.title}</BarTitle>
            <p className={`mt-5 max-w-[62ch] text-slate-600 ${lead}`}>{c.audience.text}</p>
            <IconCards items={c.audience.items} />
          </div>
        </section>
      )}
      <StepsWithImage process={c.process} columns={3} />
      <DarkBenefits benefits={c.benefits} />
      <Sectors intro={c.sectors} sectors={home.sectors} />
      <Projects projects={c.projects} />
      <Coverage regions={home.regions} email={site.email} />
      {c.faqs.items.length > 0 && (
        <section className={`${sectionPad} bg-blush`}>
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <h2 className={sectionTitle}>{c.faqs.title}</h2>
            <FaqAccordion items={c.faqs.items} firstOpen />
          </div>
        </section>
      )}
      <RelatedPosts posts={posts} />
      <Quote closing={c.closing} site={site} />
      <CtaStrip phone={site.phone} />
    </>
  );
}
