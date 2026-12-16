import { Banner, Detailing, ExactPage, HeroWide, IconCards, IndustryCards, Intro, LogoWall, Numbers, ProjectsAndPosts, Questions, Quote, Regions } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 15, "4D Simulation". */
export default function Design15({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <ExactPage>
      <HeroWide hero={c.hero} service={service.title} trail={trail} phone={site.phone} portfolio />
      <Numbers stats={home.stats} />
      <LogoWall clients={c.clients} tools={home.tools} />
      <Intro intro={c.intro} />
      <IconCards offerings={c.offerings} helper={c.helper} phone={site.phone} />
      <Detailing detailing={c.detailing} />
      <Banner banner={c.banner} phone={site.phone} narrow />
      <IndustryCards industries={c.industries} />
      <Regions coverage={c.coverage} regions={home.regions} />
      <ProjectsAndPosts projects={c.projects} articles={c.articles} posts={posts} />
      <Quote closing={c.closing} site={site} />
      <Questions faqs={c.faqs} lines />
    </ExactPage>
  );
}
