import { ExactPage, GradientCta, HeroLight, IndustrySplit, LightProcess, LogoWall, NumberedReasons, Numbers, OverlapPosts, PanelCards, Questions, Quote, Regions, ReviewWall, TintedProjects } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** This page has less space above and below its sections. */
const Tight = ({ children }: { children: React.ReactNode }) => <div className="lg:[&>section]:py-14!">{children}</div>;

/** Design 10, "Revit Drafting": light hero, picture cards, numbered reasons, light process. */
export default function Design10({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <ExactPage>
      <HeroLight hero={c.hero} service={service.title} trail={trail} phone={site.phone} />
      <div className="lg:[&>section]:pt-[31px]! lg:[&>section]:pb-[31px]!"><Numbers stats={home.stats} red /></div>
      <LogoWall clients={c.clients} tools={home.tools} />
      <PanelCards detail={c.detail} items={c.offerings.items} />
      <GradientCta helper={c.helper} phone={site.phone} tight />
      <Tight><NumberedReasons benefits={c.benefits} /></Tight>
      <Tight><ReviewWall title={c.reviews.title} reviews={home.testimonials} /></Tight>
      <LightProcess process={c.process} />
      <GradientCta helper={c.banner} phone={site.phone} tight />
      <Tight>
        <Regions coverage={c.coverage} regions={home.regions} small />
        <IndustrySplit industries={c.industries} />
        <TintedProjects projects={c.projects} phone={site.phone} />
      </Tight>
      <OverlapPosts articles={c.articles} posts={posts} />
      <Tight>
        <Quote closing={c.closing} site={site} />
        <Questions faqs={c.faqs} lines />
      </Tight>
      <GradientCta helper={c.start} phone={site.phone} email={site.email} tight />
    </ExactPage>
  );
}
