import { BenefitCards, CenteredCards, DarkCta, ExactPage, HeroWide, IconCards, IndustryCards, Intro, JoinedQuestions, LogoWall, LongText, Numbers, Projects, Quote, Regions, ReviewCards, Steps } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 17, "Scan to BIM". */
export default function Design17({ service, c, home, site, trail }: ServiceData) {
  return (
    <ExactPage>
      <HeroWide hero={c.hero} service={service.title} trail={trail} phone={site.phone} />
      <Numbers stats={home.stats} />
      <LogoWall clients={c.clients} tools={home.tools} />
      <Intro intro={c.intro} />
      <IconCards offerings={c.offerings} helper={c.helper} phone={site.phone} darkHelper />
      <LongText detail={c.detail} />
      <CenteredCards improvements={c.improvements} />
      <Steps process={c.process} />
      <BenefitCards benefits={c.benefits} blog={c.articles.title} />
      <DarkCta cta={c.banner} phone={site.phone} layout="side" />
      <IndustryCards industries={c.industries} />
      <Projects projects={c.projects} />
      <ReviewCards title={c.reviews.title} reviews={home.testimonials} />
      <Regions coverage={c.coverage} regions={home.regions} />
      <JoinedQuestions faqs={c.faqs} />
      <Quote closing={c.closing} site={site} />
    </ExactPage>
  );
}
