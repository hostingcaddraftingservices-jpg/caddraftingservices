import { Audience, DarkCta, Detailing, ExactPage, HeroWide, IconCards, IndustryCards, Intro, LogoWall, Numbers, PostCards, Projects, Questions, Quote, Regions } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 18, "Revit Families". */
export default function Design18({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <ExactPage>
      <HeroWide hero={c.hero} service={service.title} trail={trail} phone={site.phone} />
      <Numbers stats={home.stats} />
      <LogoWall clients={c.clients} tools={home.tools} />
      <Intro intro={c.intro} />
      <IconCards offerings={c.offerings} helper={c.helper} phone={site.phone} />
      <Audience audience={c.audience} />
      <Detailing detailing={c.detailing} />
      <DarkCta cta={c.banner} phone={site.phone} layout="below" />
      <IndustryCards industries={c.industries} />
      <Regions coverage={c.coverage} regions={home.regions} />
      <Questions faqs={c.faqs} />
      <Projects projects={c.projects} />
      <PostCards articles={c.articles} posts={posts} />
      <Quote closing={c.closing} site={site} />
    </ExactPage>
  );
}
