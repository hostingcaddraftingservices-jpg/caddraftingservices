import { AdvantageCards, ApplicationCards, BlueprintCta, Deliverables, Detailing, ExactPage, HeroWide, IconCards, Intro, LogoWall, Numbers, PostCards, ProductionScope, Projects, Questions, QuestionsWithForm, Quote, Regions, ReviewCards, SoftwareTools, Steps } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";
import { fillDocument, isDocument, pageName, parentOf, withSaved } from "@/lib/cms/service-page";

/** Design 5, "Architectural BIM". */
export default function Design5({ service, c, home, site, trail, posts }: ServiceData) {
  // Service page that follows a content document. Everything on it is edited in Admin > Services.
  const content = withSaved(c, (service as unknown as { content?: unknown }).content);
  if (isDocument(content)) {
    const d = fillDocument(content, service.title);
    const name = pageName(service.title);
    // Adds the parent page to the breadcrumb if it is missing there.
    const parent = parentOf(service.title);
    const crumbs =
      parent && !trail.some((t) => t.label === parent.label)
        ? [...trail, parent]
        : trail;
    const { formTitle, formText } = d.faqs;
    return (
      <ExactPage flat>
        {!d.hero.hide && <HeroWide hero={d.hero} service={name} trail={crumbs} phone={site.phone} buttons={d.hero.buttons} />}
        {!d.intro.hide && <Intro intro={d.intro} label={d.intro.label} buttons={d.intro.buttons} />}
        {!d.offerings.hide && <IconCards offerings={d.offerings} phone={site.phone} cta={d.offerings.cardLink} photos />}
        {!d.detail.hide && <ProductionScope detail={d.detail} text={d.detail.text} tiles={d.detail.tiles} />}
        {!d.process.hide && <Steps process={d.process} />}
        {!d.detailing.hide && <Deliverables detailing={d.detailing} />}
        {!d.benefits.hide && <AdvantageCards benefits={d.benefits} label={d.benefits.label} />}
        {!d.clients.hide && <SoftwareTools clients={d.clients} />}
        {!d.industries.hide && <ApplicationCards industries={d.industries} />}
        {/* Always shown: every "Get a Quote" button opens the form in this section. */}
        <QuestionsWithForm faqs={d.faqs} form={formTitle || formText ? { title: formTitle, text: formText } : undefined} />
        {!d.coverage.hide && <Regions coverage={d.coverage} label={d.coverage.label} text={d.coverage.text} countries={d.coverage.countries} />}
        {!d.articles.hide && <PostCards articles={d.articles} posts={posts} />}
        {!d.closing.hide && <BlueprintCta closing={d.closing} buttons={d.closing.buttons} />}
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
