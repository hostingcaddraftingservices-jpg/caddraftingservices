import { DarkCards, ExactPage, HeroWide, IconCards, IndustryCards, Intro, LogoWall, NumberedReasons, Numbers, Pair, Projects, Questions, Quote, Regions, ReviewCards } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 14, "BIM Consulting". */
export default function Design14({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <ExactPage>
      <HeroWide hero={c.hero} service={service.title} trail={trail} phone={site.phone} />
      <Numbers stats={home.stats} />
      <LogoWall clients={c.clients} tools={home.tools} />
      <Intro intro={c.intro} />
      <IconCards offerings={c.offerings} helper={c.helper} phone={site.phone} />
      <NumberedReasons benefits={c.benefits} button={false} />
      <DarkCards improvements={c.improvements} />
      <Pair pair={c.pair} />
      <IndustryCards industries={c.industries} />
      <Projects projects={c.projects} />
      <ReviewCards title={c.reviews.title} reviews={home.testimonials} />
      <Regions coverage={c.coverage} regions={home.regions} />
      <Questions faqs={c.faqs} />
      <Quote closing={c.closing} site={site} />
    </ExactPage>
  );
}
