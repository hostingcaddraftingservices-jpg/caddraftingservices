import { AdvantageCards, ApplicationCards, BlueprintCta, Deliverables, Detailing, ExactPage, HeroWide, IconCards, Intro, PostCards, ProductionScope, QuestionsWithForm, Regions, SoftwareTools, Steps } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";
import { fillDocument, pageName, parentOf, withSaved } from "@/lib/cms/service-page";

/** Design 5, "Architectural BIM". Every page with this design has the same sections.
 *  Everything on it is edited in Admin > Services. A section without content is not shown. */
export default function Design5({ service, c, site, trail, posts }: ServiceData) {
  const d = fillDocument(withSaved(c, (service as unknown as { content?: unknown }).content), service.title);
  const name = pageName(service.title);
  // Adds the parent page to the breadcrumb if it is missing there.
  const parent = parentOf(service.title);
  const crumbs = parent && !trail.some((t) => t.label === parent.label) ? [...trail, parent] : trail;
  const { formTitle, formText } = d.faqs;
  const { groups, endHtml } = d.detailing;

  return (
    <ExactPage flat>
      {!d.hero.hide && <HeroWide hero={d.hero} service={name} trail={crumbs} phone={site.phone} buttons={d.hero.buttons} />}
      {!d.intro.hide && <Intro intro={d.intro} label={d.intro.label} buttons={d.intro.buttons} />}
      {!d.offerings.hide && <IconCards offerings={d.offerings} phone={site.phone} cta={d.offerings.cardLink} photos />}
      {!d.detail.hide && <ProductionScope detail={d.detail} text={d.detail.text} tiles={d.detail.tiles} />}
      {!d.process.hide && <Steps process={d.process} />}
      {!d.detailing.hide && groups.length > 0 && <Deliverables detailing={d.detailing} />}
      {/* Older pages have plain text here instead of cards. */}
      {!d.detailing.hide && groups.length === 0 && endHtml && <Detailing detailing={{ ...d.detailing, html: endHtml }} />}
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
