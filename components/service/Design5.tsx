import { AdvantageCards, ApplicationCards, BlueprintCta, Deliverables, Detailing, ExactPage, HeroWide, IconCards, Intro, LogoWall, Numbers, PostCards, ProductionScope, Projects, Questions, QuestionsWithForm, Quote, Regions, ReviewCards, scopeItems, SoftwareTools, Steps } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Design 5, "Architectural BIM". */
export default function Design5({ service, c, home, site, trail, posts }: ServiceData) {
  // Parent service page: its "detail" content is only a bullet list (the production scope).
  // It shows the sections of the content document, in the same order.
  if (scopeItems(c.detail.html).length > 0) {
    // "Architectural BIM Services (New)" shows as "Architectural BIM Services" in the breadcrumb.
    const name = service.title.replace(/\s*\(new\)\s*$/i, "");
    // Cards without a page of their own open the contact form until their link is set in Supabase.
    const offerings = {
      ...c.offerings,
      items: c.offerings.items.map((item) => ({
        ...item,
        href: item.href || "#contact",
      })),
    };
    return (
      <ExactPage flat>
        <HeroWide
          hero={c.hero}
          service={name}
          trail={trail}
          phone={site.phone}
          second={{ label: "Build Your Team", href: "#contact" }}
        />
        <Intro intro={c.intro} />
        <IconCards offerings={offerings} phone={site.phone} cta="Explore Service" />
        <ProductionScope detail={c.detail} />
        <Steps process={c.process} />
        <Deliverables detailing={c.detailing} />
        <AdvantageCards benefits={c.benefits} label="The Offshore Team Advantage" />
        <SoftwareTools clients={c.clients} />
        <ApplicationCards industries={c.industries} />
        <QuestionsWithForm faqs={c.faqs} />
        <BlueprintCta
          closing={c.closing}
          buttons={[
            { label: "Get a Quote", href: "#contact" },
            { label: "Build Your Team", href: "#contact" },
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