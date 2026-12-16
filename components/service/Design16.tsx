import { AudienceSplit, CenteredCards, CenteredIndustries, DarkCta, ExactPage, HeroWide, IntroText, JoinedQuestions, LogoWall, Numbers, OfferCta, OverlapPosts, Quote, Regions, ServiceList, StepCards, TintedProjects } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 16, "CAD to BIM". */
export default function Design16({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <ExactPage>
      <HeroWide hero={c.hero} service={service.title} trail={trail} phone={site.phone} bar />
      <Numbers stats={home.stats} />
      <LogoWall clients={c.clients} tools={home.tools} />
      <IntroText intro={c.intro} />
      <CenteredIndustries industries={c.industries} />
      <ServiceList offerings={c.offerings} />
      <AudienceSplit audience={c.audience} advantages={c.advantages} />
      <CenteredCards improvements={c.improvements} boxed />
      <OfferCta banner={c.banner} helper={c.helper} phone={site.phone} />
      <Regions coverage={c.coverage} regions={home.regions} />
      <StepCards process={c.process} />
      <TintedProjects projects={c.projects} phone={site.phone} plain />
      <OverlapPosts articles={c.articles} posts={posts} plain />
      <Quote closing={c.closing} site={site} />
      <JoinedQuestions faqs={c.faqs} tinted />
      <DarkCta cta={c.start} phone={site.phone} layout="row" />
    </ExactPage>
  );
}
