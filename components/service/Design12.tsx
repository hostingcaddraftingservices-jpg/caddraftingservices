import { Audience, Banner, Detailing, ExactPage, HeroWide, IconCards, IndustryCards, Intro, LogoWall, LongText, Numbers, PostCards, Projects, Questions, Quote, Regions, Steps } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 12, "BIM Coordination". */
export default function Design12({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <ExactPage>
      <HeroWide hero={c.hero} service={service.title} trail={trail} phone={site.phone} />
      <Numbers stats={home.stats} />
      <LogoWall clients={c.clients} tools={home.tools} />
      <Intro intro={c.intro} />
      <IconCards offerings={c.offerings} helper={c.helper} phone={site.phone} />
      <LongText detail={c.detail} />
      <Audience audience={c.audience} />
      <Steps process={c.process} />
      <Detailing detailing={c.detailing} />
      <Banner banner={c.banner} phone={site.phone} />
      <IndustryCards industries={c.industries} />
      <Projects projects={c.projects} />
      <Regions coverage={c.coverage} regions={home.regions} />
      <Questions faqs={c.faqs} />
      <PostCards articles={c.articles} posts={posts} />
      <Quote closing={c.closing} site={site} />
    </ExactPage>
  );
}
