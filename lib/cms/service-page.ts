/** Service pages of design 5: what they show and what the admin panel edits.
 *  fillDocument() returns every text, picture, and button of the page. The page and the editor both use it,
 *  so the editor always starts with what visitors see. The lists below are the starting values. As soon as a
 *  page is saved in the admin panel, its own content counts and the lists are no longer used for it. */

export type PageButton = { label: string; href: string };
export type Country = { code: string; name: string; note: string; region: string; image: string; alt: string; href?: string };
type Hide = { hide?: boolean };
export type DocumentContent = {
  layout: "document";
  hero: { eyebrow: string; title: string; text: string; image: string; points: string[]; inputsLabel: string; inputs: string[]; before: string; beforeLabel: string; afterLabel: string; buttons: PageButton[] } & Hide;
  intro: { label: string; title: string; text: string; image: string; buttons: PageButton[] } & Hide;
  offerings: { label: string; title: string; text: string; cardLink: string; items: { icon: string; title: string; text: string; href: string; image: string }[] } & Hide;
  detail: { label: string; title: string; text: string; html: string; tiles: { title: string; text: string }[] } & Hide;
  process: { label: string; title: string; text: string; image: string; note: string; steps: { title: string; text: string; icon?: string }[] } & Hide;
  detailing: { label: string; title: string; html: string; image: string; points: string[]; groups: { title: string; items: string[] }[]; endHtml: string } & Hide;
  benefits: { label: string; title: string; text: string; image: string; items: { title: string; text: string; icon?: string; image: string }[] } & Hide;
  clients: { label: string; title: string; text: string; button: string; items: { name: string; image: string; text: string; showName: boolean }[] } & Hide;
  industries: { label: string; title: string; text: string; items: { icon: string; title: string; text: string; image: string; imageAlt: string }[] } & Hide;
  faqs: { label: string; title: string; formTitle: string; formText: string; items: { question: string; answer: string }[] };
  coverage: { label: string; title: string; text: string; html: string; note: string; endHtml: string; countries: Country[] } & Hide;
  articles: { title: string; text: string } & Hide;
  closing: { title: string; text: string; buttons: PageButton[] } & Hide;
};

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
  "Architectural Scan to BIM Services": {
    parent: { label: "Scan to BIM Services", href: "/scan-to-bim-services" },
    closingButton: "Discuss Your Scope",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "Structural Scan to BIM Services": {
    parent: { label: "Scan to BIM Services", href: "/scan-to-bim-services" },
    closingButton: "Discuss Your Scope",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "MEP Scan to BIM Services": {
    parent: { label: "Scan to BIM Services", href: "/scan-to-bim-services" },
    closingButton: "Discuss Your Scope",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "As-Built BIM Modeling Services": {
    parent: { label: "Scan to BIM Services", href: "/scan-to-bim-services" },
    closingButton: "Discuss Your Scope",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "Scan to CAD Services": {
    parent: { label: "Scan to BIM Services", href: "/scan-to-bim-services" },
    closingButton: "Discuss Your Scope",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "Scan to BIM Services": {
    closingButton: "Discuss Your Scope",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "3D Rendering Services": {
    globalMarkets:
      "We support AEC teams across international markets with architectural visualization production aligned to project inputs, communication requirements and agreed delivery workflows.",
    insights: true,
  },
  // Scope tiles on this page show headings only, as its document asks.
  "3D Exterior Rendering Services": {
    parent: { label: "3D Rendering Services", href: "/3d-rendering-services" },
    closingButton: "Discuss Your Scope",
  },
  // Scope tiles on this page show headings only, as its document asks.
  "Architectural Walkthrough Services": {
    parent: { label: "3D Rendering Services", href: "/3d-rendering-services" },
    closingButton: "Discuss Your Scope",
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

/** The entries of a detail text that is only one bullet list, otherwise an empty array. */
export const scopeItems = (html = ""): string[] => {
  const list = html.trim().match(/^<ul[^>]*>([\s\S]*)<\/ul>$/);
  if (!list || /<\/?ul/.test(list[1])) return [];
  return [...list[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)]
    .map((m) =>
      m[1]
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .trim(),
    )
    .filter(Boolean);
};

const plainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .trim();

/** Reads "bold heading + bullet list" groups from a text. What is left over is the note. */
const listGroups = (html = "") => {
  const pattern =
    /<p[^>]*>\s*<strong[^>]*>([\s\S]*?)<\/strong>\s*<\/p>\s*<ul[^>]*>([\s\S]*?)<\/ul>/g;
  return {
    groups: [...html.matchAll(pattern)].map((m) => ({
      title: plainText(m[1]),
      items: [...m[2].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((l) =>
        plainText(l[1]),
      ),
    })),
    // Kept as HTML, so links in the note stay clickable.
    note: html.replace(pattern, "").trim(),
  };
};

/** Logos for software without an image in the content, by name (Wikimedia Commons).
 *  To use your own file, put it in /public/images/tools/ and replace the link with
 *  its path, such as "/images/tools/autocad.svg".
 *  showName: the logo does not contain the product name, so it is written below. */
const softwareLogos: Record<string, { image: string; showName?: boolean }> = {
  AutoCAD: {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/db/Autodesk_AutoCAD_Logo.svg",
  },
  "Autodesk AutoCAD": {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/db/Autodesk_AutoCAD_Logo.svg",
  },
  "Autodesk Construction Cloud": {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/41/Autodesk_Logo_2021.svg",
    showName: true,
  },
};

/** Photos of the advantage cards, by card title. Free to use under the Unsplash License.
 *  To use your own photo, put it in /public/images/advantages/ and replace `image`
 *  with its path, such as "/images/advantages/team.jpg".
 *  A card whose title is not in this list stays white on hover. */
const advantagePhoto = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&h=560&q=80`;

const advantagePhotos: Record<string, { image: string }> = {
  // unsplash.com/photos/HtBlQdxfG9k
  "Experienced Professionals": {
    // Zoomed in on the drawing, so the logo on the shirt is not shown.
    image: `${advantagePhoto("1503387762-592deb58ef4e")}&crop=focalpoint&fp-x=0.38&fp-y=0.75&fp-z=1.6`,
  },
  // unsplash.com/photos/3QzMBrvCeyQ
  "AIA-Trained Professionals": {
    image: advantagePhoto("1608303588026-884930af2559"),
  },
  // unsplash.com/photos/QckxruozjRg
  "Dedicated Client Teams": {
    image: advantagePhoto("1522071820081-009f0129c71c"),
  },
  // unsplash.com/photos/QrPDA15pRkM
  "Time-Zone Alignment": {
    image: advantagePhoto("1525562929550-63ef340cfe1d"),
  },
  // unsplash.com/photos/BeVGrXEktIk
  "24/7 Support": {
    image: advantagePhoto("1553775282-20af80779df7"),
  },
  // unsplash.com/photos/lVWozBOVY2M
  "Zero-Friction Production": {
    image: advantagePhoto("1618385455730-2571c38966b7"),
  },
  "Production Integration": {
    image: advantagePhoto("1618385455730-2571c38966b7"),
  },
};

/** Photos of the building types, by title. Free to use under the Unsplash License.
 *  To use your own photo, put it in /public/images/applications/ and replace `image`. */
const applicationPhoto = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&h=500&q=80`;

const applicationPhotos: Record<string, { image: string; alt: string }> = {
  // unsplash.com/photos/4453DIQWtsQ
  // Older pages
  "Offices and Commercial Buildings": {
    image: applicationPhoto("1621831337128-35676ca30868"),
    alt: "Curved glass commercial building",
  },
  "Schools and Universities": {
    image: `${applicationPhoto("1580582932707-520aed937b7b")}&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.25`,
    alt: "Classroom with rows of desks",
  },
  "Hotels and Resorts": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Apartments and Residential Towers": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Hospitals and Clinics": {
    image: applicationPhoto("1519494026892-80bbd2d6fd0d"),
    alt: "Curved reception desk in a hospital corridor",
  },
  "Residential Buildings": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  // unsplash.com/photos/Wm8opOd-MDE
  "Commercial Buildings": {
    image: applicationPhoto("1621831337128-35676ca30868"),
    alt: "Curved glass commercial building",
  },
  // unsplash.com/photos/eHD8Y1Znfpk
  "Office and Corporate Spaces": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  // unsplash.com/photos/Accg0bUgp7k
  "Hospitality Projects": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  // unsplash.com/photos/PDRFeeDniCk
  "Educational Facilities": {
    image: `${applicationPhoto("1580582932707-520aed937b7b")}&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.25`,
    alt: "Classroom with rows of desks",
  },
  // unsplash.com/photos/IKf-H_mPoh0
  "Institutional Buildings": {
    image: applicationPhoto("1656849093674-937910978e7a"),
    alt: "Public library with open floors and white stairs",
  },
  // unsplash.com/photos/hMMbIptXPjI
  "Retail and Mixed-Use Developments": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  // unsplash.com/photos/Dqvb5xO0_Vg
  "Renovation and Retrofit Projects": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
  // Revit Family Creation page. Placeholder photos from Unsplash: replace them with your own when ready.
  "Residential Building Components": {
    image: applicationPhoto("1600585154340-be6161a56a0c"),
    alt: "Modern two-storey house with large windows at dusk",
  },
  "Commercial Building Components": {
    image: applicationPhoto("1486406146926-c627a92ad1ab"),
    alt: "Office towers seen from street level",
  },
  "Doors, Windows and Openings": {
    image: applicationPhoto("1509644851169-2acc08aa25b5"),
    alt: "Wide window with white frames and a garden view",
  },
  "Furniture and Interior Fixtures": {
    image: applicationPhoto("1513694203232-719a280e022f"),
    alt: "Sofa, chest of drawers and floor lamp in a bright room",
  },
  "Kitchen and Bathroom Fixtures": {
    image: applicationPhoto("1556911220-bff31c812dba"),
    alt: "Kitchen with white cabinets, cooktop and built-in oven",
  },
  "Curtain Wall and Façade Systems": {
    image: applicationPhoto("1431576901776-e539bd916ba2"),
    alt: "Glass curtain wall facades reflecting orange light",
  },
  "Manufacturer Product Content": {
    image: applicationPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse shelves filled with boxed products",
  },
  "Project-Specific BIM Libraries": {
    image: applicationPhoto("1542621334-a254cf47733d"),
    alt: "Pencil and scale ruler on a technical drawing",
  },
  // CAD drafting pages: Architectural, Structural and Interior.
  "Single-Family Residential": {
    image: applicationPhoto("1600585154340-be6161a56a0c"),
    alt: "Modern two-storey house with large windows at dusk",
  },
  "Multi-Family Residential": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Office and Corporate Facilities": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  "Industrial Buildings": {
    image: applicationPhoto("1513828583688-c52646db42da"),
    alt: "Steel pipes and tanks inside an industrial plant",
  },
  "Industrial Facilities": {
    image: applicationPhoto("1513828583688-c52646db42da"),
    alt: "Steel pipes and tanks inside an industrial plant",
  },
  "Residential and Multi-Family Buildings": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Healthcare and Institutional Buildings": {
    image: applicationPhoto("1519494026892-80bbd2d6fd0d"),
    alt: "Curved reception desk in a hospital corridor",
  },
  "Educational Institutions": {
    image: `${applicationPhoto("1580582932707-520aed937b7b")}&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.25`,
    alt: "Classroom with rows of desks",
  },
  "Residential Developments": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Industrial and Warehouse Facilities": {
    image: applicationPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse shelves filled with boxed products",
  },
  "Commercial and Office Buildings": {
    image: applicationPhoto("1621831337128-35676ca30868"),
    alt: "Curved glass commercial building",
  },
  "Industrial Plants": {
    image: applicationPhoto("1513828583688-c52646db42da"),
    alt: "Steel pipes and tanks inside an industrial plant",
  },
  "Manufacturing Facilities": {
    image: applicationPhoto("1504917595217-d4dc5ebe6122"),
    alt: "Sparks from grinding metal in a workshop",
  },
  "Power and Utility Facilities": {
    image: applicationPhoto("1473341304170-971dccb5ac1e"),
    alt: "Power lines at sunset",
  },
  "Water and Wastewater Facilities": {
    image: `${applicationPhoto("1513828583688-c52646db42da")}&crop=focalpoint&fp-x=0.75&fp-y=0.6&fp-z=1.8`,
    alt: "Steel pipes and valves in a plant",
  },
  "Process and Mechanical Plantrooms": {
    image: "/images/bim/mep-plant.webp",
    alt: "3D model of plant room pumps and pipework",
  },
  "HVAC Equipment Libraries": {
    image: "/images/bim/mep-duct.webp",
    alt: "3D model of ductwork and air handling equipment",
  },
  "Mechanical Plantroom Components": {
    image: "/images/bim/mep-plant.webp",
    alt: "3D model of plant room pumps and pipework",
  },
  "Air Distribution Components": {
    image: "/images/bim/mep-systems.webp",
    alt: "3D model of ducts and pipes above a ceiling",
  },
  "Electrical Fixtures and Devices": {
    image: applicationPhoto("1524484485831-a92ffc0de03f"),
    alt: "Pendant light above a counter",
  },
  "Electrical Equipment Content": {
    image: "/images/bim/mep-electrical.webp",
    alt: "3D model of electrical equipment and cable trays",
  },
  "Plumbing Fixtures and Equipment": {
    image: applicationPhoto("1585704032915-c3400ca199e7"),
    alt: "Chrome bath tap and shower hose",
  },
  "MEP Manufacturer Product Libraries": {
    image: applicationPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse shelves filled with boxed products",
  },
  "Project-Specific BIM Content Libraries": {
    image: applicationPhoto("1542621334-a254cf47733d"),
    alt: "Pencil and scale ruler on a technical drawing",
  },
  "Commercial Office Buildings": {
    image: applicationPhoto("1621831337128-35676ca30868"),
    alt: "Curved glass commercial building",
  },
  "Education and Institutional Buildings": {
    image: applicationPhoto("1656849093674-937910978e7a"),
    alt: "Public library with open floors and white stairs",
  },
  "Hospitality Developments": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Retail and Mixed-Use Projects": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  "Commercial Building Bid Packages": {
    image: applicationPhoto("1621831337128-35676ca30868"),
    alt: "Curved glass commercial building",
  },
  "Office and Corporate Developments": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  "Residential Building Projects": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Hospitality and Mixed-Use Projects": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Education Facilities": {
    image: `${applicationPhoto("1580582932707-520aed937b7b")}&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.25`,
    alt: "Classroom with rows of desks",
  },
  "Retail and Tenant Improvement Projects": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  "Single-Family Residential Interiors": {
    image: applicationPhoto("1513694203232-719a280e022f"),
    alt: "Sofa, chest of drawers and floor lamp in a bright room",
  },
  "Multifamily Residential Interiors": {
    image: applicationPhoto("1556911220-bff31c812dba"),
    alt: "Kitchen with white cabinets, cooktop and built-in oven",
  },
  "Commercial Office Interiors": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  "Hospitality and Hotel Interiors": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Education and Institutional Interiors": {
    image: `${applicationPhoto("1580582932707-520aed937b7b")}&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.25`,
    alt: "Classroom with rows of desks",
  },
  "Renovation and Tenant Improvement Interiors": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
  "Single-Family Residential Projects": {
    image: applicationPhoto("1600585154340-be6161a56a0c"),
    alt: "Modern two-storey house with large windows at dusk",
  },
  "Multifamily Residential Developments": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Hospitality and Leisure Projects": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Interior Design Presentations": {
    image: applicationPhoto("1513694203232-719a280e022f"),
    alt: "Sofa, chest of drawers and floor lamp in a bright room",
  },
  "Renovation and Redevelopment Projects": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
  "Single-Family Residential Developments": {
    image: applicationPhoto("1600585154340-be6161a56a0c"),
    alt: "Modern two-storey house with large windows at dusk",
  },
  "Multifamily Residential Buildings": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Hospitality and Leisure Developments": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Retail and Mixed-Use Buildings": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  "Education and Campus Buildings": {
    image: applicationPhoto("1656849093674-937910978e7a"),
    alt: "Public library with open floors and white stairs",
  },
  "Building Renovation Projects": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
  "Commercial Building Retrofits": {
    image: applicationPhoto("1621831337128-35676ca30868"),
    alt: "Curved glass commercial building",
  },
  "Residential Building Upgrades": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Historic and Heritage Buildings": {
    image: "/images/bim/heritage.webp",
    alt: "3D model of an old chapel with a red roof",
  },
  "Existing Facility Documentation": {
    image: "/images/bim/scan-split.webp",
    alt: "Building shown half as a point cloud and half as a 3D model",
  },
  "MEP Retrofit and Replacement Projects": {
    image: "/images/bim/mep-scan.webp",
    alt: "Point cloud of plant room pumps and pipework",
  },
  "Building Expansion and Redevelopment": {
    image: applicationPhoto("1542621334-a254cf47733d"),
    alt: "Pencil and scale ruler on a technical drawing",
  },
  "Facility and Asset Management": {
    image: applicationPhoto("1497366216548-37526070297c"),
    alt: "Corridor with glass partitions and a polished floor",
  },
  "Residential Building Renovations": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Hospitality Building Upgrades": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Retail and Mixed-Use Renovations": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  "Commercial Building Renovations": {
    image: applicationPhoto("1621831337128-35676ca30868"),
    alt: "Curved glass commercial building",
  },
  "Industrial Facility Upgrades": {
    image: applicationPhoto("1513828583688-c52646db42da"),
    alt: "Steel pipes and tanks inside an industrial plant",
  },
  "Warehouse and Distribution Facilities": {
    image: applicationPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse shelves filled with boxed products",
  },
  "Residential Building Retrofits": {
    image: applicationPhoto("1624204386084-dd8c05e32226"),
    alt: "Apartment building with glass balconies at sunset",
  },
  "Structural Rehabilitation Projects": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
  "Existing Building Extensions": {
    image: applicationPhoto("1542621334-a254cf47733d"),
    alt: "Pencil and scale ruler on a technical drawing",
  },
  "Historic and Heritage Structures": {
    image: "/images/bim/heritage.webp",
    alt: "3D model of an old chapel with a red roof",
  },
  "Healthcare Facility Retrofits": {
    image: applicationPhoto("1519494026892-80bbd2d6fd0d"),
    alt: "Curved reception desk in a hospital corridor",
  },
  "Office Building Modernization": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  "Hotels and Hospitality Renovations": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Institutional Building Upgrades": {
    image: applicationPhoto("1656849093674-937910978e7a"),
    alt: "Public library with open floors and white stairs",
  },
  "Healthcare Facility Modernization": {
    image: applicationPhoto("1519494026892-80bbd2d6fd0d"),
    alt: "Curved reception desk in a hospital corridor",
  },
  "Office and Workplace Renovations": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  "Historic and Heritage Building Projects": {
    image: "/images/bim/heritage.webp",
    alt: "3D model of an old chapel with a red roof",
  },
  "Facility Management Documentation": {
    image: applicationPhoto("1497366216548-37526070297c"),
    alt: "Corridor with glass partitions and a polished floor",
  },
  "Building Extensions and Adaptive Reuse": {
    image: applicationPhoto("1542621334-a254cf47733d"),
    alt: "Pencil and scale ruler on a technical drawing",
  },
  "Healthcare Facilities": {
    image: applicationPhoto("1519494026892-80bbd2d6fd0d"),
    alt: "Curved reception desk in a hospital corridor",
  },
  "Mixed-Use Developments": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  "Parking Structures": {
    image: applicationPhoto("1506521781263-d8422e82f27a"),
    alt: "Cars parked on a concrete parking deck seen from above",
  },
  "Infrastructure and Civil Structures": {
    image: applicationPhoto("1470723710355-95304d8aece4"),
    alt: "City highways at night with light trails",
  },
  "Warehouses and Distribution Centres": {
    image: applicationPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse shelves filled with boxed products",
  },
  "Multi-Storey Buildings": {
    image: applicationPhoto("1486406146926-c627a92ad1ab"),
    alt: "Office towers seen from street level",
  },
  "Canopies and Entrance Structures": {
    image: applicationPhoto("1487958449943-2429e8be8625"),
    alt: "Glass and metal building with an overhanging upper floor",
  },
  "Renovation and Structural Alteration": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
  "Warehouses and Logistics Facilities": {
    image: applicationPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse shelves filled with boxed products",
  },
  "Educational and Institutional Buildings": {
    image: applicationPhoto("1656849093674-937910978e7a"),
    alt: "Public library with open floors and white stairs",
  },
  "Residential Interiors": {
    image: applicationPhoto("1513694203232-719a280e022f"),
    alt: "Sofa, chest of drawers and floor lamp in a bright room",
  },
  "Commercial Interiors": {
    image: applicationPhoto("1497366216548-37526070297c"),
    alt: "Corridor with glass partitions and a polished floor",
  },
  "Office and Corporate Interiors": {
    image: applicationPhoto("1497366811353-6870744d04b2"),
    alt: "Meeting table in a bright modern office",
  },
  "Hospitality and Restaurant Interiors": {
    image: applicationPhoto("1758193783649-13371d7fb8dd"),
    alt: "Hotel lobby with a marble reception desk",
  },
  "Retail and Showroom Interiors": {
    image: `${applicationPhoto("1758448500717-2e4bcd79108b")}&crop=focalpoint&fp-x=0.72&fp-y=0.5&fp-z=1.4`,
    alt: "Shopping mall interior with escalators",
  },
  "Healthcare Interiors": {
    image: applicationPhoto("1519494026892-80bbd2d6fd0d"),
    alt: "Curved reception desk in a hospital corridor",
  },
  "Healthcare and Institutional Facilities": {
    image: applicationPhoto("1519494026892-80bbd2d6fd0d"),
    alt: "Curved reception desk in a hospital corridor",
  },
  "Educational and Institutional Interiors": {
    image: `${applicationPhoto("1580582932707-520aed937b7b")}&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.25`,
    alt: "Classroom with rows of desks",
  },
  "Renovation and Tenant Improvement Projects": {
    image: applicationPhoto("1718816281270-ed6ef8357859"),
    alt: "Large room under renovation",
  },
};

/** Photos behind the service cards on hover, by card title. Free to use under the Unsplash License.
 *  To use your own photo, put it in /public/images/services/ and replace the link. */
const servicePhoto = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&h=800&q=80`;

const servicePhotos: Record<string, string> = {
  // unsplash.com/photos/C-zio8nFBDg
  "Architectural BIM Modeling Services": servicePhoto("1653164488636-7407bec89281"),
  // unsplash.com/photos/S3cF3QeZ7Zs
  "Revit Family Creation Services": servicePhoto("1770200574989-a4cca2c70c00"),
  // unsplash.com/photos/Yn8D5B8C-eY
  "Architectural CAD to BIM Services": servicePhoto("1603901622056-0a5bee231395"),
  "CAD to BIM Services": servicePhoto("1603901622056-0a5bee231395"),
  // Structural BIM cards
  "Structural BIM Modeling": "/images/bim/concrete-frame.webp",
  "Structural Steel Detailing": servicePhoto("1504917595217-d4dc5ebe6122"),
  "Rebar Detailing": `${servicePhoto("1541888946425-d81bb19240f5")}&crop=focalpoint&fp-x=0.4&fp-y=0.35&fp-z=2`,
  "Structural Shop Drawings": servicePhoto("1542621334-a254cf47733d"),
  // MEP BIM cards
  "MEP BIM Modeling Services": "/images/bim/mep-plant.webp",
  "Mechanical BIM Services": "/images/bim/mep-duct.webp",
  "Electrical BIM Services": "/images/bim/mep-electrical.webp",
  "Plumbing BIM Services": servicePhoto("1585704032915-c3400ca199e7"),
  "Fire Protection BIM Services": "/images/bim/mep-systems.webp",
  "MEP Shop Drawing Services": servicePhoto("1542621334-a254cf47733d"),
  "MEP Spool Drawing Services": servicePhoto("1513828583688-c52646db42da"),
  "MEP Revit Family Creation": servicePhoto("1770200574989-a4cca2c70c00"),
  "MEP Pre-Bid Estimation Services": `${servicePhoto("1503387762-592deb58ef4e")}&crop=focalpoint&fp-x=0.38&fp-y=0.75&fp-z=1.6`,
  // Scan to BIM cards
  "Architectural Scan to BIM Services": "/images/bim/scan-building.webp",
  "Structural Scan to BIM Services": "/images/bim/concrete-frame.webp",
  "MEP Scan to BIM Services": "/images/bim/mep-scan.webp",
  "As-Built BIM Modeling Services": "/images/bim/heritage.webp",
  "Scan to CAD Services": "/images/bim/draw-floor-plan.webp",
  // 3D rendering cards
  "3D Interior Rendering Services": "/images/bim/interior.webp",
  "3D Exterior Rendering Services": "/images/bim/house.webp",
  "Architectural Walkthrough Services": "/images/bim/arch-night.webp",
  // CAD drafting cards
  "Architectural CAD Drafting Services": servicePhoto("1542621334-a254cf47733d"),
  // Zoomed in on the reinforcement, so the people on site are not shown.
  "Structural CAD Drafting Services": `${servicePhoto("1541888946425-d81bb19240f5")}&crop=focalpoint&fp-x=0.4&fp-y=0.35&fp-z=2`,
  "MEP CAD Drafting Services": servicePhoto("1513828583688-c52646db42da"),
  "Interior CAD Drafting Services": servicePhoto("1513694203232-719a280e022f"),
  // Zoomed in on the drawing, so the logo on the shirt is not shown.
  "Construction Documentation Services": `${servicePhoto("1503387762-592deb58ef4e")}&crop=focalpoint&fp-x=0.38&fp-y=0.75&fp-z=1.6`,
};

/** Country photos from Unsplash (free to use, credit not required).
 *  The page link of each photo is in the comment beside it.
 *  To use your own photo instead, put it in /public/images/countries/ and
 *  replace the link with its path, such as "/images/countries/usa.jpg".
 *  A card with an empty `image` shows a dark panel with the country code. */
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&h=1125&q=80`;

const countries = [
  // unsplash.com/photos/empire-state-building-new-york-at-night-fT6-YkB0nfg
  {
    code: "US",
    name: "USA",
    note: "United States",
    region: "North America",
    image: unsplash("1541336032412-2048a678540d"),
    alt: "New York skyline with the Empire State Building at sunset",
  },
  // unsplash.com/photos/big-ben-london-iXqTqC-f6jI
  {
    code: "UK",
    name: "UK",
    note: "United Kingdom",
    region: "Europe",
    image: unsplash("1486299267070-83823f5448dd"),
    alt: "Big Ben and the Houses of Parliament in London",
  },
  // unsplash.com/photos/sydney-opera-house-near-body-of-water-during-daytime-JmuyB_LibRo
  {
    code: "AU",
    name: "Australia",
    note: "Sydney, Melbourne & more",
    region: "Asia Pacific",
    image: unsplash("1624138784614-87fd1b6528f8"),
    alt: "Sydney Opera House and Harbour Bridge",
  },
  // unsplash.com/photos/cn-tower-skyline-in-toronto-qlKaN7eqay8
  {
    code: "CA",
    name: "Canada",
    note: "Toronto, Vancouver & more",
    region: "North America",
    image: unsplash("1517935706615-2717063c2225"),
    alt: "Toronto skyline and the CN Tower at golden hour",
  },
  // unsplash.com/photos/kingdom-centre-skyscraper-in-riyadh-_UxsPARhtOg
  {
    code: "SA",
    name: "KSA",
    note: "Saudi Arabia",
    region: "Middle East",
    image: unsplash("1694018359679-49465b4c0d61"),
    alt: "Kingdom Centre tower in Riyadh at sunset",
  },
  // unsplash.com/photos/burj-khalifa-and-highway-in-dubai-Fr6zexbmjmc
  {
    code: "AE",
    name: "UAE",
    note: "Including Dubai",
    region: "Middle East",
    image: unsplash("1512453979798-5ea266f8880c"),
    alt: "Dubai skyline with the Burj Khalifa",
  },
  // unsplash.com/photos/petronas-towers-skyline-in-kuala-lumpur--9B08uduMyY
  {
    code: "MY",
    name: "Malaysia",
    note: "Kuala Lumpur & more",
    region: "Asia Pacific",
    image: unsplash("1596422846543-75c6fc197f07"),
    alt: "Petronas Towers in Kuala Lumpur at dusk",
  },
  // unsplash.com/photos/boats-on-canal-in-amsterdam-QRtym77B6xk
  {
    code: "NL",
    name: "Netherlands",
    note: "Amsterdam, Rotterdam & more",
    region: "Europe",
    image: unsplash("1534351590666-13e3e96b5017"),
    alt: "Canal lined with trees and boats in Amsterdam",
  },
];


/** Picture and icon for a service card without its own, by words in its title. The first match counts. */
const cardLooks: [RegExp, string, string][] = [
  [/ceiling/i, "/images/bim/draw-ceiling.webp", "grid"],
  [/elevation|fa[cç]ade/i, "/images/bim/draw-elevation.webp", "building"],
  [/section/i, "/images/bim/draw-section.webp", "layers"],
  [/as-built|survey|existing/i, "/images/bim/arch-plan.webp", "search"],
  [/scan|point cloud/i, "/images/bim/scan-split.webp", "search"],
  [/3d|model/i, "/images/bim/arch-building.webp", "cube"],
  [/site|roof/i, "/images/bim/draw-site.webp", "pin"],
  [/duct|hvac|mechanical|ventilation/i, "/images/bim/mep-duct.webp", "settings"],
  [/electric|lighting|power/i, "/images/bim/mep-electrical.webp", "zap"],
  [/plumb|pip(e|ing)|drain|water/i, "/images/bim/mep-plant.webp", "droplet"],
  [/fire|sprinkler|\bmep/i, "/images/bim/mep-systems.webp", "shield"],
  [/rebar|reinforc/i, "/images/bim/rebar.webp", "grid"],
  [/steel|shop drawing|fabricat/i, "/images/bim/steel-sheet.webp", "wrench"],
  [/concrete|foundation|structur|fram/i, "/images/bim/concrete-frame.webp", "layers"],
  [/interior|furniture|finish|kitchen/i, "/images/bim/interior.webp", "home"],
  [/render|walkthrough|visual/i, "/images/bim/render-dusk.webp", "eye"],
  [/detail/i, "/images/bim/draw-detail.webp", "ruler"],
  [/plan|layout/i, "/images/bim/draw-floor-plan.webp", "grid"],
  [/schedule|quantit|list|report/i, `${servicePhoto("1503387762-592deb58ef4e")}&crop=focalpoint&fp-x=0.38&fp-y=0.75&fp-z=1.6`, "list"],
  [/revision|markup|update|convert|conversion|pdf/i, servicePhoto("1603901622056-0a5bee231395"), "compare"],
  [/drawing|document|permit|set/i, servicePhoto("1542621334-a254cf47733d"), "clipboard"],
];
const cardLook = (title: string) => cardLooks.find(([words]) => words.test(title));

/** Every service card gets a picture for the hover effect, without repeating one on the page while others are left. */
export function withCardLooks<T extends { title: string; icon: string; image: string }>(items: T[]): T[] {
  const used = new Set(items.map((i) => i.image || servicePhotos[i.title]).filter(Boolean));
  // The same check mark on every card means that nobody chose the icons.
  const noIcons = items.length > 1 && items.every((i) => !i.icon || i.icon === "check");
  return items.map((i) => {
    const look = cardLook(i.title);
    let image = i.image || servicePhotos[i.title];
    if (!image) {
      image = look && !used.has(look[1]) ? look[1] : (cardLooks.find((l) => !used.has(l[1])) ?? cardLooks[0])[1];
      used.add(image);
    }
    return { ...i, image, icon: noIcons || !i.icon ? (look?.[2] ?? "clipboard") : i.icon };
  });
}

export { applicationPhotos, countries, listGroups, servicePhotos, softwareLogos, advantagePhotos };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loose = Record<string, any>;

/** Pages saved with this layout, and pages whose "detail" text is only a bullet list (the scope tiles). */
export const isDocument = (content: unknown): boolean => {
  const c = content as Loose | null | undefined;
  return c?.layout === "document" || scopeItems(c?.detail?.html).length > 0;
};

/** "Architectural BIM Services (New)" uses the texts of "Architectural BIM Services". */
export const pageName = (title: string) => title.replace(/\s*\(new\)\s*$/i, "").trim();
export const parentOf = (title: string) => pageTexts[pageName(title)]?.parent;

const contact = (...labels: string[]): PageButton[] => labels.map((label) => ({ label, href: "#contact" }));

export function fillDocument(content: unknown, title: string): DocumentContent {
  const c = content as Loose;
  const saved = c.layout === "document";
  const t: PageTexts = saved ? {} : (pageTexts[pageName(title)] ?? {});
  /** The saved value, or the starting value on a page that was never saved with this layout. */
  const own = <T,>(value: T | undefined, start: T, empty: T): T => (saved ? (value ?? empty) : start);
  const list = (value: unknown): Loose[] => (Array.isArray(value) ? value : []);
  // Pages from before this layout showed these two sections whenever they had a title.
  const older = !isDocument(c);
  const lists = saved ? { groups: [], note: "" } : listGroups(c.detailing?.html);

  return {
    ...c,
    layout: "document",
    hero: { points: [], inputs: [], eyebrow: "", title: "", text: "", image: "", inputsLabel: "", ...c.hero, buttons: own(c.hero?.buttons, contact("Get a Quote", "Build Your Team"), []) },
    intro: { title: "", text: "", image: "", ...c.intro, label: own(c.intro?.label, "Overview", ""), buttons: own(c.intro?.buttons, contact(t.overviewButton ?? "Get a Quote"), []) },
    offerings: {
      label: "", title: "", text: "", ...c.offerings,
      cardLink: own(c.offerings?.cardLink, t.cardLink ?? "Explore Service", ""),
      // Cards without a page of their own open the contact form, until their link is edited.
      items: saved
        ? list(c.offerings?.items).map((i) => ({ ...i, href: i.href ?? "", image: i.image ?? "" }))
        : withCardLooks(list(c.offerings?.items).map((i) => ({ ...i, title: i.title ?? "", icon: i.icon ?? "", href: i.href || "#contact", image: i.image ?? "" }))),
    },
    detail: {
      label: "", title: "", html: "", ...c.detail,
      text: own(c.detail?.text, t.scopeIntro ?? "", ""),
      tiles: own(c.detail?.tiles, scopeItems(c.detail?.html).map((tile) => ({ title: tile, text: t.scope?.[tile] ?? "" })), []),
    },
    process: { label: "", title: "", text: "", image: "", note: "", ...c.process, steps: list(c.process?.steps).map((s) => ({ ...s, icon: s.icon || "check" })) },
    detailing: { label: "", title: "", html: "", image: "", points: [], ...c.detailing, groups: own(c.detailing?.groups, lists.groups, []), endHtml: own(c.detailing?.endHtml, lists.note, "") },
    benefits: {
      title: "", text: "", image: "", ...c.benefits,
      label: own(c.benefits?.label, "The Offshore Team Advantage", ""),
      items: list(c.benefits?.items).map((i) => ({ ...i, image: own(i.image, advantagePhotos[i.title]?.image ?? "", "") })),
    },
    clients: {
      label: "", title: "", text: "", button: "", ...c.clients,
      items: list(c.clients?.items).map((i) => ({
        ...i,
        image: i.image || own("", softwareLogos[i.name]?.image ?? "", ""),
        text: own(i.text, t.software?.[i.name] ?? "", ""),
        showName: own(i.showName, !i.image && Boolean(softwareLogos[i.name]?.showName), false),
      })),
    },
    industries: {
      label: "", title: "", text: "", ...c.industries,
      items: list(c.industries?.items).map((i) => ({
        ...i,
        text: own(i.text, t.applications?.[i.title] ?? "", ""),
        image: own(i.image, applicationPhotos[i.title]?.image ?? "", ""),
        imageAlt: own(i.imageAlt, applicationPhotos[i.title]?.alt ?? "", ""),
      })),
    },
    faqs: { label: "", title: "", ...c.faqs, items: list(c.faqs?.items), formTitle: own(c.faqs?.formTitle, t.form?.title ?? "", ""), formText: own(c.faqs?.formText, t.form?.text ?? "", "") },
    coverage: {
      title: "", html: "", note: "", endHtml: "", ...c.coverage,
      label: own(c.coverage?.label, "Global Markets", ""),
      text: own(c.coverage?.text, t.globalMarkets ?? "", ""),
      hide: own(c.coverage?.hide, !older && !t.globalMarkets, false),
      countries: own(c.coverage?.countries, countries, []),
    },
    articles: { title: "", text: "", ...c.articles, hide: own(c.articles?.hide, !older && !t.insights, false) },
    closing: { title: "", text: "", ...c.closing, buttons: own(c.closing?.buttons, t.closingButton ? contact(t.closingButton) : contact("Get a Quote", "Build Your Team"), []) },
  } as DocumentContent;
}

/** Keeps the older list texts in step with the tiles and groups, for the search checks and for backups. */
export function syncDocument(content: DocumentContent): DocumentContent {
  const safe = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const ul = (items: string[]) => `<ul>${items.map((i) => `<li><p>${safe(i)}</p></li>`).join("")}</ul>`;
  const { detail, detailing } = content;
  return {
    ...content,
    detail: { ...detail, html: detail.tiles.length ? ul(detail.tiles.map((t) => t.title)) : "" },
    detailing: { ...detailing, html: detailing.groups.map((g) => `<p><strong>${safe(g.title)}</strong></p>${ul(g.items)}`).join("") + detailing.endHtml },
  };
}

/** Adds saved fields that were left out on the way to the page. */
export function withSaved<T>(shown: T, saved: unknown): T {
  if (Array.isArray(shown)) return (Array.isArray(saved) && saved.length === shown.length ? shown.map((v, i) => withSaved(v, saved[i])) : shown) as T;
  if (!shown || typeof shown !== "object" || !saved || typeof saved !== "object") return shown;
  return { ...saved, ...Object.fromEntries(Object.entries(shown).map(([k, v]) => [k, withSaved(v, (saved as Loose)[k])])) } as T;
}