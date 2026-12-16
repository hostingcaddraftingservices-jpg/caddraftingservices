import { DarkProcess, DarkTabs, ExactPage, GradientCta, HeroPoints, IndustrySplit, LogoWall, Numbers, PhotoCta, ProjectsAndPosts, Questions, Quote, Reasons, Regions, ReviewWall, TextPanel } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 6, "3D Modeling". Design 9 is the same page with a second introduction column. */
export default function Design6({ service, c, home, site, trail, posts, columns = false }: ServiceData & { columns?: boolean }) {
  return (
    <ExactPage>
      <HeroPoints hero={c.hero} service={service.title} trail={trail} phone={site.phone} wide={!columns} />
      <Numbers stats={home.stats} red />
      <LogoWall clients={c.clients} tools={home.tools} />
      <TextPanel intro={c.intro} second={columns ? c.second : undefined} detail={c.detail} />
      <DarkTabs offerings={c.offerings} />
      <ReviewWall title={c.reviews.title} reviews={home.testimonials} />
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
