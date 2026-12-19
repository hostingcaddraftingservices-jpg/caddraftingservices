import { Banner, Detailing, ExactPage, HeroWide, IconCards, IndustryCards, Intro, LogoWall, LongText, Numbers, Pair, PictureText, PostCards, Projects, Questions, Quote, Regions, ReviewCards, Steps } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 5, "Architectural BIM". */
export default function Design5({ service, c, home, site, trail, posts }: ServiceData) {
  return (
    <ExactPage>
      <HeroWide hero={c.hero} service={service.title} trail={trail} phone={site.phone} />
      <Numbers stats={home.stats} />
      <LogoWall clients={c.clients} tools={home.tools} />
      <Intro intro={c.intro} />
      <IconCards offerings={c.offerings} phone={site.phone} />
      {/* <Banner banner={c.banner} phone={site.phone} /> */}
      {/* <LongText detail={c.detail} /> */}
      {/* <PictureText second={c.second} /> */}
      <Steps process={c.process} />
      <Detailing detailing={c.detailing} />
      {/* <Banner banner={c.banner} phone={site.phone} /> */}
      {/* <Pair pair={c.pair} /> */}
      {/* <IndustryCards industries={c.industries} /> */}
      <Projects projects={c.projects} />
      <ReviewCards title={c.reviews.title} reviews={home.testimonials} />
      <Regions coverage={c.coverage} regions={home.regions} small />
      <Questions faqs={c.faqs} />
      <PostCards articles={c.articles} posts={posts} />
      <Quote closing={c.closing} site={site} />
    </ExactPage>
  );
}
