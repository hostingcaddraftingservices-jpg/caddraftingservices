import { DarkProcess, DarkTabs, ExactPage, GradientCta, HeroPoints, IndustrySplit, LogoWall, Numbers, PhotoCta, ProjectsAndPosts, Questions, Quote, Reasons, Regions, TextPanel } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 19, "3D Rendering". */
export default function Design19({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <ExactPage>
      <HeroPoints hero={c.hero} service={service.title} trail={trail} phone={site.phone} />
      <Numbers stats={home.stats} red />
      <LogoWall clients={c.clients} tools={home.tools} />
      <TextPanel intro={c.intro} second={c.second} detail={c.detail} cards={c.audience.items} />
      <DarkTabs offerings={c.offerings} />
      <IndustrySplit industries={c.industries} />
      <GradientCta helper={c.helper} phone={site.phone} />
      <Reasons advantages={c.advantages} benefits={c.benefits} />
      <DarkProcess process={c.process} />
      <Regions coverage={c.coverage} regions={home.regions} />
      <ProjectsAndPosts projects={c.projects} articles={c.articles} posts={posts} />
      <Quote closing={c.closing} site={site} />
      <Questions faqs={c.faqs} lines />
      <PhotoCta start={c.start} site={site} />
    </ExactPage>
  );
}
