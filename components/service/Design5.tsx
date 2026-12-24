import { AdvantageCards, ApplicationCards, BlueprintCta, Deliverables, Detailing, ExactPage, HeroWide, IconCards, Intro, LogoWall, Numbers, PostCards, ProductionScope, Projects, Questions, QuestionsWithForm, Quote, Regions, ReviewCards, scopeItems, SoftwareTools, Steps } from "@/components/service/exact/sections";
import type { ServiceData } from "@/components/service/parts";

/** Texts from the content documents that have no field in Supabase, by page title.
 *  A page that is not in this list keeps the default buttons and the plain form. */
type PageTexts = {
  /** Button in the Overview section. */
  overviewButton?: string;
  /** Link text on the service cards. */
  cardLink?: string;
  /** Heading and line above the enquiry form. */
  form?: { title?: string; text: string };
  /** One button in the last section, in place of the usual two. */
  closingButton?: string;
  /** Shows the Global Markets section, with this text below its title. */
  globalMarkets?: string;
  /** Shows the blog articles picked for this page. */
  insights?: boolean;
  /** Text above the scope tiles. */
  scopeIntro?: string;
  /** Parent page for the breadcrumb, when the page tree does not hold it. */
  parent?: { label: string; href: string };
  /** Text below each scope tile title. */
  scope?: Record<string, string>;
  /** Text below each software logo. */
  software?: Record<string, string>;
  /** Text below each building type title. */
  applications?: Record<string, string>;
};

const pageTexts: Record<string, PageTexts> = {
  "CAD Drafting Services": {
    overviewButton: "Discuss Your Project",
    cardLink: "View Service",
    form: {
      title: "Tell Us About Your CAD Drafting Requirements",
      text: "Share your drawing scope and project requirements. Our team will review the information and respond with the appropriate next step.",
    },
  },
  "Architectural CAD Drafting Services": {
    overviewButton: "Discuss Your Drawings",
    form: {
      title: "Discuss Your Architectural CAD Drafting Requirements",
      text: "Share your drawing list, source files and CAD standards. Our team will review the scope and discuss the appropriate production support.",
    },
  },
  "Structural CAD Drafting Services": {
    overviewButton: "Discuss Your Structural Drawings",
    form: {
      title: "Discuss Your Structural CAD Drafting Requirements",
      text: "Share your structural drawing list, engineer markups and CAD standards. Our team will review the scope and discuss the appropriate production support.",
    },
  },
  "Interior CAD Drafting Services": {
    form: {
      text: "Share your interior drawing requirements, reference files, markups and expected deliverables. Our team will review the information and respond with the next steps.",
    },
    scope: {
      "Interior Space Plans":
        "Draft interior layouts and room arrangements from client-approved plans and design references.",
      "Furniture and Fixture Plans":
        "Prepare furniture, fixture and equipment layouts based on supplied schedules and placement information.",
      "Reflected Ceiling Plans":
        "Draft ceiling layouts, grids, ceiling features and indicated fixtures from approved design inputs.",
      "Interior Elevations":
        "Prepare interior wall elevations showing specified finishes, fixtures, millwork and built-in elements.",
      "Floor Finish Plans":
        "Document floor finish boundaries, transitions and references from client-issued information.",
      "Partition and Wall Layouts":
        "Draft partition layouts, wall types and related annotations where defined by the project team.",
      "Millwork and Joinery Details":
        "Prepare enlarged details and drawing views for client-specified casework and built-in elements.",
      "Enlarged Plans and Details":
        "Develop enlarged room plans, interior details and callouts from supplied design references.",
      "Redline and As-Built Updates":
        "Incorporate client-issued revisions or verified field markups into existing interior CAD drawings.",
    },
  },
  "Construction Documentation Services": {
    form: {
      text: "Share your drawing list, project references, CAD standards, markups and expected deliverables. Our team will review the requirements and respond with the next steps.",
    },
    scope: {
      "Construction Drawing Sets":
        "Prepare agreed CAD drawing sheets using client-approved design information, templates and project standards.",
      "Floor Plans and Layouts":
        "Draft dimensioned plans and related layouts from supplied architectural or discipline-specific references.",
      "Exterior Elevations":
        "Prepare exterior elevations with the specified dimensions, annotations, materials and reference information.",
      "Building Sections":
        "Draft building and wall sections from approved design references and supplied detailing information.",
      "Enlarged Plans and Details":
        "Prepare enlarged views, callouts and construction details defined by the project team.",
      "Schedules and Legends":
        "Format and update schedules, legends and drawing notes where supplied information and scope allow.",
      "Sheet Setup and Organization":
        "Arrange drawing sheets, title blocks, view references and sheet information to client standards.",
      "Redline and Revision Updates":
        "Incorporate client-issued markups, revision instructions and approved drawing changes.",
      "As-Built Documentation Updates":
        "Update drawings from verified field markups, records or survey information supplied by the client.",
    },
  },
  "Structural BIM Services": {
    form: {
      title: "Tell Us About Your Structural BIM Requirements",
      text: "Share your project scope, required deliverables and timeline. Our team will review the information and respond with the next steps.",
    },
    applications: {
      "Residential Buildings":
        "Structural model production for houses, apartments and multi-family developments.",
      "Commercial Buildings":
        "Structural modeling support for offices, business facilities and commercial properties.",
      "Office and Corporate Spaces":
        "Structural BIM production for workplace and corporate building projects.",
      "Hospitality Projects":
        "Modeling support for hotels, resorts and hospitality developments.",
      "Educational Facilities":
        "Structural model and documentation support for schools, colleges and campuses.",
      "Institutional Buildings":
        "Production support for public, civic and institutional building projects.",
      "Industrial Facilities":
        "Structural modeling support for industrial and process-related building structures, subject to confirmed scope.",
      "Renovation and Retrofit Projects":
        "Model updates and documentation based on supplied existing-condition information and verified project inputs.",
    },
  },
  "Structural Steel Detailing Services": {
    parent: { label: "Structural BIM Services", href: "/structural-bim-modeling" },
    scopeIntro:
      "Each detailing package is defined around the project stage, supplied engineering information, fabrication requirements and agreed drawing outputs.",
    form: {
      title: "Tell Us About Your Steel Detailing Project",
      text: "Share your structural drawings, detailing requirements and expected deliverables. Our team will review the scope and respond with the next steps.",
    },
    scope: {
      "Structural Steel Modeling":
        "Develop 3D steel models from approved structural drawings, member schedules and project specifications.",
      "Primary Steel Members":
        "Detail columns, beams and other primary members using dimensions and section information supplied by the client.",
      "Secondary Steel Members":
        "Model secondary framing elements such as purlins, girts, bracing and support members where defined in the design inputs.",
      "Connection Representation":
        "Represent connection details using approved connection information and client-provided engineering criteria; connection design is excluded unless separately authorised and appropriately qualified.",
      "Steel Shop Drawings":
        "Prepare agreed shop drawing sheets and member information based on approved design and detailing requirements.",
      "Assembly and Part Details":
        "Develop assembly and part drawing outputs where included in the agreed fabrication documentation scope.",
      "Material and Quantity Information":
        "Prepare agreed material lists, part marks or quantity schedules where supported by the detailing workflow.",
      "Erection Documentation":
        "Prepare erection views or drawings where specifically requested and supported by approved project information.",
      "Model Revisions and Updates":
        "Update steel models and drawing outputs based on documented, approved revisions within the agreed scope.",
    },
    applications: {
      "Commercial Buildings":
        "Steel detailing support for offices, retail buildings and commercial developments.",
      "Industrial Facilities":
        "Steel modeling and detailing for industrial buildings and facilities, subject to confirmed project scope.",
      "Warehouses and Distribution Centres":
        "Detailing production for structural framing and building steel packages based on approved design information.",
      "Institutional Buildings":
        "Steel detailing support for educational, civic and institutional building projects.",
      "Hospitality Projects":
        "Structural steel detailing for hotels, resorts and hospitality developments.",
      "Multi-Storey Buildings":
        "Steel member modeling and drawing production for multi-level building structures.",
      "Canopies and Entrance Structures":
        "Detailing support for defined canopy, entrance and architectural steel elements.",
      "Renovation and Structural Alteration":
        "Updates to existing steel models and drawings based on verified site information and approved revisions.",
    },
  },
  "Structural BIM Modeling Services": {
    parent: { label: "Structural BIM Services", href: "/structural-bim-modeling" },
    scopeIntro:
      "Model content is defined by supplied design information and project requirements. Scope is confirmed against drawing completeness and the agreed deliverables.",
    form: {
      title: "Tell Us About Your Structural BIM Project",
      text: "Share your drawings, modeling requirements and expected deliverables. Our team will review the scope and respond with the next steps.",
    },
    scope: {
      "Foundations and Footings":
        "Model foundation elements shown in supplied structural drawings, including agreed footing and foundation types.",
      "Columns and Vertical Supports":
        "Represent structural columns and vertical support elements using provided dimensions and locations.",
      "Beams and Framing":
        "Develop beam and framing elements from approved plans, schedules and structural references.",
      "Slabs and Floor Systems":
        "Model structural slabs and floor elements to specified thicknesses, levels and boundaries.",
      "Structural Walls":
        "Represent structural walls, cores and related elements where included in design inputs.",
      "Roof Framing Elements":
        "Model roof beams, framing members and structural roof components within agreed scope.",
      "Grids and Levels":
        "Set up structural grids and levels based on project references and client instructions.",
      "Structural Openings":
        "Represent openings and penetrations where locations and dimensions are defined in supplied information.",
      "Model Updates and Revisions":
        "Update existing structural Revit models based on documented revisions, markups and approved changes.",
    },
    software: {
      "Autodesk Revit":
        "Structural model development and model updates, subject to project requirements.",
      "AutoCAD":
        "Review of supplied DWG drawings and CAD references.",
      "Navisworks":
        "Only where model federation or review is specifically included.",
      "Autodesk Construction Cloud":
        "Only where used by the client and access is authorised.",
    },
    applications: {
      "Residential Buildings":
        "Structural Revit modeling for houses, apartments and multi-family developments.",
      "Commercial Buildings":
        "Modeling support for offices, commercial buildings and mixed-use properties.",
      "Office and Corporate Spaces":
        "Structural model production for workplace and corporate building projects.",
      "Hospitality Projects":
        "Structural modeling support for hotels, resorts and hospitality facilities.",
      "Educational Facilities":
        "Modeling support for schools, colleges and campus buildings.",
      "Institutional Buildings":
        "Structural model production for civic, public and institutional facilities.",
      "Industrial Facilities":
        "Structural modeling for industrial buildings where inputs and team capability support the scope.",
      "Renovation and Retrofit Projects":
        "Updates to existing structural models based on supplied surveys, verified existing-condition information and approved changes.",
    },
  },
  "Rebar Detailing Services": {
    parent: { label: "Structural BIM Services", href: "/structural-bim-modeling" },
    closingButton: "Discuss Your Project",
    scope: {
      "Reinforcement Modeling":
        "Develop reinforcement models from approved structural information and agreed modeling requirements.",
      "Foundation Reinforcement":
        "Detail reinforcement layouts for footings, foundation elements and related structural components.",
      "Beam Reinforcement":
        "Prepare beam reinforcement details, including longitudinal bars, links and specified reinforcement information.",
      "Column Reinforcement":
        "Detail column reinforcement layouts, bar arrangements and project-defined reinforcement annotations.",
      "Slab Reinforcement":
        "Prepare slab reinforcement layouts, sections and detailing information from approved design inputs.",
      "Wall Reinforcement":
        "Detail reinforcement for structural walls, including openings and boundary zones where shown in the design information.",
      "Rebar Placing Drawings":
        "Prepare placing drawings and related views in line with the agreed project drawing standards.",
      "Bar Bending Schedules":
        "Produce bar bending schedules and bar lists where the required data, shapes and project conventions are supplied and within scope.",
      "Revisions and Detail Updates":
        "Update reinforcement details against authorized markups, revised drawings and documented project changes.",
    },
  },
  // Scope tiles on this page show headings only, as its document asks.
  "Structural Shop Drawing Services": {
    parent: { label: "Structural BIM Services", href: "/structural-bim-modeling" },
    closingButton: "Discuss Your Project",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "MEP BIM Services": {
    globalMarkets:
      "We work with AEC teams across key international markets, aligning production handoffs, project communication and deliverables with each client’s requirements. For MEP BIM engagements, scope, software, model standards and review procedures are confirmed before production begins.",
    insights: true,
  },
  // Scope tiles on this page show headings only, as its document asks.
  "MEP BIM Modeling Services": {
    parent: { label: "MEP BIM Services", href: "/mep-bim-services" },
    closingButton: "Discuss Your Project",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "3D Rendering Services": {
    globalMarkets:
      "We support AEC teams across international markets with architectural visualization production aligned to project inputs, communication requirements and agreed delivery workflows.",
    insights: true,
  },
  // Scope tiles on this page show headings only, as its document asks.
  "3D Interior Rendering Services": {
    parent: { label: "3D Rendering Services", href: "/3d-rendering-services" },
    closingButton: "Discuss Your Scope",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "MEP Pre-Bid Estimation Services": {
    parent: { label: "MEP BIM Services", href: "/mep-bim-services" },
    closingButton: "Discuss Your Scope",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "Mechanical BIM Services": {
    parent: { label: "MEP BIM Services", href: "/mep-bim-services" },
    closingButton: "Discuss Your Scope",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "MEP Revit Family Creation Services": {
    parent: { label: "MEP BIM Services", href: "/mep-bim-services" },
    closingButton: "Discuss Your Scope",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "MEP Spool Drawing Services": {
    parent: { label: "MEP BIM Services", href: "/mep-bim-services" },
    closingButton: "Get a Quote",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "MEP Shop Drawing Services": {
    parent: { label: "MEP BIM Services", href: "/mep-bim-services" },
    closingButton: "Get a Quote",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "Electrical BIM Services": {
    parent: { label: "MEP BIM Services", href: "/mep-bim-services" },
    closingButton: "Get a Quote",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "Plumbing BIM Services": {
    parent: { label: "MEP BIM Services", href: "/mep-bim-services" },
    closingButton: "Get a Quote",
  },
};

/** Design 5, "Architectural BIM". */
export default function Design5({ service, c, home, site, trail, posts }: ServiceData) {
  // Parent service page: its "detail" content is only a bullet list (the production scope).
  // It shows the sections of the content document, in the same order.
  if (scopeItems(c.detail.html).length > 0) {
    // "Architectural BIM Services (New)" shows as "Architectural BIM Services" in the breadcrumb.
    const name = service.title.replace(/\s*\(new\)\s*$/i, "");
    const texts: PageTexts = pageTexts[name.trim()] ?? {};
    // Adds the parent page to the breadcrumb if it is missing there.
    const { parent } = texts;
    const crumbs =
      parent && !trail.some((t) => t.label === parent.label)
        ? [...trail, parent]
        : trail;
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
          trail={crumbs}
          phone={site.phone}
          second={{ label: "Build Your Team", href: "#contact" }}
        />
        <Intro intro={c.intro} cta={texts.overviewButton} />
        <IconCards offerings={offerings} phone={site.phone} cta={texts.cardLink ?? "Explore Service"} />
        <ProductionScope detail={c.detail} text={texts.scopeIntro} descriptions={texts.scope} />
        <Steps process={c.process} />
        <Deliverables detailing={c.detailing} />
        <AdvantageCards benefits={c.benefits} label="The Offshore Team Advantage" />
        <SoftwareTools clients={c.clients} descriptions={texts.software} />
        <ApplicationCards industries={c.industries} descriptions={texts.applications} />
        <QuestionsWithForm faqs={c.faqs} form={texts.form} />
        {texts.globalMarkets && (
          <Regions coverage={c.coverage} regions={home.regions} text={texts.globalMarkets} small />
        )}
        {texts.insights && <PostCards articles={c.articles} posts={posts} />}
        <BlueprintCta
          closing={c.closing}
          buttons={
            texts.closingButton
              ? [{ label: texts.closingButton, href: "#contact" }]
              : [
                  { label: "Get a Quote", href: "#contact" },
                  { label: "Build Your Team", href: "#contact" },
                ]
          }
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