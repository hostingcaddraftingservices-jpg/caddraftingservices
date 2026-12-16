import { Banner, ExactPage, HeroWide, Improvements, IndustryCards, Intro, Levels, LogoWall, NumberedReasons, Numbers, PictureCards, PostCards, Questions, Quote, Regions, TintedProjects } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 8, "Tekla BIM". */
export default function Design8({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <ExactPage>
      <HeroWide hero={c.hero} service={service.title} trail={trail} phone={site.phone} portfolio wide />
      <Numbers stats={home.stats} red />
      <LogoWall clients={c.clients} tools={home.tools} />
      <Intro intro={c.intro} wide />
      <Levels levels={c.levels} />
      <PictureCards offerings={c.offerings} helper={c.helper} phone={site.phone} />
      <IndustryCards industries={c.industries} />
      <Banner banner={c.banner} phone={site.phone} />
      <NumberedReasons benefits={c.benefits} />
      <Improvements improvements={c.improvements} />
      <Regions coverage={c.coverage} regions={home.regions} />
      <TintedProjects projects={c.projects} />
      <PostCards articles={c.articles} posts={posts} large />
      <Questions faqs={c.faqs} />
      <Quote closing={c.closing} site={site} />
    </ExactPage>
  );
}
