import { AdvantageCards, ApplicationCards, Deliverables, Detailing, ExactPage, HeroWide, IconCards, Intro, LogoWall, Numbers, PostCards, ProductionScope, Projects, Questions, Quote, Regions, ReviewCards, scopeItems, SoftwareTools, Steps } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 5, "Architectural BIM". */
export default function Design5({ service, c, home, site, trail, posts }: ServiceData) {
  // Parent service page: its "detail" content is only a bullet list (the production scope).
  // It shows the sections of the content document, in the same order.
  if (scopeItems(c.detail.html).length > 0) {
    return (
      <ExactPage>
        <HeroWide
          hero={c.hero}
          service={service.title}
          trail={trail}
          phone={site.phone}
          second={{ label: "Build Your Team", href: "#contact" }}
        />
        <Intro intro={c.intro} />
        <IconCards offerings={c.offerings} phone={site.phone} cta="Explore Service" />
        <ProductionScope detail={c.detail} />
        <Steps process={c.process} />
        <Deliverables detailing={c.detailing} />
        <AdvantageCards benefits={c.benefits} label="The Offshore Team Advantage" />
        <SoftwareTools clients={c.clients} />
        <ApplicationCards industries={c.industries} />
        <Questions faqs={c.faqs} />
        <Quote
          closing={c.closing}
          site={site}
          buttons={[
            { label: "Get a Quote", href: "#q-first" },
            { label: "Build Your Team", href: "#q-first" },
          ]}
        />
      </ExactPage>
    );
  }

  // All other Design 5 pages: same as before.
  return (
    <ExactPage>
      <HeroWide hero={c.hero} service={service.title} trail={trail} phone={site.phone} />
      <Numbers stats={home.stats} />
      <LogoWall clients={c.clients} tools={home.tools} />
      <Intro intro={c.intro} />
      <IconCards offerings={c.offerings} phone={site.phone} />
      <Steps process={c.process} />
      <Detailing detailing={c.detailing} />
      <Projects projects={c.projects} />
      <ReviewCards title={c.reviews.title} reviews={home.testimonials} />
      <Regions coverage={c.coverage} regions={home.regions} small />
      <Questions faqs={c.faqs} />
      <PostCards articles={c.articles} posts={posts} />
      <Quote closing={c.closing} site={site} />
    </ExactPage>
  );
}