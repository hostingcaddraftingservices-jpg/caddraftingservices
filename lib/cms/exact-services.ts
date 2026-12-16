import { emptyService } from "@/lib/cms/empty";
import type { ServiceContent } from "@/lib/cms/types";

/* Starter text for the services that use page designs 5 to 9. Everything can be edited in the admin panel. */

type Sections = Partial<{ [K in keyof ServiceContent]: Partial<ServiceContent[K]> }>;
const img = (name: string) => `/images/bim/${name}.webp`;
const p = (...items: string[]) => items.map((t) => `<p>${t}</p>`).join("");
const ul = (...items: string[]) => `<ul>${items.map((t) => `<li><p>${t}</p></li>`).join("")}</ul>`;

/** Adds the sections that were not written out, so every service has the complete shape. */
const build = (sections: Sections) =>
  Object.fromEntries(Object.entries(emptyService.content).map(([key, value]) => [key, { ...value, ...sections[key as keyof ServiceContent] }])) as ServiceContent;

const logo = (name: string, file = "") => ({ name, image: file && `/images/tools/${file}.webp` });
const clients = {
  label: "Software and file formats",
  title: "The Tools Behind Our Models",
  text: "We work in the software your team already uses, and we deliver in the formats your consultants, fabricators, and site teams can open.",
  button: "Start Your Project With Us",
  items: [
    logo("Revit", "revit"), logo("AutoCAD", "autocad"), logo("Navisworks", "navisworks"), logo("ReCap Pro", "recap-pro"), logo("3ds Max", "3ds-max"), logo("BIM Collaborate Pro", "bim-collaborate-pro"), logo("Tekla Structures"),
    logo("Civil 3D"), logo("RVT"), logo("RFA"), logo("DWG"), logo("DXF"), logo("DGN"), logo("IFC"),
    logo("NWC"), logo("NWD"), logo("PDF"), logo("RCP"), logo("E57"), logo("BCF"), logo("XLSX"),
  ],
};

const project = (title: string, image: string, text: string, location: string, area: string, sector: string, scope: string) => ({ title: `Sample project: ${title}`, image: img(image), text, location, area, sector, scope });
const note = "Working online with teams worldwide. Select a region to see the countries we serve.";

const architecturalBim = build({
  hero: {
    eyebrow: "Architectural BIM Services",
    title: "Architectural BIM Services for Clear, Buildable 3D Models and Drawings",
    text: "We turn your sketches, CAD files, and markups into organized Revit models that are ready to use. Our modelers support architects, developers, and builders from the first concept to the construction set, so walls, floors, openings, and finishes stay in step in every view and on every sheet that leaves your office. You keep the native files and can edit them at any time.\n\nYou decide how much you hand over. Send one drawing set for a busy week, or let us carry the model through all design stages. Each delivery follows your template, your naming, and the level of detail we agreed on, and it is checked by a second person before you receive it. Questions are answered the same day, by someone who knows your model.",
    inputsLabel: "We work from whatever you have",
    inputs: ["Sketches", "2D CAD drawings", "Revit files", "Point clouds", "PDFs", "Site photos", "Old paper plans"],
    image: img("arch-building"),
  },
  clients,
  intro: {
    title: "One Architectural Model From Concept to Construction",
    text: "A good architectural model saves time at every later step. Plans, sections, and elevations come from the same source, so a moved wall is moved everywhere and nobody has to update six sheets by hand.\n\nWe model houses, apartment blocks, offices, schools, and public buildings. You can send hand sketches, old PDFs, DWG files, or a scan of the existing building. We tell you early if something is missing, then build a clean 3D model your team can open and continue without repairs.\n\nOur work is done online, with one contact person for your project. You see the model while it grows, comment on it, and approve each stage before we move to the next one.",
    image: img("arch-section"),
  },
  offerings: {
    label: "What we do",
    title: "Architectural BIM and 3D Modeling Services for Every Part of Your Project",
    items: [
      { icon: "cube", title: "Architectural 3D Modeling", text: "Complete building models with walls, floors, roofs, stairs, doors, and windows. Levels and grids are set up first, so every later drawing lines up. The result is easy to read for clients and precise enough for your consultants.", href: "/services/architectural-3d-modeling-services", image: "" },
      { icon: "ruler", title: "CAD and PDF to Revit Model Conversion Services", text: "Flat drawings become a working Revit model. We check dimensions while we model and list every point where plans and sections do not agree, so you can decide.", href: "/services/cad-to-bim-conversion", image: "" },
      { icon: "pencil", title: "Architectural Detailing", text: "Wall sections, stair details, window heads, and junctions drawn at the scale your builder needs. Each detail is linked to the model, so the references on your sheets stay correct when the design changes.", href: "", image: "" },
      { icon: "users", title: "BIM Support for Your Design Team in Busy Periods", text: "Add modelers for a deadline without hiring. We work in your template and your shared environment, and we report progress every day until the set is issued.", href: "", image: "" },
      { icon: "layers", title: "Coordinated Building Models", text: "Architecture, structure, and services are brought together and compared before drawings go out. You receive a short list of real conflicts with views and locations, not thousands of automatic results.", href: "", image: "" },
      { icon: "grid", title: "Drawing Sets From the Model", text: "Plans, sections, elevations, and schedules placed on your sheets with your line weights and title block. When the model changes, the set follows it.", href: "/services/architectural-drawing-documentation", image: "" },
      { icon: "list", title: "Models for Each Design Stage", text: "Every stage needs a different amount of detail. Early on, simple volumes and areas are enough to compare options. During design development we add real wall types, openings, and levels. For the construction set we complete assemblies, tags, and schedules. We agree on this step by step, so you never pay for detail that nobody will use, and you never wait for detail that the next meeting needs.", href: "", image: "" },
      { icon: "settings", title: "Custom Revit Families", text: "Doors, windows, furniture, lighting, and equipment built as clean parametric families. Sizes and materials can be changed from one list. File size stays small, so your project opens quickly even with hundreds of copies. We name the parameters to match your standard, test each family in a live project, and send a short note that explains how to use it.", href: "", image: "" },
      { icon: "clipboard", title: "Permit and Submission Drawings", text: "Drawing sets prepared for your local submission, based on the requirements you or your local architect provide. We complete area tables, accessibility notes, door and window schedules, and code plans in the format your authority expects. Your licensed professional reviews and signs the set, and we make the requested corrections quickly, so the next round is complete.", href: "", image: "" },
    ],
  },
  banner: { title: "Have a Project Ready for Modeling?", text: "Send us your drawings, sketches, or CAD files. We confirm the scope, the level of detail, and the timeline, then send a clear quote within 24 hours." },
  detail: {
    label: "Revit BIM design",
    title: "Revit Models Your Own Team Can Keep Using",
    html:
      p("A model is only useful if the next person understands it. We build every Revit file with a simple structure: clear levels, named views, sorted families, and worksets that make sense. Your team can open the file on the first day and find what they are looking for without asking us, and without cleaning up behind someone else.", "We take care of the technical setup, so your designers can stay with the design. That normally covers:") +
      ul("Project levels, grids, and shared coordinates", "View templates, sheets, and title blocks", "Wall, floor, and roof types that match your details") +
      p("Before we start, we agree on the purpose of the model and write it down on one page. It states which elements are included, how detailed they are, which standard we follow, and what you will receive at the end. This page avoids long discussions later and keeps the price fixed.", "When you need more than the model, we can also prepare:") +
      ul("Construction documents and detail sheets", "Quantities for your cost estimate", "Views and images for tenders and client meetings") +
      p("If your client or your country asks for a named standard, such as <a href=\"https://www.iso.org/standard/68078.html\" target=\"_blank\">ISO 19650</a>, tell us at the beginning. We follow the naming, status codes, and exchange steps from the first file, which is much easier than changing a finished model."),
  },
  second: {
    title: "3D Architectural Modeling That Fits the Way You Design",
    html: p(
      "Some offices need a light model for early studies. Others need a full set for tender. We adapt to both. At the start you tell us who will open the model and what they must decide with it, and we plan the level of detail around that answer. This keeps the file fast, the price fair, and the meetings short, because everybody looks at information that is complete enough for the decision in front of them.",
      "You can follow the work at any time. We share screenshots, a web view, or the Revit file itself, and we collect your comments in one list. Every comment gets an answer and a date, so nothing is lost between two versions. If the design takes a new direction, we tell you what the change means for time and cost first.",
    ),
    image: img("arch-night"),
  },
  process: {
    label: "How it works",
    title: "Our Step-by-Step Architectural Modeling Process, From First File to Handover",
    text: "Four clear steps take your project from loose files to a finished model. You approve each one, so there are no surprises at the end.",
    image: img("arch-plan"),
    steps: [
      { title: "Review of Your Files and Goals", text: "We read your drawings, list open questions, and agree on scope and detail." },
      { title: "Building the 3D Model", text: "We set up levels and grids, then model the building floor by floor in Revit. You receive regular views, so your comments arrive while changes are still quick and easy to make, not at the end." },
      { title: "Review Together", text: "You check the model in 3D. We collect all comments in one list and work through them before any sheets are produced." },
      { title: "Drawings and Handover", text: "We complete sheets, schedules, and exports, run a last check, and send the full package." },
    ],
    note: "A fixed process means fewer corrections and a reliable delivery date. If your project needs a different order, for example early permit drawings, we plan the steps around it.",
  },
  detailing: {
    label: "Detailing & deliverables",
    title: "Why Good Architectural Detailing Matters on Site",
    html: p(
      "Most questions on site start at the places where two materials meet. A window head, a roof edge, or a stair landing can look fine in a small plan and still be impossible to build. Clear details answer these questions before the builder has to ask them, and before work stops.",
      "We develop details from the model, so sizes and levels are right from the beginning. Materials, fixings, and dimensions are shown in the order in which they are built. Your team reviews the first detail closely, and we carry that style through the whole set.",
      "With a complete detail set you can expect:",
    ),
    image: img("arch-detail"),
    points: ["Lower cost: fewer changes after the work has started.", "Better planning: builders see every layer, size, and connection before they order.", "Smoother work on site: crews find the answer on the sheet and do not have to wait."],
  },
  pair: {
    items: [
      { title: "Architectural 3D Models for Each Stage of Your Design", html: p("At the concept stage you need speed. We prepare simple massing models with areas and floor heights, so you can compare options in an afternoon and show your client something real. Nothing is over-detailed, and changes take minutes. If you prefer, we prepare two or three versions with the same views, so they can be compared fairly in the meeting.", "Later, the same model grows with the project. We add real wall build-ups, openings, ceilings, and finishes, then produce the views your consultants need. Because the model is never started again from zero, decisions from early meetings stay in place, and the team always works with one version of the building. You can stop after any stage and keep every file, and you can return months later without losing anything.") },
      { title: "Architectural Detail Sets You Can Hand to the Builder", html: p("A detail set should be easy to read on a phone in the rain. We keep sheets clear, use the same symbols everywhere, and place every detail where the builder expects it. Plans point to sections, and sections point to details, so nobody has to search. Notes are short, and they are written in the words people use on site.", "We draw wall sections, roof edges, door and window schedules, stair and railing details, bathroom layouts, and floor finishes. Each sheet is compared with the model and with the structural drawings before it goes out. If a detail depends on a product you have not chosen yet, we mark it clearly and leave room for it, so your set can be issued on time. Later additions are marked as a revision with a date and a short description.") },
    ],
  },
  industries: {
    label: "Sectors",
    title: "Building Types We Model for Architects",
    text: "Every building type has its own rules. Homes need quick variations, hospitals need dense service zones, and older buildings need patience with walls that are never straight. Our modelers have a checklist for each type, so the right rooms, clearances, and schedules are included from the first version. Tell us what you are planning, and we show you how we would set it up.",
    items: [{ icon: "building", title: "Commercial Buildings" }, { icon: "clipboard", title: "Schools and Universities" }, { icon: "bank", title: "Historic Buildings" }, { icon: "key", title: "Hotels and Resorts" }, { icon: "home", title: "Residential Buildings" }, { icon: "compare", title: "Stations and Airports" }],
  },
  projects: {
    label: "Projects",
    title: "Architectural BIM Project Examples, From Small Homes to Large Buildings",
    items: [
      project("Apartment Building Model", "arch-building", "Example entry. An eight-storey apartment building modeled in Revit from the architect's DWG floor plans, with typical floors and facade types.", "Toronto, Canada", "110,000 sq. ft.", "Residential", "LOD 300 model"),
      project("Hotel Drawing Set", "massing", "Example entry. A five-storey hotel taken from concept sketches to a full set of plans, sections, elevations, and door schedules in one Revit file.", "Manchester, UK", "150,000 sq. ft.", "Hospitality", "Model and sheets"),
      project("Clinic Extension", "arch-section", "Example entry. A new wing joined to an existing clinic. The old building was modeled from a scan, so floor levels and openings meet correctly at the connection between both parts. Doors and corridors were checked for beds.", "Hamburg, Germany", "96,000 sq. ft.", "Healthcare", "Scan and design model"),
      project("Office Interior Fit-Out", "interior", "Example entry. Partitions, ceilings, and joinery for three office floors, with finish schedules and images for approval by the tenant.", "Dubai, UAE", "75,000 sq. ft.", "Commercial", "Interior model"),
    ],
  },
  reviews: { title: "What Clients Say About Our Architectural BIM Services" },
  coverage: {
    title: "Why Choose Us for Your Architectural BIM Project",
    html:
      p("You get a small, steady team instead of a ticket number. The same people who start your model also finish it, so they know your design, your standards, and the decisions behind them. You can reach them directly by email or phone, and you receive an answer the same day. If something will take longer than planned, we tell you at once and explain the options, so you can adjust your own schedule.", "We work online, so your location is not a limit. Files, comments, and calls are handled with the tools your office already uses. Our clients include:") + ul("Architects and interior designers", "Developers, builders, and contractors"),
    note,
    endHtml: p("Is your country not on the list? Ask us. We adapt units, sheet sizes, and drawing standards to the place where you build."),
  },
  faqs: {
    label: "FAQ",
    title: "Frequently Asked Questions About Architectural BIM",
    items: [
      { question: "What is architectural BIM, and why should I use it?", answer: "BIM stands for Building Information Modeling. Instead of drawing lines on separate sheets, we build one digital model of the building. Every wall, door, and floor is an object with a size, a material, and a position. Plans, sections, and schedules are views of that model, so they always agree with each other. You see problems earlier, you spend less time on repeated drawing work, and you can show your client the building in 3D at any point of the project, without preparing extra drawings for the meeting." },
      { question: "Why is a BIM model better than separate CAD drawings?", answer: "In CAD you change each drawing by hand. In a BIM model you change the building once, and all drawings follow. This saves time and removes many small mistakes." },
      { question: "Which services do architects order most often?", answer: "New models from CAD or PDF files, drawing sets, Revit families, and extra help for a deadline." },
      { question: "Which software do you use?", answer: "Mainly Autodesk Revit, with AutoCAD for drawings and Navisworks for coordination. We can match the version your team uses." },
      { question: "How does BIM help architects and engineers work together?", answer: "Both sides see the same building. Beams, ducts, and ceilings can be compared in 3D before anything is drawn on a sheet." },
      { question: "How much do architectural BIM services cost?", answer: "It depends on the size of the building, the level of detail, and the files you have. Send us your drawings and you receive a fixed quote within 24 hours." },
    ],
  },
  articles: { title: "Related Architectural Articles" },
  closing: {
    title: "Get a Quote for Your Architectural BIM and 3D Modeling Project",
    text: "Tell us what you are planning and when you need it. We look at your files, ask the questions that matter, and send a clear quote with scope, level of detail, price, and delivery date. There is no obligation, and your files are only opened by the people who prepare the quote.\n\nIf you are not sure what you need, describe the problem in your own words. We will suggest the smallest package that solves it. Many clients begin with one floor or one drawing set to see how we work, and then continue with the rest of the building once they are happy with the result.",
  },
});

const structuralBim = build({
  hero: {
    eyebrow: "Structural BIM Services",
    title: "Structural BIM Services for Concrete and Steel Buildings: 3D Models, Detailing, Drawings, and Full Coordination",
    text: "We model structures for engineers, contractors, and fabricators who need reliable information early. Foundations, columns, beams, slabs, and connections are built in Revit from your calculations and markups, then checked against architecture and services. You receive a model that can be measured and coordinated.",
    inputsLabel: "We work from whatever you have",
    inputs: ["Structural drawings", "2D CAD files", "Engineer's markups", "PDFs", "Point clouds", "Analysis models", "Revit files"],
    image: img("concrete-frame"),
  },
  clients,
  intro: {
    title: "Structural Models That Match Your Calculations",
    text: "The structure decides almost everything else in a building, so it has to be right. We take your design drawings and sizes and place every member at its true position and level. Where two drawings do not agree, we do not guess. We mark the point, send you a short question, and continue with the parts that are clear.\n\nOur models cover concrete, steel, timber, and mixed structures. They can be simple frames for early coordination or detailed models with openings, upstands, and embedded parts for construction. You choose the depth for each area, and we write it down before the work begins, so everybody knows what is included.\n\nResponsibility for the design stays with your engineer. Our job is to show that design clearly, completely, and in a form that everyone on the project can use. You keep the native files and can edit them whenever you like.",
    image: img("steel-frame"),
  },
  offerings: {
    label: "What we do",
    title: "Structural BIM Services for Engineers, Contractors, and Fabricators",
    text: "Choose a single task or hand over the full structural package. Each service can be ordered alone, and every delivery is checked against your drawings by a second modeler. We agree on formats and standards before work begins, so the files fit into your project from day one.",
    items: [
      { icon: "cube", title: "3D Structural Modeling", text: "Foundations, columns, beams, slabs, and walls modeled with correct sizes and levels, ready for drawings and coordination.", href: "", image: "" },
      { icon: "search", title: "Structural Clash Checks", text: "We compare the structure with ducts, pipes, and ceilings and report the conflicts that need a decision, with views and locations.", href: "/services/bim-coordination", image: "" },
      { icon: "list", title: "Quantities From the Model", text: "Concrete volumes, steel weights, and formwork areas listed by level and type, so your estimate rests on real numbers.", href: "", image: "" },
      { icon: "clipboard", title: "Structural Shop Drawings", text: "Drawings for fabrication and site, with dimensions, marks, and parts lists. Each sheet is compared with the model first.", href: "/services/shop-drawings-details", image: "" },
      { icon: "layers", title: "Rebar Modeling and Detailing", text: "Bars, laps, and links placed in 3D, with bending schedules. Crowded areas become visible before the steel is cut.", href: "", image: "" },
      { icon: "wrench", title: "Steel Connection Details", text: "Base plates, splices, and beam connections drawn from your engineer's design, with bolts, welds, and plate sizes shown.", href: "/services/tekla-bim-services", image: "" },
      { icon: "ruler", title: "CAD to Structural BIM", text: "Existing DWG or PDF drawings turned into a structural Revit model, with a list of every point that needs to be confirmed.", href: "/services/cad-to-bim-conversion", image: "" },
      { icon: "grid", title: "Framing Plans and Sheets", text: "Foundation plans, framing plans, sections, and column schedules set up with your title block, symbols, and line weights.", href: "", image: "" },
      { icon: "eye", title: "As-Built Structural Models", text: "Existing frames modeled from scans or old drawings, so extensions and repairs are planned around what is really there.", href: "/services/as-built-bim-modeling", image: "" },
    ],
  },
  helper: { title: "Not Sure Which Service Your Project Needs?", text: "Send us your structural drawings, CAD files, or a short description. We look at what you have, explain which option fits, and send a detailed quote within 24 hours. You only pay for the parts you need, and you can add more later." },
  detail: {
    label: "Revit structural modeling",
    title: "Revit Structural Models Made for Real Construction",
    html:
      p("A structural model is used by many people. The engineer checks sizes, the architect looks at ceiling heights, and the contractor plans pours and deliveries. We build the model so that each of them finds what they need: members carry clear marks, levels follow the site datum, and openings are modeled instead of drawn on top as lines.", "A typical package includes:") +
      ul("Foundations, columns, beams, slabs, walls, and stairs", "Framing plans, sections, and column schedules", "Openings coordinated with ducts, pipes, and cable routes", "Quantities sorted by level, type, and material") +
      p("We start with a small area and send it to you for approval. Once the detail, the naming, and the look of the sheets are confirmed, the rest of the building follows the same pattern. This one step avoids most corrections at the end.", "Changes are part of every structure. When a beam size or a column position changes, we update the model, mark the affected sheets, and send a short list of what is different. Nobody has to compare two plans line by line, and your site team always knows which version is the latest one. Older versions are kept, so every decision can be checked later if a question comes up on site."),
  },
  second: {
    title: "What You Gain From a Structural BIM Model",
    html:
      p("The earlier the structure is in 3D, the cheaper it is to change. A conflict between a beam and a duct costs minutes in the model and days on site. These are the results our clients notice first:") +
      ul("<strong>Reliable drawings:</strong> plans, sections, and schedules come from the same model, so sizes and levels agree on every sheet and questions from site become rare. Your engineer spends less time on review.", "<strong>Lower cost:</strong> conflicts are solved before concrete is poured or steel is cut, when a change is still cheap.", "<strong>Faster work:</strong> repeated floors and typical details are modeled once and reused, which gives your engineers more time for the parts that are truly difficult.", "<strong>Better teamwork:</strong> architects, engineers, and contractors look at the same building and talk about the same point.") +
      p("You can begin with one floor. If it helps your team, we continue with the rest of the structure."),
    image: img("steel-connection"),
  },
  process: {
    label: "How it works",
    title: "Our Structural BIM Process, One Clear Step at a Time",
    text: "Structures leave little room for guessing, so our process is simple and strict. You know what happens next, who checks it, and when the files arrive. Open questions are sent to you in one list, never in scattered messages.",
    image: img("rebar"),
    steps: [
      { title: "File Review", text: "We read your drawings and calculations, compare them, and list what is missing or unclear. You answer once, and we begin." },
      { title: "Model Setup", text: "Grids, levels, materials, and member types are created first. A small test area is sent to you, so the standard is settled early." },
      { title: "Modeling and Checks", text: "The full structure is modeled and compared with architecture and services. A second modeler checks sizes, levels, and marks." },
      { title: "Drawings and Handover", text: "Sheets, schedules, and exports are completed and sent in your formats." },
    ],
    note: "Every delivery comes with a short list of changes and open points, so your engineer can review it quickly.",
  },
  detailing: {
    label: "Detailing & deliverables",
    title: "Structural Detailing and Shop Drawings for Steel and Concrete",
    html: p(
      "Fabricators and site crews need drawings that leave no room for opinion. We prepare them from the approved model and your engineer's details. Dimensions, marks, bolt sizes, and bar lists are complete, and each sheet shows only what that trade needs, at a scale that can be read without zooming in. Nothing is left for the workshop to guess or calculate.",
      "Before a package goes out, we check it against the latest structural set and note the revision on every sheet. If something in the design cannot be built as drawn, we tell you before the drawing is issued, and we suggest what could be changed. You decide, we update the model, and the same correction appears on every sheet that shows this part of the structure.",
      "A structural drawing package can include:",
    ),
    image: img("steel-sheet"),
    points: ["Steel assembly and part drawings with weld and bolt information.", "Reinforcement drawings with bar marks, laps, and bending schedules.", "Anchor bolt plans and erection plans, with marks that match the delivered parts and the parts lists."],
  },
  banner: { title: "Have a Structural Project Ready for Modeling?", text: "Send your structural drawings, CAD files, or markups. We confirm scope, level of detail, and timeline, then reply with a clear quote within 24 hours." },
  pair: {
    items: [
      { title: "Structural BIM Services for Engineers and Design Offices", html: p("Your engineers should calculate, not redraw. We turn markups into models and sheets, follow your office standard, and keep a clean record of each revision. You can send work in the evening and often review the result the next morning, which helps when several deadlines fall into the same week.") },
      { title: "Structural BIM Services for Contractors and Fabricators", html: p("You need to know what arrives, where it goes, and whether it fits. We supply models with clear marks, quantities by pour or delivery, and drawings your crew can follow. Conflicts with other trades are reported early, so they can be solved before they stop the work.") },
    ],
  },
  industries: {
    label: "Sectors",
    title: "Structures We Model Most Often",
    text: "A parking garage and a hospital have little in common except gravity. Spans, loads, vibration, and service openings are different each time. We prepare the model around the questions that are typical for each building type, and we ask for missing information at the start, not at the end. If your project is unusual, send it anyway. We will tell you honestly whether we are the right team.",
    items: [{ icon: "building", title: "Office and Retail Buildings" }, { icon: "factory", title: "Industrial Plants" }, { icon: "home", title: "Residential Towers" }, { icon: "shield", title: "Hospitals and Clinics" }, { icon: "layers", title: "Parking Structures" }, { icon: "bank", title: "Bridges and Public Works" }],
  },
  projects: {
    label: "Projects",
    title: "Structural BIM Project Examples",
    items: [
      project("Concrete Office Frame", "concrete-frame", "Example entry. A seven-storey concrete frame with a central core, modeled from the engineer's DWG drawings. Slab openings were coordinated with ducts and risers on each floor, and concrete volumes were listed for every pour.", "Chicago, USA", "140,000 sq. ft.", "Commercial", "Frame model and plans"),
      project("Steel Warehouse", "steel-frame", "Example entry. Portal frames, bracing, and roof steel for a distribution hall, with framing plans, connection details, and steel weights for the estimate. Dock openings were checked with the door supplier.", "Leeds, UK", "310,000 sq. ft.", "Industrial", "Model and detailing"),
      project("Parking Garage", "precast", "Example entry. A three-level parking structure with precast beams and ramps. Headroom was checked along every lane before the drawings were issued.", "Munich, Germany", "180,000 sq. ft.", "Infrastructure", "Precast model"),
      project("Bridge Deck Reinforcement", "rebar", "Example entry. Reinforcement for a concrete bridge deck modeled in 3D, with bending schedules and clear drawings for each pour.", "Oslo, Norway", "28,000 sq. ft.", "Infrastructure", "Rebar detailing"),
    ],
  },
  reviews: { title: "What Clients Say About Our Work" },
  coverage: {
    title: "Why Choose Us for Structural BIM Services",
    html:
      p("Deadlines in structural work are fixed, because the site does not wait. We plan your package backwards from the date you need it, tell you what we need and when, and report progress in short updates. You always speak with the person who knows your model, and you never have to explain the project twice.", "We work online with teams in many countries. Our clients include:") + ul("Structural and civil engineers", "Contractors, fabricators, and precasters"),
    note,
    endHtml: p("Is your country not on the list? Ask us. We adapt units, section tables, and drawing standards to your project."),
  },
  faqs: {
    label: "FAQ",
    title: "Frequently Asked Questions About Structural BIM",
    items: [
      { question: "What are structural BIM services?", answer: "We build the load-bearing parts of your building as a 3D model with real sizes, materials, and levels. From this model we produce plans, sections, schedules, and quantities. The model also shows conflicts with architecture and services, so they can be solved before construction begins. You can order the model alone, or together with drawings and quantities." },
      { question: "Do you design or calculate the structure?", answer: "No. Your engineer designs and signs the structure. We model and draw it." },
      { question: "Which software do you use for structural models?", answer: "Mostly Revit for buildings and Tekla Structures for steel and precast work, with Navisworks for coordination." },
      { question: "What level of detail can I order?", answer: "From a simple frame at LOD 200 to fabrication information at LOD 400. We agree on the level for each element." },
      { question: "Can you model reinforcement?", answer: "Yes. We model bars, laps, and links, and we prepare bending schedules from the model." },
      { question: "How long does a structural model take?", answer: "A small building takes a few days, a large frame several weeks. You receive a delivery date together with the quote." },
    ],
  },
  articles: { title: "Related Structural Articles" },
  closing: {
    title: "Tell Us About Your Structural BIM Project",
    text: "Share your drawings, your deadline, and the result you need. We check the files, list open questions, and send a quote with scope, level of detail, price, and delivery date. If a smaller package solves the problem, we will say so.\n\nYou can begin with a single floor or one set of shop drawings. This shows you how we work, how we communicate, and how clean our files are, before you trust us with the complete structure. When you are happy, we keep the same team and the same standard for the rest of the project.",
  },
});

const teklaBim = build({
  hero: {
    eyebrow: "Steel and precast detailing",
    title: "Tekla BIM Services for Steel Modeling, Detailing, and Fabrication Drawings",
    text: "We build Tekla models for steel and precast projects, with every plate, bolt, and weld in its place. Fabricators, erectors, and engineers use them to order material, prepare the workshop, and plan the work on site.\n\nYour engineer's design is our starting point. We model the frame, develop the connections from the approved details, and produce clear drawings with marks and parts lists. Each step is checked before the next one begins, so mistakes do not travel from the model to the workshop. You see the model as it grows, and you approve it before any drawing is released for fabrication. Changes are tracked by revision.",
    image: img("steel-frame"),
  },
  clients,
  intro: {
    title: "What Do Tekla BIM Services Cover?",
    text: "Tekla Structures is software for modeling buildings the way they are fabricated and assembled. A beam is not just a line. It has a profile, a grade, holes, cuts, and a mark that follows it to the site. We cover the full path, from the first frame to drawings and machine files.\n\nCompared with 2D detailing, the biggest difference is trust. Drawings, parts lists, and machine files are all taken from one model, so they cannot contradict each other. When the design changes, the affected drawings are found and updated, and nothing is left behind.",
    image: img("steel-truss"),
  },
  levels: {
    label: "Levels of development",
    title: "Choose the Level of Detail Your Steel Project Needs",
    text: "Not every project needs every bolt. We agree on the LOD for each part of the structure first, so you receive the information you will really use and do not pay for the rest.",
    image: img("steel-sheet"),
    items: [
      { name: "LOD 300", title: "Frame model for design and coordination", text: "Members with the right profile, position, and level, ready to be checked with other trades." },
      { name: "LOD 350", title: "Coordinated model with connection zones", text: "Plates, gussets, and supports are added where steel meets other parts of the building. Contractors can see early whether there is room for services, openings, and access during assembly." },
      { name: "LOD 400", title: "Fabrication model for the steel workshop", text: "Every bolt, hole, cut, and weld is modeled. Drawings, lists, and machine files are produced from it." },
      { name: "LOD 500", title: "Verified record of the finished steel", text: "The model is updated with confirmed changes from site. Owners keep it for maintenance, inspections, and later extensions of the structure." },
    ],
  },
  offerings: {
    label: "What we do",
    title: "Our Tekla BIM Services",
    text: "From the first anchor bolt to the last handrail, these services cover the modeling and detailing work around a steel or precast structure. Order one of them, or combine several into a complete package. You have one contact person for everything, and all drawings come from the same model.",
    items: [
      { icon: "", href: "", image: img("steel-frame"), title: "Structural Steel Modeling", text: "Main frames, secondary steel, and bracing modeled from your engineer's drawings. Levels, grids, and profiles are confirmed before the connections are added, which keeps later changes small and the model clean." },
      { icon: "", href: "", image: img("steel-connection"), title: "Steel Detailing", text: "Connections, cuts, holes, and welds developed from the approved design. We follow your workshop's standards for bolts, plates, and edge distances, and we keep the number of different parts as low as possible." },
      { icon: "", href: "", image: img("steel-sheet"), title: "Steel Shop Drawings", text: "Clear drawings for the workshop, with dimensions, weld symbols, material, and revision marks. Each sheet is checked against the model, and parts lists are included on every drawing." },
      { icon: "", href: "", image: img("steel-part"), title: "Fabrication Drawings", text: "Everything your workshop needs to cut, drill, and weld. Parts are numbered in a simple system, and repeated parts share one drawing, so setup time at the machine stays short and mistakes are easy to spot." },
      { icon: "", href: "", image: img("steel-ga"), title: "General Arrangement Drawings for Site and Office", text: "Plans, elevations, and sections that show the whole structure at a glance. Grids, levels, member marks, and main dimensions are easy to find, so the engineer can approve the layout and the erection crew can plan the order of assembly. We add the weights of heavy parts and the position of temporary supports where your engineer asks for them. We prepare one sheet for each level and each main frame, plus a 3D overview that shows how everything fits together." },
      { icon: "", href: "", image: img("steel-truss"), title: "Assembly Drawings", text: "Each welded assembly is shown with its main part, its fittings, and its weight. The fitter sees the position of every plate and the size of every weld, and the crane operator knows the load before lifting." },
      { icon: "", href: "", image: img("steel-plate"), title: "Single-Part Drawings", text: "One drawing for each plate, angle, or beam, with holes, cuts, and material grade. Sizes are measured from one corner, so the operator can set up the part quickly. Machine files such as DSTV or DXF can be supplied together with the drawings." },
      { icon: "", href: "", image: img("steel-connection"), title: "Connection Detailing", text: "Bolted and welded connections modeled from the forces and details your engineer provides. Base plates, splices, moment connections, and bracing nodes are checked for bolt access and tool clearance, so the parts can really be assembled in the space that is available on site. Similar nodes are grouped, so you approve one typical detail and not twenty." },
      { icon: "", href: "", image: img("steel-stair"), title: "Stairs, Railings, and Platforms", text: "The small steel that takes the most time. We model stairs, ladders, handrails, gratings, and equipment supports, and we check step heights and headroom before drawings are made." },
      { icon: "", href: "", image: img("rebar"), title: "Rebar Detailing", text: "Reinforcement for foundations, walls, and slabs modeled in 3D, with bar marks, laps, and bending schedules. Crowded areas are visible early and can be solved with your engineer, before the steel is ordered and bent." },
      { icon: "", href: "", image: img("precast"), title: "Precast Concrete Modeling", text: "Panels, beams, columns, and stairs with lifting points, embedded plates, and reinforcement. We prepare piece drawings, layout plans, and quantities for production." },
    ],
  },
  helper: { title: "Not Sure Which Service Your Project Needs?", text: "Send us your drawings or a short description. We look at the project, recommend the right package, and reply with a quote within 24 hours." },
  industries: {
    label: "Industries",
    title: "Industries That Use Our Tekla Models",
    items: [{ icon: "building", title: "Offices and Commercial Buildings" }, { icon: "factory", title: "Factories and Industrial Halls" }, { icon: "droplet", title: "Oil, Gas, and Energy Projects" }, { icon: "grid", title: "Data Centers" }, { icon: "folder", title: "Warehouses and Distribution Centers" }, { icon: "bank", title: "Bridges and Public Structures" }],
  },
  banner: { title: "Have a Project Ready for Modeling?", text: "Send us your structural drawings, sketches, or CAD files. We confirm the scope, the level of detail, and the timeline, then send a clear quote within 24 hours." },
  benefits: {
    title: "Why Choose Us for Tekla Detailing?",
    text: "A steel detailer works between the engineer, the workshop, and the site. All three need answers, and all three need them quickly. We keep that line open. You have one person who knows your model, reads your emails, and explains what is happening in plain words. We ask questions early, put them in one list, and never hide a problem until the last week. When the design changes, we tell you which parts are affected before you spend money on them. You can use us for one building or a whole season.",
    items: [
      { title: "Modelers Who Understand Steel", text: "Our team thinks about how a part is cut, drilled, lifted, and bolted. We check tool access, erection order, and transport sizes while we model. This practical view keeps beautiful connections that nobody can build out of your drawings, and it saves your workshop from expensive surprises." },
      { title: "Models That Are Ready for the Workshop, Not Only for Meetings", text: "Every part has a mark, a grade, and a weight. Drawings, bolt lists, and machine files are created from the same model, in the formats your equipment reads. We test the export with you on a small batch first, so your workshop knows that the files will work before production starts." },
      { title: "Two People Check Every Package", text: "The person who draws a sheet is never the only one who checks it. A second detailer compares dimensions, marks, and revisions with the approved design. You receive a short report with open points, so your own review is quick and focused on the decisions that are really yours to make." },
      { title: "Support That Grows With Your Workload", text: "Some months bring one staircase, and others bring three halls. We add or release detailers as your schedule changes. You keep the same contact person and the same standard, whether you need a few sheets or a full team. There is no long contract. We agree on a price for each package, or on a fixed number of hours per month if you prefer to plan ahead. Either way, you always know what has been done and what comes next." },
    ],
  },
  improvements: {
    title: "How a Tekla Model Helps Design, Workshop, and Site Work as One Team",
    text: "The value of a Tekla model is not the picture on the screen. It is the fact that everyone, from the engineer to the crane crew, works with the same numbers and the same part marks.\n\nWithout a shared model, each team keeps its own lists and its own version of the truth. A change in one place is easily missed in another. With one model, a change is made once, and the drawings, lists, and files that depend on it are updated with it.",
    items: [
      { icon: "users", title: "Design Questions Are Answered Before Steel Is Ordered", text: "Engineers and architects can walk through the frame and see how it meets floors, walls, and services. Low beams, missing supports, and narrow passages are easy to find in 3D. Decisions are made in a short online meeting, with the model on the screen, and not weeks later on site.\n\nAfter each meeting we update the model and send a list of decisions, so everyone has the same record." },
      { icon: "settings", title: "The Workshop Receives Complete and Exact Information", text: "Cutting lists, hole positions, and weld sizes come straight from the model. Nobody has to type them again. Machines receive files they can read, and the people on the floor receive drawings that show the same part in the same way every time." },
      { icon: "wrench", title: "Fewer Corrections and Less Waiting on Site", text: "Bolts fit because both sides of the connection were modeled together. Clashes with pipes, ducts, and concrete are solved early. The crew spends its time on assembly, not on drilling, cutting, and calling the office." },
      { icon: "compare", title: "Engineers, Fabricators, and Erectors Share One Picture", text: "Each team can open the model in a free viewer and look up a part by its mark. Status, revision, and delivery can be shown with colors. Questions become shorter, because everyone can point at the same beam, and misunderstandings between office and site become rare." },
    ],
  },
  coverage: {
    title: "Tekla Detailing for Steel Projects Worldwide",
    html: p("We work online with fabricators and engineers in many countries. Section tables, bolt grades, and drawing standards are set up for the place where you build."),
    note,
    endHtml: p("Is your country not on the list? Ask us, we are happy to help.", "Distance does not slow the work down. We agree on fixed times for calls, share the model online, and answer questions in writing, so your team always has a clear record. Files are exchanged through your platform or ours."),
  },
  projects: {
    title: "Tekla and Structural Steel Project Examples",
    text: "These sample entries show how your own steel and precast projects will look on this page.",
    items: [
      project("Steel Frame for a Car Park", "steel-ga", "Example entry. A three-level steel car park modeled with braced frames, ramps, and edge protection, including framing plans and bolt lists.", "Rotterdam, Netherlands", "210,000 sq. ft.", "Infrastructure", "Model and GA drawings"),
      project("Stair Tower Package", "steel-stair", "Example entry. Stairs, landings, and railings for an industrial building, delivered with assembly drawings, single-part drawings, and machine files for the workshop.", "Houston, USA", "12,000 sq. ft.", "Industrial", "Shop drawings"),
      project("Distribution Warehouse Structure", "steel-frame", "Example entry. Portal frames, purlins, and bracing for a large warehouse. The model was coordinated with ducts, sprinklers, and dock equipment before fabrication drawings were released in four packages for the workshop. Weights were listed for each delivery.", "Lyon, France", "520,000 sq. ft.", "Warehouse", "LOD 350 to 400"),
      project("Long-Span Roof Trusses", "steel-truss", "Example entry. Trusses for a sports hall, with splices planned around transport lengths and lifting points. Assembly drawings show weights and the order in which the parts are welded and bolted.", "Melbourne, Australia", "85,000 sq. ft.", "Sports", "LOD 400 model"),
    ],
  },
  articles: { title: "Our Steel and BIM Articles", text: "Short, practical articles about modeling, drawing standards, and the daily work between design office, workshop, and site. We write them for people who order, check, or use technical drawings and want clear answers without long theory. New articles are added regularly." },
  faqs: {
    label: "FAQ",
    title: "Frequently Asked Questions About Tekla Services",
    items: [
      { question: "What are Tekla BIM services?", answer: "We model steel and precast structures in Tekla Structures and produce drawings, parts lists, and machine files from the model for the workshop and the site." },
      { question: "Do you prepare steel detailing drawings?", answer: "Yes. Assembly drawings, single-part drawings, general arrangements, and erection plans are all part of the service." },
      { question: "Can my workshop fabricate directly from your model?", answer: "Yes, at LOD 400 and after approval by your engineer. Drawings, lists, and machine files come from the same model." },
      { question: "Do you supply DSTV, NC, or DXF files?", answer: "Yes. Tell us which machines you use. We send a small test batch first, so you can confirm that the files work." },
      { question: "Can you start from 2D CAD drawings?", answer: "Yes. We model from DWG or PDF files and list every dimension that needs to be confirmed." },
      { question: "Can you use our Revit model?", answer: "Yes. We can import it as a reference or as a starting point and continue in Tekla Structures." },
      { question: "When is Tekla better than Revit?", answer: "Tekla is made for fabrication, with bolts, welds, and workshop drawings. Revit is stronger for the complete building with all disciplines." },
    ],
  },
  closing: {
    title: "Ready to Begin Your Tekla Modeling Project?",
    text: "Send us your design drawings, your deadline, and the drawings or files you need at the end. We check the information and reply with a clear scope, a fixed price, and a delivery date.\n\nYou can also begin with one frame or one staircase to see our work first.",
  },
});

const coverageEnd = (what: string) => p("Is your country not on the list? Ask us, we are happy to help.", `${what} can be done from anywhere. We share models online, hold short calls at fixed times, and write down every decision, so distance never becomes a problem. Units, sheet sizes, and drawing standards are set up for your country.`);

const architectural3d = build({
  hero: {
    eyebrow: "Architectural 3D Modeling Services",
    title: "Architectural 3D Modeling Services for Designs People Understand at Once",
    text: "We build accurate 3D models of homes, offices, and public buildings, so your clients, partners, and builders see the same design that you have in mind before construction begins.",
    points: ["Turn plans, sketches, and references into a clear 3D model", "Compare options and settle open questions before approval", "Use one model for client meetings, planning applications, marketing, and the construction drawings that follow"],
    inputsLabel: "We work from whatever you have",
    inputs: ["CAD drawings", "PDF plans", "Hand sketches", "Revit or SketchUp files", "Reference images", "Material lists"],
    image: img("arch-building"),
  },
  clients,
  intro: {
    title: "3D Modeling for Architects, Developers, and Builders",
    text: "Not everyone can read a floor plan, but everyone understands a building they can look at from all sides. We model your project in 3D with true sizes, real proportions, and the materials you have chosen. The result helps you explain the idea, test it, and find weak points while they are still easy to change.\n\nYou can use the model for design reviews, client approvals, planning applications, images, and walkthroughs. It can also become the base for construction drawings.",
  },
  detail: {
    title: "How a 3D Model Supports Your Project From First Idea to Building Site",
    html: p(
      "At the beginning, a simple model answers simple questions. How tall does the building feel from the street? Where does the sun reach the terrace? Does the entrance make sense? You can move volumes, change roof shapes, and compare options side by side. Decisions that would take several meetings with flat drawings are often made in one, because everybody is looking at the same thing.",
      "Later the model becomes more exact. Walls receive their real thickness, windows get frames, and rooms are furnished to show their size. Clients can walk through the building before it exists, and consultants can check ceiling heights, openings, and views. We keep the model clean and well organized, so it can be used for images, animations, or technical drawings without being built again.",
    ),
  },
  offerings: {
    title: "3D Modeling Services for Every Project Stage",
    text: "Choose the model that fits your next decision. Some projects need a quick volume study, others a detailed exterior, an interior with furniture, or a complete site. Each model can be ordered alone, and all of them can be combined later. Select a service to see what it includes and where it helps.",
    items: [
      { icon: "", title: "Exterior 3D Models", text: "The building as people will see it, with facade, roof, windows, balconies, and entrance. We model true proportions and materials, so the design can be judged from the street, from the garden, and from above. Suitable for client approval, planning applications, and later images.", href: "/services/3d-exterior-rendering-services", image: img("arch-building") },
      { icon: "", title: "Interior 3D Models", text: "Rooms with walls, ceilings, lighting, built-in furniture, and finishes. You can check space, views, and storage before anything is ordered, and compare two or three material options in the same room.", href: "/services/3d-interior-rendering-services", image: img("interior") },
      { icon: "", title: "Concept and Massing Models", text: "Simple volumes that show height, setbacks, and floor area. Ideal for early studies, because options can be changed in minutes and compared side by side, with areas listed for each one.", href: "", image: img("massing") },
      { icon: "", title: "Residential 3D Models", text: "Single houses, row houses, and apartment buildings with floor plans, facades, and outdoor areas. Buyers and owners understand the layout quickly, and changes are agreed before construction.", href: "", image: img("house") },
      { icon: "", title: "Commercial 3D Models", text: "Offices, shops, hotels, and mixed-use buildings. We show entrances, shop fronts, signs, and public areas, so tenants and investors can see how the building will work.", href: "", image: img("arch-night") },
      { icon: "", title: "Site and Landscape Models", text: "Terrain, roads, parking, trees, and neighboring buildings. The model shows how your project sits on its plot and how people arrive, move, and leave.", href: "", image: img("site") },
      { icon: "", title: "Models From 2D Drawings", text: "Plans, sections, and elevations turned into a 3D model. We compare the drawings while we work and report every point where they do not agree.", href: "/services/2d-to-3d-cad-conversion", image: img("arch-plan") },
    ],
  },
  reviews: { title: "What Clients Say About Our 3D Modeling Services" },
  industries: {
    title: "Who Uses Our Architectural 3D Models",
    text: "Our models help teams that have to explain, sell, or approve a building. We adjust the detail and the style to your audience, whether that is a homeowner, a planning office, or an investor.",
    items: [{ icon: "pencil", title: "Architecture and Design Offices" }, { icon: "home", title: "Home Builders" }, { icon: "key", title: "Real Estate Developers and Investors" }, { icon: "image", title: "Interior Designers" }, { icon: "helmet", title: "General Contractors and Builders" }, { icon: "grid", title: "Urban Planners" }],
  },
  helper: { title: "Not Sure Which Model You Need?", text: "Send us your drawings or a few sketches. We tell you which type of model fits your next step, explain what it shows and what it leaves out, and reply with a clear quote within 24 hours." },
  advantages: {
    title: "What You Gain From an Architectural 3D Model",
    points: ["A clear view of your design idea", "Easier talks with clients and partners", "Quick comparison of options and materials", "Fewer changes after construction has started", "Strong images for approvals, sales, and marketing"],
  },
  benefits: {
    title: "Why Choose Us for Architectural 3D Modeling?",
    items: [
      { icon: "users", title: "Modelers With Building Knowledge", text: "Our team reads architectural drawings every day. We notice a missing stair or a low ceiling and tell you before it becomes a problem." },
      { icon: "ruler", title: "True Sizes and Proportions", text: "We model from real dimensions, not by eye. Distances, heights, and areas can be measured in the model and trusted in meetings." },
      { icon: "clock", title: "Clear Dates and Quick Updates", text: "You receive a delivery date with the quote and see first views early. Comments are collected in one list and worked through step by step." },
      { icon: "folder", title: "Files You Can Keep Using", text: "Models are delivered in common formats with named layers and clean geometry, ready for images, animations, or construction drawings." },
      { icon: "shield", title: "Your Design Stays Private", text: "Files are only opened by the people who work on your project, and we are happy to sign an NDA before you share anything with us." },
    ],
  },
  process: {
    title: "Our 3D Modeling Process",
    steps: [
      { icon: "search", title: "File Review", text: "We check drawings and references and list open questions." },
      { icon: "layers", title: "Model Setup", text: "Levels, grids, and units are set, and the main volumes are built for a first look." },
      { icon: "cube", title: "Detailed Modeling", text: "Facade, openings, rooms, and materials are added. You comment on regular views." },
      { icon: "send", title: "Check and Delivery", text: "We compare the model with your drawings and send the agreed files." },
    ],
  },
  coverage: {
    title: "3D Modeling for Clients Around the World",
    html: p("Our team works online with architects, developers, and builders in many countries. All you need is an internet connection and the files you already have."),
    note,
    endHtml: coverageEnd("Architectural modeling"),
  },
  projects: {
    title: "Architectural 3D Modeling Project Examples",
    text: "These sample entries show how your own models will be presented here. Each one has room for a picture, a short description, and the four facts that visitors look for first: where it is, how large it is, what kind of building it is, and what was delivered.",
    items: [
      project("Apartment Building Exterior", "arch-building", "Example entry. A detailed exterior model with balconies, window frames, and three facade color options for the client's approval meeting.", "Toronto, Canada", "110,000 sq. ft.", "Residential", "Exterior model"),
      project("Hillside Family House", "house", "Example entry. A two-storey house with terrace and garden, modeled from hand sketches. The client compared two roof shapes before the permit drawings were started.", "Vienna, Austria", "3,800 sq. ft.", "Residential", "Concept to final model"),
      project("Mixed-Use City Block", "massing", "Example entry. A massing study for shops, offices, and homes on one plot. Five options were compared by height, floor area, and sunlight in the inner courtyard before one was developed further.", "London, UK", "260,000 sq. ft.", "Mixed use", "Massing study"),
      project("Open-Plan Office", "interior", "Example entry. An interior model with meeting rooms, lighting, and furniture, used to agree on the layout and the finishes with the tenant.", "Dubai, UAE", "18,000 sq. ft.", "Commercial", "Interior model"),
    ],
  },
  articles: { title: "Articles About 3D Modeling", text: "Practical reading for architects, developers, and builders. We write about preparing files, choosing the right level of detail, and using 3D models in meetings with clients and authorities." },
  closing: {
    title: "Get a Quote for Your 3D Model",
    text: "Send us your plans, sketches, or reference images and tell us what you need the model for. We reply with a suggestion, a fixed price, and a delivery date. If a simpler model is enough, we will tell you.",
  },
  faqs: {
    title: "Frequently Asked Questions About 3D Modeling",
    items: [
      { question: "What is architectural 3D modeling?", answer: "We build a digital version of your building with true sizes. You can turn it, walk through it, measure it, and use it for images, approvals, or drawings. It shows the idea long before the building exists, and it helps people without technical training to give useful feedback." },
      { question: "What do you need to start?", answer: "Floor plans are ideal. Elevations, sketches, photos, and material ideas help as well. If something is missing, we ask before we begin." },
      { question: "Which formats do you deliver?", answer: "Common formats are RVT, SKP, 3DS, FBX, OBJ, DWG, and IFC. Tell us which program you use." },
      { question: "Can you model an existing building?", answer: "Yes, from old drawings, measurements, photos, or a laser scan." },
      { question: "How many changes are included?", answer: "The number of review rounds is written in your quote. Small corrections within the agreed design are part of the work." },
      { question: "Can the model be used for rendered images?", answer: "Yes. We can prepare images and walkthroughs from the same model, or send it to your own visualizer." },
      { question: "How long does a 3D model take?", answer: "A simple house often takes a few days, a large building longer. You receive the delivery date with your quote." },
      { question: "Are my drawings kept confidential?", answer: "Yes. Files are only opened by the people on your project, and we can sign an NDA." },
    ],
  },
  start: {
    title: "Ready to See Your Next Building Design in Three Dimensions?",
    text: "Tell us about your building, your deadline, and the people you need to convince. We suggest the right kind of model, answer your questions, and send a clear quote within one working day.\n\nOne message with your plans is enough to begin.",
    image: img("arch-plan"),
  },
});

const mepBim = build({
  hero: {
    eyebrow: "",
    title: "MEP BIM Services for Coordinated Models and Clear Installation Drawings",
    text: "We model mechanical, electrical, plumbing, and fire protection systems in Revit, then check them against the building. Contractors and engineers receive models they can build from, at the level of detail the project needs.",
    points: ["Ducts, pipes, cable trays, and equipment in one model", "Conflicts found and solved before installation", "Shop drawings, sleeve plans, and as-built models for the workshop and the site team"],
    inputs: [],
    image: img("mep-systems"),
  },
  clients,
  intro: {
    title: "MEP Modeling by One Team",
    text: "Building services share the smallest spaces in a building. Ducts, pipes, trays, and sprinklers all want the same zone above the ceiling, and each trade plans its own route. We bring these routes together in one model, so your team can see the whole picture and decide what goes where.\n\nWe work for engineers, MEP contractors, and general contractors. You send design drawings, calculations, or markups, and we build the systems with real sizes, slopes, insulation, and access space. Every area is checked against structure and architecture. You receive a model that can be used for coordination, drawings, quantities, and prefabrication, with one contact person from the first question to the last delivery.",
  },
  second: {
    title: "What Does MEP BIM Include?",
    html: p(
      "MEP stands for mechanical, electrical, and plumbing. In BIM, these systems are not drawn as symbols on a plan. They are modeled in 3D with their true size and height, so it becomes clear whether they fit, and whether they can be reached later for repair.",
      "Our service covers modeling, coordination, and drawings. We can take over a single system, such as ductwork, or all systems of a building. During the work we check for conflicts, suggest better routes, and record each decision. The design itself stays with your engineer. At the end you receive layouts, sections, sleeve drawings, and schedules that your installers can follow, and a model that can be updated when the building is finished.",
    ),
  },
  detail: {
    title: "How an MEP Model Helps From Design to Handover",
    html:
      p(
        "During design, the model shows whether the planned systems fit into the building. Shafts, plant rooms, and ceiling zones are checked early, when moving a wall or a beam is still possible. Engineers can compare routes, keep the required slopes, and see how much space is left for other trades and for later maintenance.",
        "Before installation, the trades are coordinated together. We load all models into Navisworks, run the checks, and sort the results, so your meeting deals with real problems and not with thousands of small overlaps. Each conflict has a picture, a place, and a person who takes care of it. Your team opens the report, sees the place in the model, and decides. Read more about <a href=\"/services/mep-clash-detection-services\">clash detection</a> and <a href=\"/services/mep-coordination-services\">MEP coordination</a>.",
        "When the routes are approved, the same model produces the drawings. Installers receive layouts with heights and sizes, the concrete team receives sleeve positions, and the workshop receives spool drawings. After installation, confirmed changes are added, and the owner keeps an as-built model that shows what is behind the walls.",
      ),
  },
  offerings: {
    title: "MEP BIM Services for Every Building System",
    items: [
      { icon: "", title: "Mechanical BIM", text: "Supply and return ducts, air handling units, chilled water, and equipment connections. We model true sizes with insulation and hangers, keep access panels free, and prepare layouts your installers can follow.", href: "", image: img("mep-duct") },
      { icon: "", title: "Electrical BIM", text: "Cable trays, conduits, panels, lighting, and main equipment. Routes are planned with bending space and safe distance from pipes, and panel schedules can be taken from the model.", href: "", image: img("mep-electrical") },
      { icon: "", title: "Plumbing BIM", text: "Water supply, waste, and rainwater pipes with correct slopes and levels. Fixtures, pumps, and tanks are placed with the space they need for installation and later service.", href: "", image: img("mep-plumbing") },
      { icon: "", title: "Fire Protection BIM", text: "Sprinkler mains, branches, and heads placed from your approved design, checked against ceilings, lighting, beams, and ducts.", href: "", image: img("mep-fire") },
      { icon: "", title: "MEP Coordination", text: "All trades in one model, with clash checks, short reports, and updates after each meeting until the agreed areas are clear.", href: "/services/mep-coordination-services", image: img("mep-systems") },
      { icon: "", title: "MEP Revit Families", text: "Equipment, valves, and fittings as clean families with the right connectors and sizes, so systems connect properly in your project.", href: "", image: img("mep-unit") },
      { icon: "", title: "Shop and Spool Drawings", text: "Dimensioned layouts, sections, and spool sheets with parts lists for prefabrication and installation on site.", href: "/services/mep-shop-drawings", image: img("mep-sheet") },
      { icon: "", title: "MEP As-Built Models", text: "Existing or finished systems modeled from scans and site markups, as a reliable base for maintenance and renovation.", href: "/services/as-built-bim-modeling", image: img("mep-plant") },
    ],
  },
  reviews: { title: "What Clients Say About Our MEP and BIM Services" },
  industries: {
    title: "Buildings We Model MEP Systems For",
    text: "A hotel repeats the same bathroom two hundred times. A hospital hardly repeats anything. We adapt the modeling order, the level of detail, and the checks to the building you are working on, whatever its size may be.",
    items: [{ icon: "building", title: "Offices and Commercial Buildings" }, { icon: "clipboard", title: "Schools and Universities" }, { icon: "key", title: "Hotels and Resorts" }, { icon: "folder", title: "Retail and Mixed-Use Buildings" }, { icon: "home", title: "Apartments and Residential Towers" }, { icon: "shield", title: "Hospitals and Clinics" }],
  },
  helper: { title: "Not Sure Which MEP Service You Need?", text: "Send us your drawings or your current model. We look at the systems, suggest a sensible scope and level of detail, and send you a clear quote within 24 hours." },
  advantages: {
    title: "What You Gain From MEP BIM",
    points: ["Models and drawings that are easy to read, with real sizes and heights", "Conflicts between trades solved in Revit and Navisworks, not on site", "Shorter coordination meetings with a clear list of decisions", "Sleeves and openings planned before concrete is poured", "Work that follows the BIM standard and templates of your project", "Quantities for pipes, ducts, and trays taken straight from the model", "Spool drawings and lists that support prefabrication in the workshop"],
  },
  benefits: {
    title: "Why Choose Us for Your MEP BIM Project?",
    items: [
      { icon: "users", title: "A Team That Knows the Trades", text: "Our modelers know how ducts are hung, how pipes are sloped, and how much room a valve needs. The model shows systems that can be installed." },
      { icon: "settings", title: "The Right Software for the Job", text: "We model in Revit, coordinate in Navisworks, and prepare drawings in AutoCAD when your project asks for DWG files." },
      { icon: "clock", title: "Saves Time and Cost on Site", text: "Problems are found while they are still lines on a screen. This means less rework, fewer delays, and better use of your crew." },
      { icon: "zap", title: "Quick Answers", text: "You have one contact person who knows your systems. Questions are answered the same day, and urgent areas can be moved to the front." },
      { icon: "check", title: "Agreed Detail and Private Files", text: "We set the LOD for each system before we start, and we can sign an NDA, so your drawings stay between us and your team." },
    ],
  },
  process: {
    title: "Our MEP Modeling Process",
    steps: [
      { icon: "search", title: "Review of Your Project Files", text: "We read design drawings, schedules, and specifications, then send one list with all open questions." },
      { icon: "layers", title: "Model Setup and Standards", text: "Levels, systems, colors, and families are prepared, and the detail for each system is agreed with you." },
      { icon: "cube", title: "Modeling of All Systems", text: "Main routes come first, branches follow. We keep space for insulation, hangers, and access." },
      { icon: "compare", title: "Clash Checks With Other Trades", text: "Models are combined and compared. Conflicts are sorted, discussed, and closed one after another." },
      { icon: "send", title: "Final Review and Handover", text: "We check drawings and schedules, then send the model and all agreed files in one package." },
    ],
  },
  coverage: {
    title: "MEP BIM for Projects in Many Countries",
    html: p("We support engineers and contractors online, wherever the building stands. Codes, units, and symbols are set up for your country, based on the design your engineer provides for the project."),
    note,
    endHtml: coverageEnd("MEP modeling"),
  },
  projects: {
    title: "MEP BIM Project Examples",
    text: "These sample entries show how your own MEP projects will look here. Each card has room for a picture, a short text, and four quick facts about the place, the size, the type of building, and the work that was done.",
    items: [
      project("Hospital Ceiling Zones", "mep-systems", "Example entry. Ducts, pipes, medical gas, and trays coordinated above the ceilings of a treatment floor, with a weekly clash report.", "London, UK", "180,000 sq. ft.", "Healthcare", "MEP coordination"),
      project("Office Air Distribution", "mep-duct", "Example entry. Supply and return ductwork for eight office floors, modeled with insulation and hangers. Access to dampers and units was checked on each floor before the drawings went to the installer.", "Chicago, USA", "240,000 sq. ft.", "Commercial", "Mechanical model"),
      project("Plant Room Layout", "mep-plant", "Example entry. Pumps, chillers, and pipework for a hotel plant room. The layout leaves space for replacing the largest machine, and spool drawings were prepared for the workshop.", "Dubai, UAE", "9,500 sq. ft.", "Hospitality", "Model and spool drawings"),
      project("Factory Cable Routes", "mep-electrical", "Example entry. Cable trays and main panels for a production hall, coordinated with steel beams, crane clearances, and sprinkler pipes.", "Warsaw, Poland", "310,000 sq. ft.", "Industrial", "Electrical model"),
    ],
  },
  articles: { title: "Articles About MEP and BIM", text: "Short articles for people who plan, draw, or install building services. Find out how to prepare a coordination meeting, what to expect from each level of detail, and which checks save the most time before installation begins on site." },
  closing: {
    title: "Get a Quote for Your MEP BIM Project",
    text: "Send us your architectural and structural files together with the MEP drawings. We confirm the systems, the level of detail, and the coordination steps, then send a clear quote within 24 hours. We can sign an NDA first.",
  },
  faqs: {
    title: "Frequently Asked Questions About MEP BIM",
    items: [
      { question: "What are MEP BIM services?", answer: "We model mechanical, electrical, plumbing, and fire protection systems in 3D. The model is used to check whether everything fits, to solve conflicts between trades, and to produce drawings for installation." },
      { question: "What is part of an MEP model?", answer: "Ducts, pipes, trays, conduits, equipment, fixtures, and fittings, with real sizes and heights. Insulation and hangers can be added." },
      { question: "Do you also prepare 2D drawings?", answer: "Yes. Layouts, sections, sleeve drawings, and details are taken from the model and delivered as PDF and DWG." },
      { question: "How does MEP BIM save money on a project?", answer: "Conflicts are solved on the screen. Moving a duct in the model takes minutes, while moving it on site costs material, time, and patience." },
      { question: "Which level of detail do you offer?", answer: "From LOD 200 for early design to LOD 400 for fabrication. The level can differ from system to system." },
      { question: "Do you make shop drawings and spool drawings?", answer: "Yes. They are produced from the coordinated model, with dimensions, marks, and parts lists." },
      { question: "Which software do you use?", answer: "Revit for modeling, Navisworks for coordination, and AutoCAD for DWG drawings." },
      { question: "Do you size or calculate the systems?", answer: "No. Your engineer provides the design and the sizes. We model, coordinate, and draw them." },
    ],
  },
  start: {
    title: "Ready to Coordinate Your Building Services?",
    text: "Tell us which systems you need, where the project stands, and when the first drawings are due. We suggest a scope, answer your questions, and send a clear quote within one working day. There is no obligation, and your drawings are opened only by the people who prepare the quote.\n\nOne message with your drawings is enough to begin.",
    image: img("mep-plant"),
  },
});

/* ---- Mechanical, electrical, and plumbing: the same page design as MEP BIM ---- */

const tradeIndustries = (title: string, text: string) => ({
  title,
  text,
  items: [{ icon: "building", title: "Offices and Commercial Buildings" }, { icon: "clipboard", title: "Schools and Universities" }, { icon: "key", title: "Hotels and Resorts" }, { icon: "folder", title: "Retail and Mixed-Use Buildings" }, { icon: "home", title: "Apartments and Residential Towers" }, { icon: "shield", title: "Hospitals and Clinics" }],
});

const mechanicalBim = build({
  hero: {
    title: "Mechanical BIM Services for HVAC Models, Coordination, and Shop Drawings",
    text: "We model the mechanical systems of your building in Revit, from the plant room to the last air outlet. Ducts, pipes, equipment, and supports are built with their real size and height, so you can see early whether everything fits.\n\nYou keep the design. We turn it into a model and drawings that your installers, your workshop, and the other trades can work from without guessing.",
    points: ["Ductwork, piping, and equipment in one Revit model", "Conflicts with beams, trays, and ceilings solved early", "Shop drawings and spool sheets taken from the approved model"],
    inputs: [],
    image: img("mep-duct"),
  },
  clients,
  intro: {
    title: "Mechanical Modeling by HVAC Specialists",
    text: "Mechanical systems need more room than any other trade. A main duct can be larger than a door, and it still has to cross beams, pipes, and cable trays above a low ceiling. On a flat plan this looks easy. In a real building it often is not. We model your HVAC design in 3D, so the difficult places are found on the screen and not on a ladder.\n\nWe work for mechanical contractors, engineers, and general contractors. You send design drawings, equipment data, and markups. We build supply, return, and exhaust air, heating and cooling pipes, and all main equipment with insulation, hangers, and service space. Every route is checked against the building. If something does not fit, you receive a picture, a short explanation, and a suggestion. You can order a single plant room, one floor, or the complete mechanical package, and one contact person stays with your project from the first file to the last drawing.\n\nChanges are part of the job. When a unit is replaced by another model or a ceiling is lowered, we update the affected area, mark what is new, and tell you which drawings have to be exchanged on site.",
  },
  second: {
    title: "Why a Mechanical Model Pays Off Before Installation Starts",
    html: p(
      "Ducts and pipes are made to measure. When a route changes after fabrication, material, transport, and labor are paid twice. A checked model moves this risk to a stage where a change costs a few clicks, and where every trade can still react.",
      "The model also answers practical questions. Is there room to change a filter? Can the valve be reached from a ladder? Will the chiller pass through the door when it has to be replaced? We keep these access zones visible as simple volumes, so they are not filled by another trade a week later.",
      "Engineers use the model to compare routes and to keep the number of bends low. Contractors use it to plan hangers, deliveries, and crews. Owners receive reliable information about the equipment that will stay in their building for twenty years. Everyone works from one source, and questions are answered by opening the model together and looking at the same place, not by searching in old emails.",
      "You do not have to model everything at once. Many clients begin with the most difficult area, such as a plant room or a crowded corridor, and decide about the rest when they have seen the result.",
    ),
  },
  detail: {
    title: "How a Mechanical BIM Model Is Used From Design to Handover",
    html: p(
      "In the design phase, the model shows how much space the systems really need. Shafts, plant rooms, and ceiling heights are tested early, together with the architect and the structural engineer. This is the best moment to move a wall, to lower a ceiling, or to agree on an opening in a beam, because nothing has been ordered yet. We also compare alternatives for you, for example one large duct against two smaller ones, and show what each option means for the height of the rooms below.",
      "Before installation, we bring the trades together. Ducts usually go first, because they are the largest and the hardest to move. Sloped pipes follow, then pressure pipes and trays. We check the combined model in Navisworks, sort the conflicts by area, and prepare a short list for your meeting. After each meeting the model is updated, and solved points are closed, so the list becomes shorter every week. Read more about <a href=\"/services/mep-bim-services\">our MEP BIM services</a> if you need all trades from one team.",
      "Once an area is approved, it is frozen and the drawings are made. Your crew receives layouts with sizes, heights, and hanger positions. Your workshop receives spool sheets and parts lists. Deliveries can be planned floor by floor, and parts arrive with the same marks that are shown on the drawings. After installation, confirmed changes are added, and the model becomes a record for maintenance, with equipment names, sizes, and the position of every valve and damper.",
    ),
  },
  offerings: {
    title: "Mechanical BIM Services for Every Project Stage",
    items: [
      { icon: "", title: "HVAC Duct Modeling", text: "Supply, return, and exhaust ducts with fittings, dampers, and air outlets. Sizes follow your engineer's design, and insulation and hangers are included, so the model shows the space that is really needed above the ceiling.", href: "", image: img("mep-duct") },
      { icon: "", title: "Mechanical Piping", text: "Chilled water, hot water, steam, and refrigerant lines with valves, supports, and insulation. Pipe racks are planned so that single lines can be reached and replaced later.", href: "", image: img("mech-pipes") },
      { icon: "", title: "Equipment and Plant Rooms", text: "Air handling units, chillers, boilers, and pumps placed with their connections and service space. We check doors, shafts, and transport routes as well.", href: "", image: img("mep-plant") },
      { icon: "", title: "Clash Detection", text: "Mechanical systems compared with structure, architecture, and the other trades. You receive grouped results with pictures and a suggestion for each conflict.", href: "/services/mep-clash-detection-services", image: img("mech-clash") },
      { icon: "", title: "Shop and Spool Drawings", text: "Dimensioned duct and pipe layouts, sections, hanger plans, and spool sheets with parts lists for your workshop and your crew.", href: "/services/mep-shop-drawings", image: img("mech-sheet") },
      { icon: "", title: "As-Built Models", text: "The installed system modeled from site markups and photos, with equipment names and data that help your maintenance team.", href: "/services/as-built-bim-modeling", image: img("mep-unit") },
      { icon: "", title: "Laser Scan to BIM", text: "Existing plant rooms and ceilings modeled from point clouds, so new equipment can be planned around what is already there.", href: "/services/point-cloud-to-bim", image: img("mep-scan") },
    ],
  },
  reviews: { title: "What Clients Say About Our BIM and Coordination Work" },
  industries: tradeIndustries("Buildings We Model HVAC Systems For", "Offices need quiet air, hospitals need clean air, and kitchens need a lot of it. We adapt the model, the checks, and the level of detail to the way your building will be used every day."),
  helper: { title: "Not Sure Which Mechanical Service You Need?", text: "Send us your HVAC drawings or your current model. We tell you what makes sense and reply with a clear quote in 24 hours." },
  advantages: {
    title: "What You Gain From Mechanical BIM",
    points: ["A clear 3D view of ducts, pipes, and equipment that the whole team understands", "Conflicts found before ducts are fabricated and pipes are cut to length", "Less rework on site and fewer urgent calls to the design office", "Shop drawings and spool sheets that match the approved and coordinated model", "Quantities for ducts, pipes, and insulation taken straight from the model", "Service space for filters, valves, and coils that stays free for the maintenance team", "A model your team can use for planning, sequencing, and later for maintenance"],
  },
  benefits: {
    title: "Why Choose Us for Your Mechanical BIM Project?",
    items: [
      { icon: "users", title: "Modelers Who Know HVAC Work", text: "Our team thinks about how a duct is lifted, joined, and insulated. We leave room for flanges, tools, and hands. This practical view is the reason why our models can be installed as drawn, and why your foreman will not have to improvise above the ceiling. If a route looks good on the screen but would be hard to build, we tell you." },
      { icon: "clipboard", title: "Your Standards and Your Codes", text: "We follow the duct classes, pipe materials, and codes named by your engineer, and we set up the model with your template." },
      { icon: "layers", title: "The Right Level of Detail", text: "From simple routes at LOD 200 to fabrication detail at LOD 400. We agree on the level for each system first." },
      { icon: "settings", title: "Common Tools, Open Formats", text: "We use Revit, Navisworks, and AutoCAD, and we deliver RVT, NWC, IFC, DWG, or PDF files, whatever your partners need." },
      { icon: "clock", title: "Short Answers, Clear Dates", text: "You receive a delivery plan with the quote and a short update every week. If a design change affects the date, you hear about it the same day. Urgent areas, such as a shaft that blocks the concrete team, can be moved to the front. You always speak with the person who works on your model, so nothing gets lost on the way." },
    ],
  },
  process: {
    title: "Our Mechanical BIM Process",
    steps: [
      { icon: "search", title: "Input and Scope", text: "We read drawings, schedules, and equipment data, then list all open points and agree on the systems and the level of detail." },
      { icon: "layers", title: "Model Setup and Standards", text: "Levels, system types, colors, and families are prepared. We also agree on insulation, hanger types, and the free space around equipment." },
      { icon: "cube", title: "Modeling of Ducts and Pipes", text: "Large ducts and plant rooms come first. Pipes, branches, and air outlets follow. You see each area early and can comment before we go on to the next." },
      { icon: "compare", title: "Coordination and Clash Checks", text: "We compare the model with structure, architecture, and other trades. Conflicts are sorted, discussed with you, and solved one by one until the area is clear." },
      { icon: "send", title: "Drawings, Final Check, and Delivery", text: "We prepare layouts, sections, and lists, check them against the model, and send everything in the formats you asked for." },
    ],
  },
  coverage: { title: "Mechanical BIM for Projects Worldwide", html: p("We work online with contractors and engineers in many countries. Units, duct standards, and drawing symbols are set up for the place where your building stands, based on your engineer's design."), note, endHtml: coverageEnd("Mechanical modeling") },
  projects: {
    title: "Mechanical BIM Project Examples",
    text: "These sample entries show how your own HVAC projects will look on this page.",
    items: [
      project("Office Tower Ductwork", "mep-duct", "Example entry. Supply and return air for twelve office floors, modeled with insulation and hangers and checked against steel beams on each level. Dampers were kept within reach.", "Chicago, USA", "240,000 sq. ft.", "Commercial", "HVAC model"),
      project("Hotel Chiller Plant", "mech-pipes", "Example entry. Chilled and hot water pipes between the plant room and the risers, with a clear route for replacing pumps. Spool sheets were prepared for the workshop, sorted by delivery, with weights and lifting points for each part.", "Dubai, UAE", "14,000 sq. ft.", "Hospitality", "Piping and spool sheets"),
      project("Laboratory Ventilation", "mech-clash", "Example entry. Exhaust and supply ducts for laboratories with low ceilings. Conflicts with beams and pipes were sorted by room and solved over several meetings before the ducts were ordered from the supplier.", "Munich, Germany", "96,000 sq. ft.", "Education", "Clash detection"),
      project("Plant Room Renovation", "mep-scan", "Example entry. An old plant room modeled from a laser scan, so the new air handling unit could be planned with the right connections.", "Leeds, UK", "6,500 sq. ft.", "Healthcare", "Scan to BIM"),
    ],
  },
  articles: { title: "Articles About Mechanical BIM", text: "Practical articles about HVAC modeling, coordination meetings, and shop drawings, written for people who plan and install building services." },
  closing: { title: "Get a Quote for Your Mechanical BIM Project", text: "Send us your HVAC drawings, equipment data, and the building model if you have one. We confirm the systems, the level of detail, and the delivery dates, and reply with a clear quote within 24 hours." },
  faqs: {
    title: "Frequently Asked Questions About Mechanical BIM",
    items: [
      { question: "What are mechanical BIM services?", answer: "We build the heating, cooling, and ventilation systems of a building as a 3D model with real sizes. The model shows ducts, pipes, equipment, hangers, and the space needed for service. It is used to check whether everything fits, to solve conflicts with other trades, and to prepare shop drawings, spool sheets, and quantities. The design comes from your engineer, and we turn it into information that can be built." },
      { question: "How does BIM help with HVAC coordination?", answer: "All trades are compared in one model. Conflicts are visible in 3D and can be solved before anything is fabricated." },
      { question: "Which level of detail do you offer?", answer: "LOD 200 to LOD 400, and as-built models at LOD 500 when the installed work has been confirmed." },
      { question: "Can you prepare shop drawings and spool sheets for fabrication?", answer: "Yes. They are taken from the approved model, with dimensions, weights, and parts lists." },
      { question: "Which software do you use for mechanical models?", answer: "Revit for modeling, Navisworks for coordination, and AutoCAD when DWG drawings are needed." },
      { question: "Do you calculate loads or select equipment?", answer: "No. Loads, sizes, and equipment come from your engineer. We model and coordinate them." },
      { question: "How long does a mechanical model take?", answer: "It depends on the area and the detail. A plant room can take days, a tower several weeks. You receive the dates with your quote." },
    ],
  },
  start: { title: "Ready to Coordinate the Mechanical Systems in Your Building?", text: "Tell us about your building, your systems, and your first installation date. We suggest a scope, answer your questions, and send a clear quote within one working day.\n\nOne message with your HVAC drawings is enough to begin.", image: img("mech-pipes") },
});

const electricalBim = build({
  hero: {
    title: "Electrical BIM Services for Coordinated Cable Trays, Power, and Lighting Models",
    text: "We turn electrical designs into clear Revit models with trays, conduits, panels, and fixtures. Contractors and engineers see the real routes, the free space, and the conflicts before work begins on site. Your crew receives drawings with heights and dimensions, not only symbols.",
    points: ["Power, lighting, and low-voltage systems in one organized model", "Trays and conduits coordinated with ducts, pipes, and structure", "Layouts, sleeve plans, and panel schedules taken from the model"],
    inputs: [],
    image: img("elec-room"),
  },
  clients,
  intro: {
    title: "Why Electrical Systems Belong in a BIM Model",
    text: "Electrical drawings often show only symbols and single lines. They explain what is connected, but not where a tray turns, how high a conduit runs, or whether the panel door can open. On site, electricians then look for a free route between ducts and pipes that are already in place. The result is extra bends, longer cables, and discussions about who has to move. With a 3D model the route is agreed first. Every trade knows its zone, and the installation follows a plan. Your team can order trays and supports early, because lengths and heights are known.",
  },
  second: {
    title: "Electrical Modeling You Can Rely On",
    html: p("We model your engineer's design with real sizes and heights, check it against the other trades, and prepare the drawings. You can order trays for one floor, a single electrical room, or the complete system. One contact person answers your questions and keeps the work on schedule."),
  },
  detail: {
    title: "How an Electrical BIM Model Supports Your Project",
    html: p(
      "In the design phase, we place main equipment and main routes. Electrical rooms are tested for clear distances, door swings, and cable entry. Risers and shafts are sized with space for later additions. The architect sees early where walls need more depth, and the engineer sees whether the planned route is short enough. At this point, changes are only a short discussion. We also mark the zones that must stay free in front of panels and behind equipment, so nobody plans a pipe or a wall there later.",
      "Before installation, trays, conduits, and fixtures are compared with ducts, pipes, beams, and ceilings. Trays can move more easily than large ducts, but they need bending space, support, and safe distance from water pipes. We check these points, report real conflicts with pictures, and update the model after each meeting. Light fixtures are checked against sprinklers and air outlets, so the ceiling looks calm and every device can still be reached for service. If your team also needs the other systems, have a look at <a href=\"/services/mep-bim-services\">our MEP BIM services</a>, where all trades are modeled together.",
      "For the installation, the model becomes drawings. Your crew receives tray layouts with heights, conduit plans, sleeve positions for the concrete team, and fixture plans with dimensions. Lengths and numbers can be taken from the model for ordering, which helps you buy the right amount and reduces waste. When the work is finished, we add the confirmed changes. The owner keeps a model that shows which panel feeds which area and where the cables run behind walls and ceilings. This saves time in every later repair and extension. If you plan prefabricated racks, we divide the trays and conduits into parts that fit your transport and your lift, and each part receives a mark.",
    ),
  },
  offerings: {
    title: "Electrical BIM Services for Every Project Stage",
    text: "Choose one service or combine several. Each one follows your engineer's design, your standards, and the level of detail we agree on together before the work begins. All drawings come from the same model.",
    items: [
      { icon: "", title: "Power Distribution", text: "Main panels, transformers, busbars, and feeders placed with their clear distances and cable entries. We check that equipment can be brought into the room, opened, and replaced, and that the main routes to the risers are free. Panel names and circuits can be added to the model.", href: "", image: img("elec-room") },
      { icon: "", title: "Lighting Layouts", text: "Light fixtures, switches, and sensors placed in the real ceiling and checked against sprinklers, air outlets, and beams. Fixture schedules come from the model.", href: "", image: img("elec-lighting") },
      { icon: "", title: "Cable Trays", text: "Trays and ladders with bends, drops, and supports. We keep space for pulling cables and for later additions.", href: "", image: img("mep-electrical") },
      { icon: "", title: "Conduit Modeling", text: "Main conduit runs, racks, and sleeves with correct bends and distances, ready for layout on site and for prefabrication.", href: "", image: img("mech-pipes") },
      { icon: "", title: "Low Voltage and Data", text: "Data, security, fire alarm, and audio systems shown with their trays, racks, and devices, separated from power lines.", href: "", image: img("mep-systems") },
      { icon: "", title: "Coordination and Clashes", text: "Electrical systems compared with all other trades in Navisworks, with short reports and updates after each meeting.", href: "/services/mep-coordination-services", image: img("mech-clash") },
      { icon: "", title: "Electrical Shop Drawings", text: "Tray layouts, conduit plans, room elevations, and sleeve drawings with the dimensions your crew needs.", href: "/services/mep-shop-drawings", image: img("elec-sheet") },
      { icon: "", title: "As-Built Models", text: "The finished installation modeled from site markups or scans, with panel names and routes for your maintenance team.", href: "/services/as-built-bim-modeling", image: img("mep-scan") },
    ],
  },
  industries: tradeIndustries("Buildings We Model Electrical Systems For", "An office needs flexible floors, a hospital needs power that never stops, and a shop needs the right light. We set up the model around the demands of your building and your operator."),
  helper: { title: "Not Sure What to Include in Your Electrical Model?", text: "Send us your electrical drawings or your current model. We suggest a sensible scope and level of detail, explain the difference in price, and send a clear quote within 24 hours." },
  advantages: {
    title: "What You Gain From Electrical BIM",
    points: ["A clear 3D view of trays, conduits, and equipment for all trades", "Conflicts solved before cables are pulled and trays are cut", "Electrical rooms with checked distances and door swings", "Sleeves and openings planned before the concrete is poured", "Shorter routes with fewer bends and less wasted material", "Quantities and schedules taken directly from the model", "Reliable information for later repairs and extensions"],
  },
  benefits: {
    title: "Why Choose Us for Your Electrical BIM Project?",
    items: [
      { icon: "users", title: "Modelers Who Know the Trade", text: "We know how a cable is pulled, how much space a bend needs, and why a tray should not run under a water pipe. Our models show routes that electricians can really use, without surprises." },
      { icon: "layers", title: "Detail That Fits the Purpose", text: "For early design, main routes and rooms are enough. For installation, we add supports, sleeves, and dimensions. We agree on the level for each system, from LOD 200 to LOD 400, and write it down before we start." },
      { icon: "clipboard", title: "Your Codes and Your Template", text: "Clear distances, names, colors, and symbols follow the rules your engineer gives us. We work in your template, so the files fit into your project and can be used by your own team." },
      { icon: "compare", title: "Good Coordination", text: "We join your meetings online, bring the open points with us, and update the model afterwards. Each conflict has a picture, a place, and a person who takes care of it until it has been closed." },
      { icon: "clock", title: "Fast Replies and Reliable Delivery", text: "You have one contact person, a clear delivery plan, and an answer the same day. Urgent floors or rooms can be moved forward when your site needs them first." },
    ],
  },
  process: {
    title: "Our Electrical BIM Process",
    steps: [
      { icon: "search", title: "Input and Scope", text: "We read plans, single-line diagrams, and panel schedules. Open points are collected in one list, and we agree on the systems, the rooms, and the level of detail." },
      { icon: "layers", title: "Model Setup and Standards", text: "Levels, system names, colors, and families are prepared. We set the tray heights and the zones for each trade together with your team and your other consultants." },
      { icon: "cube", title: "Modeling Rooms and Routes", text: "Electrical rooms and risers come first. Trays, conduits, and devices follow. You see every area early, so your comments can be included at once and without extra cost." },
      { icon: "compare", title: "Coordination and Clash Checks", text: "We compare the model with the other trades, sort the conflicts, and suggest better routes. Solved points are closed and the model is updated each time." },
      { icon: "send", title: "Drawings, Final Check, and Delivery", text: "We prepare layouts, sleeve plans, and schedules, compare them with the model, and send the complete package in your formats." },
    ],
  },
  coverage: { title: "Electrical BIM for Projects in Many Countries", html: p("We support electrical contractors and engineers online, wherever the building stands. Symbols, units, and clear distances follow the local rules your engineer names."), note, endHtml: coverageEnd("Electrical modeling") },
  projects: {
    title: "Electrical BIM Project Examples",
    text: "These sample entries show how your own electrical projects will look here. Each card has room for a picture, a short description, and four quick facts, so visitors can find a project that is similar to their own.",
    items: [
      project("Office Lighting and Trays", "elec-lighting", "Example entry. Lighting, trays, and floor boxes for six open office floors. The ceiling plan was coordinated with air outlets and sprinklers.", "Toronto, Canada", "130,000 sq. ft.", "Commercial", "Electrical model"),
      project("Hospital Power Rooms", "elec-room", "Example entry. Main and emergency power rooms with panels, busbars, and cable entries. Distances and door swings were checked for every panel before the equipment was ordered. The route for bringing in the largest transformer was modeled as well, from the loading dock to the room, with all doors and corners on the way.", "London, UK", "8,000 sq. ft.", "Healthcare", "Power distribution"),
      project("Factory Cable Trays", "mep-electrical", "Example entry. Cable trays for a production hall, coordinated with crane paths, steel beams, and pipes. The main routes keep free space for a second production line that is planned for later.", "Warsaw, Poland", "310,000 sq. ft.", "Industrial", "Tray layouts"),
      project("School Renovation", "elec-sheet", "Example entry. New lighting and data cabling for an existing school, with clear layout drawings for work during the holidays.", "Vienna, Austria", "72,000 sq. ft.", "Education", "Shop drawings"),
    ],
  },
  articles: { title: "Articles About Electrical BIM", text: "Short articles about tray routes, electrical rooms, and coordination with other trades. They are written for people who plan, order, or install electrical systems and want to avoid extra work on site." },
  closing: { title: "Get a Quote for Your Electrical BIM Project", text: "Send us your electrical drawings, single-line diagrams, and the building model if you have one. We confirm the scope, the level of detail, and the dates, then reply within 24 hours." },
  faqs: {
    title: "FAQs About Electrical BIM",
    items: [
      { question: "What are electrical BIM services?", answer: "We model the electrical systems of a building in 3D, with panels, trays, conduits, lighting, and devices. The model shows real sizes and heights, so routes can be checked against ducts, pipes, and structure. From the same model we prepare layout drawings, sleeve plans, schedules, and quantities. Your engineer provides the design, and we make it clear and buildable." },
      { question: "Which electrical systems can you model?", answer: "Power, lighting, trays, conduits, data, security, and fire alarm systems." },
      { question: "Do you model every single cable?", answer: "Normally no. Trays, conduits, and main feeders are enough for most projects. More detail is possible when you need it." },
      { question: "Can you make electrical shop drawings?", answer: "Yes. Tray layouts, conduit plans, room elevations, and sleeve drawings are all taken from the model." },
      { question: "Which software do you use for electrical models?", answer: "Revit for modeling, Navisworks for coordination, and AutoCAD for DWG drawings." },
      { question: "Do you calculate loads or design circuits?", answer: "No. Your engineer does this. We model and draw the approved design." },
      { question: "How long does an electrical model take?", answer: "A few days for a small floor, several weeks for a large building. The dates are part of your quote." },
      { question: "Can you start from PDF drawings?", answer: "Yes. We model from PDF or DWG files and list everything that needs to be confirmed." },
    ],
  },
  start: { title: "Ready to Plan the Electrical Systems of Your Building in 3D?", text: "Tell us which systems you need, where the project stands, and when installation begins. We suggest a scope, answer your questions, and send a clear quote within one working day.", image: img("elec-room") },
});

const plumbingBim = build({
  hero: {
    title: "Plumbing BIM Services for Water Supply, Drainage, and Fully Coordinated Pipe Models",
    text: "We model domestic water, waste, vent, rainwater, and gas pipes in Revit with the right sizes, slopes, and heights. Plumbing contractors and engineers can check every route before the first pipe is cut, and they receive drawings that show exactly where each line runs. Open questions are collected in one list, so your engineer can answer them in a single call.",
    points: ["Water, waste, vent, and rainwater systems in one model", "Slopes and levels checked over the full length of the pipe", "Sleeve plans, shop drawings, and spool sheets for prefabrication"],
    inputs: [],
    image: img("plumb-drain"),
  },
  clients,
  intro: {
    title: "Plumbing Models With Real Slopes",
    text: "Drainage pipes do not negotiate. They need a slope from the first fixture to the main line, and over a long distance this slope can use up the whole space above a ceiling. A duct can often move to the side. A waste pipe usually cannot. This is why plumbing should be in the model early, with real levels and real slopes, and not only as lines on a plan. We calculate the height of each line along its route and show you where the space becomes tight.\n\nWe work for plumbing contractors, MEP engineers, and general contractors. You send the design, and we build the pipes with fittings, valves, insulation, and supports. You can order one bathroom group, a pump room, or the plumbing of the complete building. Open questions come to you in one list, and you always know which area is finished.",
  },
  second: {
    title: "What a Plumbing Model Saves You on Site",
    html: p(
      "A missing sleeve in a concrete slab means drilling, dust, and delay. A pipe that meets a beam means a new route and often a lower ceiling. These problems are found in the model within minutes, when they can still be solved with a short call between two people.",
      "The model also helps with prefabrication. Repeated bathrooms and risers can be prepared in the workshop, with exact lengths and parts lists, so your crew needs less time on each floor and works in a cleaner space."),
  },
  detail: {
    title: "How a Plumbing BIM Model Is Used During Your Project",
    html: p(
      "At the beginning, we place the risers, the main lines, and the fixtures. Shafts are checked for size and access, and the drainage routes are tested with their full slope. If a line becomes too low, there are still many ways to solve it. A second riser can be added, a bathroom can be turned, or a beam can receive an opening. The architect, the structural engineer, and the plumbing engineer see the same picture and decide together, long before the concrete team needs the sleeve drawings. We record each decision in the model, so nobody has to discuss the same corner twice.",
      "Then the trades are coordinated. Waste pipes receive their place first because of the slope, and pressure pipes, ducts, and trays are arranged around them. We check the combined model, group the conflicts by room, and prepare the open points for your meeting. After the meeting the model is updated, and the next check shows what is left. When you need all systems from one team, our <a href=\"/services/mep-bim-services\">MEP BIM services</a> cover the other trades too.",
      "When an area is approved, we prepare the drawings. Your crew receives plans and isometric views with sizes, levels, and supports. The workshop receives spool sheets. At the end, confirmed changes from site are added, so the owner knows where every valve and every cleanout can be found in later years, even behind a finished wall or ceiling. Parts lists and pipe lengths can be taken from the model at any time, which helps with orders, and later with repairs or an extension of the building.",
    ),
  },
  offerings: {
    title: "Plumbing BIM Services for Every Project Stage",
    items: [
      { icon: "", title: "Domestic Water Systems", text: "Cold, hot, and recirculation lines with valves, insulation, and supports. We keep valves and meters within reach and check the routes against ducts, trays, and ceilings, so insulation fits everywhere and service stays easy.", href: "", image: img("mep-plumbing") },
      { icon: "", title: "Sanitary Waste and Vent", text: "Waste and vent pipes with correct slopes, fittings, and cleanouts. Levels are shown along the route, so tight places are visible early.", href: "", image: img("plumb-drain") },
      { icon: "", title: "Storm and Rainwater", text: "Roof drains, downpipes, and main lines modeled with slope and insulation, up to the connection point outside the building.", href: "", image: img("mech-pipes") },
      { icon: "", title: "Fixtures and Bathrooms", text: "Sinks, toilets, showers, and floor drains placed with their connections. Repeated bathrooms are modeled once and reused.", href: "", image: img("plumb-bath") },
      { icon: "", title: "Pump Rooms and Tanks", text: "Pumps, tanks, heaters, and manifolds with the space that is needed for operation, repair, and replacement.", href: "", image: img("plumb-pumps") },
      { icon: "", title: "Shop and Spool Drawings", text: "Plans, isometric views, sleeve drawings, and spool sheets with lengths and parts lists for the workshop and the site.", href: "/services/mep-shop-drawings", image: img("plumb-sheet") },
      { icon: "", title: "As-Built Models", text: "Existing or finished pipework modeled from scans, photos, or site markups, with valve names and locations.", href: "/services/as-built-bim-modeling", image: img("mep-scan") },
    ],
  },
  industries: tradeIndustries("Buildings We Model Plumbing Systems For", "A hotel has hundreds of equal bathrooms, a hospital has special water systems, and a restaurant needs grease drainage. We prepare the model around the demands of your building."),
  helper: { title: "Not Sure Which Plumbing Service You Need?", text: "Send us your plumbing drawings or a short description. We look at the systems, suggest a scope that fits your project stage, and reply with a clear quote within 24 hours." },
  advantages: {
    title: "What You Gain From Plumbing BIM",
    points: ["A clear 3D view of all pipes, fixtures, and equipment in the building", "Slopes that work over the full length, not only on paper", "Conflicts with beams, ducts, and trays solved before installation", "Sleeves placed in the right position before the concrete is poured", "Prefabricated bathrooms and risers with exact lengths", "Quantities taken from the model", "Valves and cleanouts that can be found and reached many years later"],
  },
  benefits: {
    title: "Why Choose Us for Your Plumbing BIM Project?",
    items: [
      { icon: "users", title: "Modelers Who Think in Slopes", text: "Our team knows how drainage works in a real building. We check levels along the whole route and tell you early when a line runs too low." },
      { icon: "layers", title: "Detail You Can Build From", text: "We model pipes with fittings, insulation, and supports, not as simple lines. The level of detail is agreed for each system, from LOD 200 for early planning to LOD 400 for prefabrication, so you pay only for the information that your team will use." },
      { icon: "clipboard", title: "Your Materials and Codes", text: "Pipe materials, fittings, and slopes follow your engineer's design. We set up the model with your template, your names, and your colors." },
      { icon: "compare", title: "Coordination Included", text: "We compare the pipes with structure, ducts, and trays, report real conflicts with pictures, and update the model after each meeting." },
      { icon: "clock", title: "Quick Help for Urgent Areas", text: "When the concrete team needs sleeves tomorrow, we move that area to the front. You have one contact person for all questions." },
    ],
  },
  process: {
    title: "Our Plumbing BIM Process",
    steps: [
      { icon: "search", title: "Input and Scope", text: "We read plans, riser diagrams, and fixture lists, then agree on the systems and the detail." },
      { icon: "layers", title: "Model Setup and Standards", text: "Pipe types, slopes, colors, and families are prepared, and your template is tested with a small area of the building." },
      { icon: "cube", title: "Modeling Pipes and Fixtures", text: "Risers and waste lines come first. Water pipes and equipment follow in a second step." },
      { icon: "compare", title: "Coordination and Clash Checks", text: "We check the pipes against the other trades and solve the conflicts with you, one area after another." },
      { icon: "send", title: "Drawings, Final Check, and Delivery", text: "Plans, isometric views, sleeve drawings, and spool sheets are compared with the model and sent in your formats." },
    ],
  },
  coverage: { title: "Plumbing BIM for Projects in Many Countries", html: p("We work online with plumbing contractors and engineers in many countries. Pipe standards, units, and symbols are prepared for the place where you build. The design and the sizes always come from your own engineer."), note, endHtml: coverageEnd("Plumbing modeling") },
  projects: {
    title: "Plumbing BIM Project Examples",
    text: "These sample entries show how your own plumbing projects will look here. Each card has room for a picture, a short description, and four quick facts about the place, the size, and the work.",
    items: [
      project("Apartment Tower Drainage", "plumb-drain", "Example entry. Waste, vent, and rainwater risers for a residential tower. Slopes were checked on every floor, and sleeve drawings were issued in step with the concrete work.", "Toronto, Canada", "220,000 sq. ft.", "Residential", "Plumbing model"),
      project("Hotel Bathroom Units", "plumb-bath", "Example entry. Three typical bathrooms modeled in detail and repeated through the building, with spool sheets and parts lists, so the pipework could be prepared in the workshop.", "Lisbon, Portugal", "150,000 sq. ft.", "Hospitality", "Spool drawings"),
      project("Hospital Pump Room", "plumb-pumps", "Example entry. Water tanks, pumps, and heaters for a hospital wing. The layout keeps every valve within reach and leaves a free route for replacing the largest pump without closing the room. Pipe supports, drains, and cleaning access were included, and the owner received a list with the name and position of every valve.", "Hamburg, Germany", "5,200 sq. ft.", "Healthcare", "Equipment layout"),
      project("School Water Supply", "mep-plumbing", "Example entry. New water lines for an existing school building, planned around the old structure and installed in stages.", "Dublin, Ireland", "64,000 sq. ft.", "Education", "Model and drawings"),
    ],
  },
  articles: { title: "Articles About Plumbing and MEP BIM", text: "Short articles about pipe routes, slopes, sleeves, and prefabrication. They help contractors and engineers prepare better coordination meetings and avoid expensive corrections." },
  closing: { title: "Get a Quote for Your Plumbing BIM Project", text: "Send us your plumbing drawings, riser diagrams, and the building model if you have one. We confirm the systems, the detail, and the delivery dates within 24 hours." },
  faqs: {
    title: "FAQs About Plumbing BIM",
    items: [
      { question: "What are plumbing BIM services?", answer: "We build the water and drainage systems of a building as a 3D model with real pipe sizes, slopes, fittings, and fixtures. The model is used to check the space, to solve conflicts with other trades, and to prepare sleeve plans, shop drawings, and spool sheets. Your engineer provides the design, and we turn it into clear information for the site." },
      { question: "Which plumbing systems do you model?", answer: "Domestic water, waste, vent, rainwater, gas, and special systems such as grease drainage." },
      { question: "Are pipe slopes modeled correctly?", answer: "Yes. Drainage pipes are modeled with the slope given by your engineer, and levels can be read at every point." },
      { question: "Can you prepare spool sheets for prefabrication?", answer: "Yes, with lengths, fittings, and parts lists from the approved model." },
      { question: "Which software do you use?", answer: "Revit for modeling, Navisworks for coordination, and AutoCAD for DWG drawings." },
      { question: "Do you size the pipes?", answer: "No. Pipe sizes come from your engineer. We model the approved design." },
      { question: "How are the files delivered?", answer: "As RVT, NWC, IFC, DWG, or PDF, depending on what your team and your partners use." },
      { question: "Can you model existing plumbing?", answer: "Yes, from scans, photos, or old drawings. Hidden areas that cannot be confirmed are marked." },
    ],
  },
  start: { title: "Ready to Plan the Pipework of Your Next Building in 3D?", text: "Tell us about your building, your systems, and your first installation date. We suggest the right scope, answer your questions, and send a clear quote within one working day. A few drawings are enough to begin.", image: img("plumb-pumps") },
});

/* ---- Drafting: designs 9, 10 (Revit drafting), and 11 (shop drawings) ---- */

const draftingPlace = (what: string) => ({ note, endHtml: p("Is your country not on the list? Ask us, we are happy to help.", `${what} is done online, so your location is not a limit. Sheet sizes, units, symbols, and line weights are set up for the place where you build.`) });

const revitDrafting = build({
  hero: {
    title: "Revit Drafting Services for Clear Architectural, Structural, and MEP Drawing Sets",
    text: "We prepare plans, sections, elevations, and schedules in Revit, so every sheet comes from one model and stays up to date when the design changes. You send sketches, PDFs, or CAD files. We return clean drawings in your template, with your title block and your line weights, ready for review, tender, or construction.",
    image: img("draw-floor-plan"),
  },
  clients,
  detail: {
    label: "Revit drafting services",
    title: "One Model Behind Every Sheet in Your Set",
    html: p("In a Revit set, a door is not drawn four times. It exists once, and the plan, the elevation, the section, and the door schedule all show the same door. When it moves, every sheet follows. This is why a set from Revit needs less checking and fewer corrections than separate files. We set up the sheets, the views, and the schedules properly from the beginning, so your team can open the project and continue working in it. You can order a few missing sheets, one discipline, or the complete set for your building."),
  },
  offerings: {
    items: [
      { icon: "", title: "Architectural Revit Drafting", text: "Floor plans, elevations, sections, ceiling plans, and details with tags, dimensions, and schedules that match each other.", href: "/services/architectural-drafting-services", image: img("draw-elevation") },
      { icon: "", title: "Structural Revit Drafting", text: "Foundation and framing plans, column schedules, sections, and reinforcement drawings based on your engineer's design.", href: "/services/structural-bim-modeling", image: img("draw-rebar") },
      { icon: "", title: "MEP Revit Drafting", text: "Duct, pipe, and tray layouts with sizes and heights, riser diagrams, and equipment schedules for installation.", href: "/services/mechanical-drafting-services", image: img("draw-duct") },
    ],
  },
  helper: { title: "Not Sure Which Drafting Service You Need?", text: "Send us your sketches, CAD files, or Revit model. We suggest the right sheets and reply with a clear quote within 24 hours." },
  benefits: {
    title: "Why Work With Us for Revit Drafting?",
    text: "A drawing set is read by many people who never meet. The architect, the engineer, the builder, and the authority all need the same answer from the same sheet. We keep this in mind with every view we place and every note we write.\n\nYou work with one small team that knows your standards. We ask questions early, keep a list of changes, and tell you what is finished and what is still open. You can use us for a single deadline or as a steady part of your drawing office, and you can change the amount of work from month to month.",
    items: [
      { icon: "", title: "Speed", text: "Typical sheets, view templates, and schedules are prepared once and reused. This saves hours on every floor and on every new project that follows." },
      { icon: "", title: "Accuracy", text: "Dimensions, levels, and tags come from the model. A second person compares the sheets before they are sent to you." },
      { icon: "", title: "Know-How", text: "Our drafters read architectural, structural, and MEP drawings every day, so they notice when two disciplines do not agree." },
      { icon: "", title: "Your Standards", text: "We follow your template, your naming, and your sheet list. If you have no standard yet, we prepare a simple one that your office can keep." },
      { icon: "", title: "Clear Communication", text: "One contact person, one list of open questions, and an answer the same day." },
      { icon: "", title: "Fair Cost", text: "You receive a fixed price for the agreed sheets. You pay for the drawings you need, not for empty hours in a quiet month." },
    ],
  },
  reviews: { title: "What Clients Say About Our Revit Drafting" },
  process: {
    title: "Our Revit Drafting Process",
    steps: [
      { icon: "folder", title: "You Send the Files", text: "Sketches, PDFs, DWG files, or a Revit model are all fine. We check them and send one list with open questions." },
      { icon: "clipboard", title: "We Agree on the Scope", text: "Sheet list, scale, level of detail, and template are fixed in writing, together with the price and the date." },
      { icon: "pencil", title: "Drafting and Checking", text: "We model what is needed, place the views, and add dimensions, tags, and notes. Another drafter checks each sheet." },
      { icon: "send", title: "Comments and Delivery", text: "You mark up the set, we make the corrections, and you receive the RVT, DWG, and PDF files." },
    ],
  },
  banner: { title: "Have Drawings Ready to Draft?", text: "Share your sketches, CAD files, or PDFs. We confirm the sheets, the standards, and the date, then send a clear quote within 24 hours." },
  coverage: {
    title: "Revit Drafting for Teams in Many Countries",
    html: p("We work online with offices that need drawings they can rely on. Files, comments, and calls run through the tools you already use, and your time zone often works in your favor. Our clients include:") + ul("Architects and interior designers", "Engineers and contractors"),
    ...draftingPlace("Revit drafting"),
  },
  industries: {
    title: "Projects We Draft in Revit",
    text: "A villa needs other sheets than a hospital. We prepare the sheet list, the scales, and the schedules around your type of building, so nothing important is missing and nothing unnecessary is drawn.",
    items: [{ icon: "building", title: "Commercial Buildings" }, { icon: "clipboard", title: "Schools and Universities" }, { icon: "factory", title: "Industrial Buildings" }, { icon: "key", title: "Hotels" }, { icon: "home", title: "Apartment Buildings" }, { icon: "grid", title: "Data Centers" }],
  },
  projects: {
    title: "Revit Drafting Project Examples",
    text: "These sample entries show how your own projects will look here. Replace them with your work, a short description, and the four facts that visitors look for first.",
    items: [
      project("Office Building Sheet Set", "draw-elevation", "Example entry. Plans, elevations, and sections for a four-storey office, created from PDF drawings and delivered in the client's Revit template.", "Chicago, USA", "84,000 sq. ft.", "Commercial", "48 sheets"),
      project("School Permit Drawings", "draw-section", "Example entry. A complete set for a school extension with sections, details, door schedules, and area tables, prepared for the local architect's review.", "Dublin, Ireland", "62,000 sq. ft.", "Education", "Permit set"),
      project("CAD to Revit Update", "draw-floor-plan", "Example entry. Old DWG plans of an apartment building turned into a Revit model, with new sheets that follow every later change.", "Hamburg, Germany", "96,000 sq. ft.", "Residential", "Model and sheets"),
      project("Clinic MEP Layouts", "draw-duct", "Example entry. Duct, pipe, and lighting plans for one clinic floor, placed on sheets with schedules and legends.", "Leeds, UK", "21,000 sq. ft.", "Healthcare", "MEP drawings"),
    ],
  },
  articles: { title: "Articles About Drafting and Revit", text: "Practical articles about sheet sets, drawing standards, and working with outside drafters. They are written for people who plan, check, or order drawings." },
  closing: { title: "Get a Quote for Your Revit Drafting Project", text: "Send us your sketches, CAD files, PDFs, or Revit model. We review the files and reply with a sheet list, a fixed price, and a delivery date within 24 hours." },
  faqs: {
    title: "FAQs About Revit Drafting",
    items: [
      { question: "What is included in Revit drafting?", answer: "Plans, sections, elevations, details, and schedules placed on sheets in your template. The exact sheet list is agreed in your quote." },
      { question: "Which files can you draft from?", answer: "Hand sketches, PDFs, DWG or DXF files, Revit models, and point clouds." },
      { question: "Can you use our Revit template and title block?", answer: "Yes. Send them with your files. We test them on one sheet before we draw the rest." },
      { question: "How long does a full drawing set take?", answer: "It depends on the size of the building and the number of sheets. You receive the date with your quote." },
      { question: "How do you handle corrections?", answer: "You mark up the PDF or the model. We work through your comments in one list and send the updated sheets." },
      { question: "Do you draft architectural and MEP drawings together?", answer: "Yes. Both can come from one team, and we check them against each other." },
      { question: "Are our files kept private?", answer: "Yes. Only the people on your project open them, and we can sign an NDA." },
    ],
  },
  start: { title: "Have a Revit Drafting Project in Mind?", text: "Whether you need five sheets this week or steady support for the whole year, tell us what is planned. We suggest the simplest way to get it done." },
});

const architecturalDrafting = build({
  hero: {
    title: "Architectural Drafting Services for Clear Plans and Complete Drawing Sets",
    text: "We turn sketches, markups, and old drawings into clean 2D and 3D CAD files for homes, offices, and public buildings. You receive drawings that builders can read and authorities can review.",
    points: ["Plans, elevations, sections, and details in one consistent set", "Drawings prepared for permits, tenders, and construction", "Work from sketches, PDFs, DWG files, photos, or site measurements"],
    inputs: [],
    image: img("draw-floor-plan"),
  },
  clients,
  intro: {
    title: "Drafting That Follows Your Design",
    text: "You have the idea, and the drawings have to explain it. We take over the careful part: correct dimensions, clear line weights, complete notes, and sheets that belong together. Your design stays yours. If something in the sketch cannot work, for example a stair without enough headroom, we tell you and suggest a simple solution.\n\nWe support architects, interior designers, builders, and owners. You can send one floor plan or the full set for a building. Every drawing follows the same layers, symbols, and text styles, so it can be used by your own team without repairs, and a second person checks it before delivery.",
  },
  second: {
    title: "Why Good Drawings Save Money",
    html: p(
      "Every question that a drawing does not answer is asked on site, where time is expensive. A missing dimension stops a crew. Two sheets that disagree lead to work that has to be done twice. A complete set avoids this, because everybody builds from the same information.",
      "Clear drawings also help before construction. Prices from different builders can be compared, because all of them have priced the same thing. The authority finds the facts it needs, and your client understands what will be built and signs with confidence.",
    ),
  },
  detail: {
    title: "How Architectural Drawings Are Used in Your Project",
    html: p(
      "At the beginning, simple plans help you to compare layouts. Walls move quickly, furniture shows whether a room works, and areas are listed for each option. We keep these drawings light, so changes take minutes. When you decide on one layout, it becomes the base for everything that follows, and nothing is drawn a second time.",
      "For the permit, the set has to be complete and easy to review. Site plan, floor plans, elevations, sections, and area tables are arranged in the order your authority expects. We add door and window schedules, accessibility notes, and levels, based on the requirements that you or your local architect give us. Your licensed professional reviews and signs the drawings. If the authority asks for corrections, we make them quickly and mark what has changed, so the second round is short. If you work in Revit, our <a href=\"/services/revit-drafting-services\">Revit drafting team</a> can continue with the same project.",
      "For construction, details become important. Wall build-ups, stairs, wet rooms, and roof edges are drawn at a larger scale with materials and dimensions. The builder sees every layer in the right order, and the site team can find each detail by its number on the plan.",
    ),
  },
  offerings: {
    title: "Architectural Drafting Services for Every Project Need",
    items: [
      { icon: "", title: "Floor Plans", text: "Dimensioned plans with walls, doors, windows, furniture, and room names. Areas are calculated, and every level follows the same grid, so stairs, shafts, and columns line up from the basement to the roof.", href: "", image: img("draw-floor-plan") },
      { icon: "", title: "Elevations", text: "Facade drawings with heights, materials, openings, and levels that match the plans and sections.", href: "", image: img("draw-elevation") },
      { icon: "", title: "Building Sections", text: "Cuts through the building that show floor heights, stairs, slabs, and the way the spaces connect.", href: "", image: img("draw-section") },
      { icon: "", title: "Ceiling Plans", text: "Ceiling grids with lights, air outlets, and sprinklers in one drawing, so all trades can be checked together.", href: "", image: img("draw-ceiling") },
      { icon: "", title: "Construction Details", text: "Walls, windows, stairs, and roof edges at a large scale, with every layer, material, and dimension.", href: "", image: img("draw-detail") },
      { icon: "", title: "Site and Roof Plans", text: "Plot borders, access, parking, levels, and planting, plus roof plans with slopes and drains.", href: "", image: img("draw-site") },
      { icon: "", title: "As-Built Drawings", text: "Existing buildings drawn from measurements, photos, or a laser scan, as a reliable base for renovation.", href: "/services/as-built-drawings", image: img("arch-plan") },
      { icon: "", title: "2D to 3D Models", text: "Your plans turned into a 3D model for design checks, images, or a new set of drawings.", href: "/services/architectural-3d-modeling-services", image: img("arch-building") },
    ],
  },
  reviews: { title: "What Clients Say About Our Drafting Work" },
  industries: tradeIndustries("Buildings We Draw for Architects and Builders", "From a garden house to a shopping center, we prepare the sheets your type of building really needs."),
  helper: { title: "Not Sure Which Drawings You Need?", text: "Send us your sketches or PDFs. We suggest a sheet list and reply with a clear quote within 24 hours." },
  advantages: {
    title: "What You Gain From Professional Drafting",
    points: ["2D and 3D drawings with correct dimensions and clear notes", "Sheets that are ready for permits, tenders, and the site", "Fewer questions from builders and fewer delays", "A set where plans, sections, and details agree", "Organized files that your own team can keep using", "Extra drafting capacity without hiring"],
  },
  benefits: {
    title: "Why Choose Us for Architectural Drafting?",
    items: [
      { icon: "users", title: "Drafters Who Understand Buildings", text: "Our team notices a door that opens the wrong way or a wall that stands on nothing. You hear about it before the drawing leaves our office." },
      { icon: "clipboard", title: "Your Layers and Standards", text: "We follow your layer names, symbols, and title block, or prepare a clean standard for you." },
      { icon: "folder", title: "Any Starting Point", text: "Hand sketches, photos, PDFs, and old paper plans are all welcome. We list what is missing." },
      { icon: "clock", title: "Dates You Can Plan With", text: "The delivery date is part of the quote, and you receive first sheets early for a quick check." },
      { icon: "check", title: "A Second Look at Every Sheet", text: "A different person checks dimensions, notes, and references before the set is sent to you." },
    ],
  },
  process: {
    title: "Our Architectural Drafting Process",
    steps: [
      { icon: "search", title: "File Review", text: "We read your sketches and files and send one list of open questions." },
      { icon: "settings", title: "Standards and Sheet List", text: "Layers, scales, title block, and the number of sheets are agreed with you." },
      { icon: "pencil", title: "Drafting", text: "Plans come first, then elevations, sections, schedules, and details." },
      { icon: "check", title: "Checking", text: "Another drafter compares all sheets and corrects what does not agree." },
      { icon: "send", title: "Comments and Delivery", text: "You mark up the set, we update it, and you receive DWG and PDF files." },
    ],
  },
  coverage: { title: "Architectural Drafting for Projects Worldwide", html: p("We draft for architects, builders, and owners in many countries. Metric or imperial units, local paper sizes, and your own symbols are set up before we begin."), ...draftingPlace("Architectural drafting") },
  projects: {
    title: "Architectural Drafting Project Examples",
    text: "These sample entries show how your own drafting projects will look here. Each card has room for a drawing, a short description, and four quick facts about the place, the size, the type of building, and the work.",
    items: [
      project("Family House Plans", "draw-floor-plan", "Example entry. Plans, elevations, and sections for a two-storey house, drawn from hand sketches and prepared for the permit.", "Vienna, Austria", "3,800 sq. ft.", "Residential", "Permit set"),
      project("Apartment Building Facades", "draw-elevation", "Example entry. Four elevations with balconies, window types, and material notes, matched to the floor plans and the sections of the building.", "Toronto, Canada", "110,000 sq. ft.", "Residential", "Elevations"),
      project("Office Renovation Set", "draw-ceiling", "Example entry. New partitions, ceilings, and doors for two office floors. The existing building was drawn first from site measurements, then the new layout was added on separate layers.", "London, UK", "28,000 sq. ft.", "Commercial", "As-built and new"),
      project("Wall and Roof Details", "draw-detail", "Example entry. Thirty details for a school building, from foundation to roof edge, with materials and fixings.", "Oslo, Norway", "54,000 sq. ft.", "Education", "Detail set"),
    ],
  },
  articles: { title: "Articles About Architectural Drafting", text: "Short articles about drawing standards, permit sets, and preparing files for an outside drafter. They help you to order the right drawings and to receive them faster." },
  closing: { title: "Get a Quote for Your Architectural Drafting Project", text: "Send us your sketches, PDFs, or CAD files. We review them and reply with a sheet list, a fixed price, and a date within 24 hours." },
  faqs: {
    title: "Frequently Asked Questions About Architectural Drafting",
    items: [
      { question: "What are architectural drafting services?", answer: "We prepare the technical drawings of a building from your design. This can be a single floor plan or a full set with plans, elevations, sections, details, and schedules. The drawings show sizes, materials, and levels, so that your client can approve them, your authority can review them, and your builder can work from them." },
      { question: "Which drawings can you prepare?", answer: "Floor plans, elevations, sections, ceiling plans, details, site plans, roof plans, schedules, and as-built drawings." },
      { question: "What do you need to begin?", answer: "A sketch with main dimensions is often enough. PDFs, DWG files, and photos help as well." },
      { question: "Do you follow our drawing standard?", answer: "Yes. Send us your template and layer list, and we will use them." },
      { question: "Can you turn 2D drawings into a 3D model?", answer: "Yes. The model can be used for checks, images, and new drawings." },
      { question: "Do you prepare drawings for permits?", answer: "Yes. A licensed professional in your area reviews and signs them." },
      { question: "Which file formats do you deliver?", answer: "DWG and PDF as standard. RVT, DXF, and IFC are possible." },
      { question: "How fast can you deliver?", answer: "Single plans often take a few days. You receive an exact date with your quote." },
    ],
  },
  start: { title: "Ready to Turn Your Sketches Into Drawings?", text: "Tell us about your building and the sheets you need. We answer your questions and send a clear quote within one working day.\n\nOne sketch is enough to begin.", image: img("draw-section") },
});

const mechanicalDrafting = build({
  hero: {
    title: "Mechanical Drafting Services for HVAC Layouts, Piping, and Equipment Drawings",
    text: "We prepare 2D and 3D CAD drawings for heating, cooling, and ventilation systems. Contractors and engineers receive layouts with sizes, heights, and notes that can be used in the workshop and on site.",
    points: ["Duct and pipe layouts with sizes, levels, and equipment tags", "Shop drawings and assembly details for fabrication", "Drafting from markups, PDFs, DWG files, or your Revit model"],
    inputs: [],
    image: img("draw-duct"),
  },
  clients,
  intro: {
    title: "HVAC Drafting for Busy Teams",
    text: "Engineers should spend their time on design, not on line weights. We take your calculations, sketches, and markups and turn them into clear mechanical drawings. Ducts are shown with their real width, pipes carry size and flow direction, and every unit has a tag that matches the schedule. If two drawings do not agree, you hear about it before we continue.\n\nMechanical contractors use our drawings for prices, fabrication, and installation. You can order one plant room, a few missing sections, or the complete set for a building. We follow your layers and symbols, and we keep every revision with its date, so your crew always works with the right sheet.",
  },
  second: {
    title: "One Standard on Every Sheet",
    html: p(
      "Large projects are often drawn by several people. Symbols change, text has three different sizes, and a supply duct is blue on one sheet and green on the next. This looks like a small thing, but it causes mistakes. We work with one fixed standard, so each sheet can be read in the same way from the first floor to the roof.",
      "The same order helps you later. When a design change comes, the right layer is found at once and the update takes minutes. When the building is finished, the owner receives files that still make sense after ten years.",
    ),
  },
  detail: {
    title: "How Mechanical Drawings Support Your Project",
    html: p(
      "During design, layouts show where the main routes run and how much space they need. Plant rooms are drawn with service zones around each unit, so doors, pumps, and filters can be reached. Sections through corridors and shafts show early whether ducts, pipes, and trays fit above the ceiling, while there is still time to move a wall.",
      "For tender and permit, the set has to be complete. Duct and pipe plans, schematics, equipment schedules, and legends are arranged in a clear order. Contractors can measure lengths and count parts, so their prices are based on the same facts. If you need a coordinated 3D model as well, our <a href=\"/services/mechanical-bim-services\">mechanical BIM team</a> can build it from the same drawings and check it against the other trades.",
      "For fabrication and installation, we go into detail. Duct parts, flanges, hangers, and pipe spools are drawn with dimensions and parts lists. The workshop can cut and join without calling the office, and the crew on site finds each part by its number. After installation, we add the confirmed changes and prepare as-built drawings for the maintenance team.",
    ),
  },
  offerings: {
    title: "Mechanical Drafting Services for Every Project Need",
    items: [
      { icon: "", title: "HVAC Layouts and Ducts", text: "Supply, return, and exhaust ducts with sizes, air volumes, dampers, and outlets. Plans and sections belong together, so heights are clear and other trades can see which space is taken.", href: "", image: img("draw-duct") },
      { icon: "", title: "Mechanical Piping", text: "Heating, cooling, steam, and refrigerant pipes with sizes, valves, slopes, and supports, as plans or isometric views.", href: "", image: img("draw-isometric") },
      { icon: "", title: "Equipment and Plant Rooms", text: "Layouts for chillers, boilers, pumps, and air handling units with foundations, connections, and service space.", href: "", image: img("draw-equipment") },
      { icon: "", title: "Shop and Fabrication Drawings", text: "Duct parts, pipe spools, and supports with dimensions, materials, and parts lists for your workshop.", href: "/services/shop-drawings-services", image: img("mech-sheet") },
      { icon: "", title: "Sections and Details", text: "Corridors, shafts, hangers, and connections drawn at a larger scale, so difficult places can be built without guessing.", href: "", image: img("draw-section") },
      { icon: "", title: "As-Built Drawings", text: "The installed system drawn from site markups or scans, with tags and valve numbers for maintenance.", href: "/services/as-built-drawings", image: img("mep-scan") },
      { icon: "", title: "2D to 3D Conversion", text: "Mechanical plans turned into a 3D model for coordination, sections, and quantities.", href: "/services/mechanical-bim-services", image: img("mep-duct") },
    ],
  },
  industries: tradeIndustries("Buildings We Draw HVAC Systems For", "Each building moves air and water in its own way. We prepare the layouts, sections, and schedules that fit your project."),
  helper: { title: "Not Sure Which Drawings You Need?", text: "Send us your sketches or DWG files. We suggest a sheet list and reply with a clear quote within 24 hours." },
  advantages: {
    title: "What You Gain From Mechanical Drafting",
    points: ["Clear 2D and 3D drawings for ducts, pipes, and equipment", "Sizes, heights, and tags that match the schedules", "Fewer questions from the workshop and the site", "Complete sets for tender, permit, and installation", "Organized files for later maintenance", "More time for your engineers"],
  },
  benefits: {
    title: "Why Choose Us for Mechanical Drafting?",
    items: [
      { icon: "users", title: "Drafters With HVAC Knowledge", text: "We know how a duct is joined and why a filter needs space in front of it. Our drawings show systems that can be built and serviced." },
      { icon: "clipboard", title: "Codes and Symbols You Use", text: "Your engineer names the standard. We set up symbols, duct classes, and notes to match it." },
      { icon: "folder", title: "All Common File Types", text: "We draft from paper, PDF, DWG, and RVT files, and we deliver in the format your partners ask for, including older DWG versions." },
      { icon: "clock", title: "Help for Tight Deadlines", text: "Urgent areas can be drawn first. You receive finished sheets step by step and do not have to wait for the full set." },
      { icon: "check", title: "Checked Before Delivery", text: "A second drafter compares sizes, tags, and schedules. You receive a short list with the points that still need an answer from your side." },
      { icon: "settings", title: "The Right Software", text: "AutoCAD and AutoCAD MEP for 2D drawings, Revit for models, and Navisworks when systems have to be coordinated. If your office uses another program, tell us. We check whether we can work in it or exchange files through IFC and DWG without losing information." },
    ],
  },
  process: {
    title: "Our Mechanical Drafting Process",
    steps: [
      { icon: "search", title: "File Review", text: "We read layouts, calculations, and equipment data and send one list of questions." },
      { icon: "settings", title: "Standards and Scope", text: "Layers, symbols, scales, and the sheet list are agreed, together with the price and date." },
      { icon: "pencil", title: "Drafting the Systems", text: "Main ducts and plant rooms come first, then branches, pipes, sections, and schedules." },
      { icon: "check", title: "Checking the Set", text: "Sizes, tags, and heights are compared on every sheet by a second person." },
      { icon: "send", title: "Comments and Delivery", text: "We work through your markups and send the final DWG and PDF files." },
    ],
  },
  coverage: { title: "Mechanical Drafting for Teams in Many Countries", html: p("We draft online for contractors and engineers. Units, duct standards, and symbols are prepared for your country before the first sheet is drawn."), ...draftingPlace("Mechanical drafting") },
  projects: {
    title: "Mechanical Drafting Project Examples",
    text: "These sample entries show how your own HVAC drawings will be presented here. Each card has room for a drawing, a short text, and four quick facts about the project.",
    items: [
      project("Office Floor Duct Layouts", "draw-duct", "Example entry. Supply and return ducts for six office floors with sections through the corridors and an air outlet schedule.", "Chicago, USA", "120,000 sq. ft.", "Commercial", "HVAC layouts"),
      project("Hotel Plant Room", "draw-equipment", "Example entry. Chillers, pumps, and headers for a hotel, drawn with foundations, connections, and service zones around each machine in the room.", "Dubai, UAE", "9,500 sq. ft.", "Hospitality", "Equipment layout"),
      project("Hospital Piping Isometrics", "draw-isometric", "Example entry. Isometric views for heating and cooling pipes, with valves, supports, and parts lists, sorted by floor so the workshop could prepare each delivery in the right order.", "Munich, Germany", "140,000 sq. ft.", "Healthcare", "Pipe spools"),
      project("Warehouse Ventilation", "mech-sheet", "Example entry. Large exhaust ducts and roof fans for a logistics hall, coordinated with steel beams and sprinklers.", "Leeds, UK", "310,000 sq. ft.", "Industrial", "Shop drawings"),
    ],
  },
  articles: { title: "Articles About Mechanical Drafting", text: "Short articles about HVAC layouts, shop drawings, and drawing standards. They are written for people who plan, price, or install mechanical systems." },
  closing: { title: "Get a Quote for Your Mechanical Drafting Project", text: "Send us your sketches, DWG files, or current model. We confirm the sheets, the standards, and the delivery date, and reply within 24 hours." },
  faqs: {
    title: "Frequently Asked Questions About Mechanical Drafting",
    items: [
      { question: "What are mechanical drafting services?", answer: "We prepare the technical drawings for heating, cooling, and ventilation systems. They show ducts, pipes, and equipment with sizes, heights, and notes. Engineers use them to explain the design, contractors use them for prices and installation, and workshops use them for fabrication. The design and the calculations come from your engineer." },
      { question: "Which mechanical drawings can you prepare?", answer: "Duct layouts, piping plans, isometric views, plant rooms, schematics, sections, shop drawings, and as-built drawings." },
      { question: "What do you need to begin?", answer: "Markups or sketches, the building plans, and the equipment data. We list anything that is missing." },
      { question: "Which standards do you follow?", answer: "The ones your engineer names, together with your own layers and symbols." },
      { question: "Can you turn mechanical drawings into a 3D model?", answer: "Yes. We build the model in Revit and can check it for conflicts." },
      { question: "Which files do you deliver?", answer: "DWG and PDF as standard, and RVT or IFC when you need a model." },
      { question: "How long does it take?", answer: "A single layout can take a day or two, a full building several weeks. The date is part of your quote." },
      { question: "Do you calculate air volumes or loads?", answer: "No. Your engineer provides them, and we show them on the drawings." },
    ],
  },
  start: { title: "Ready to Begin Your Mechanical Drawings?", text: "Tell us which systems you need and when the drawings are due. We suggest a sheet list and send a clear quote within one working day.\n\nA few markups are enough to begin.", image: img("draw-equipment") },
});

const electricalDrafting = build({
  hero: {
    title: "Electrical Drafting Services for Power, Lighting, and Control Drawings",
    text: "We prepare clear 2D and 3D electrical drawings for buildings and industrial systems. Engineers, contractors, and panel builders receive sheets that show every circuit, route, and device.",
    points: ["Single-line diagrams, panel schedules, and wiring drawings", "Lighting, power, and cable tray layouts with heights and dimensions", "Drafting from sketches, PDFs, DWG files, or markups"],
    inputs: [],
    image: img("draw-single-line"),
  },
  clients,
  intro: {
    title: "Electrical Drawings Without Gaps",
    text: "In an electrical set, every sheet depends on another one. The lighting plan names a circuit, the circuit belongs to a panel, and the panel appears in the single-line diagram. If one name is wrong, the electrician loses time. We check these connections while we draw, so plans, schedules, and diagrams tell the same story.\n\nWe work for electrical engineers, contractors, and panel builders. You send sketches, load lists, or marked-up PDFs. We draw the sheets with your symbols and your layers, and we keep a list of every open point. You can order one floor, one control panel, or the complete package for a building. Changes are normal in electrical work, so each revision receives a number, a date, and a short note that tells your crew what is new.",
  },
  second: {
    title: "Why Precise Electrical Drawings Matter",
    html: p(
      "Electricians have to find the right cable among hundreds. A clear drawing shows where it begins, where it ends, and which way it takes. This makes the work quicker, and it also makes it safer, because nobody has to guess what is connected to a switch.",
      "The drawings stay useful for years. When a panel is extended or a fault has to be found, a correct set saves hours. Owners who receive organized files can plan maintenance and later changes without opening every ceiling in the building.",
    ),
  },
  detail: {
    title: "How Electrical Drawings Support Your Project",
    html: p(
      "In the design phase, single-line diagrams and load lists give the overview. We draw supply, transformers, switchboards, and main feeders in a clear order, so the engineer can check the idea quickly. Room layouts show where panels stand, how far doors open, and where cables enter. When the concept changes, only a few sheets have to be updated.",
      "For tender and installation, the layouts follow. Lighting plans show fixtures, switches, and circuits. Power plans show sockets, floor boxes, and connections for machines. Tray and conduit plans show routes with heights and sizes. Every device carries the name of its circuit, and the panel schedules are compared with the plans, so the numbers agree. If other trades are modeled in 3D, our <a href=\"/services/electrical-bim-services\">electrical BIM team</a> can coordinate your trays with ducts, pipes, and beams.",
      "For panel builders, we prepare control drawings with circuit diagrams, terminal plans, and front views. Parts lists are taken from the drawing, and wires are numbered in one system. After the installation, we add the confirmed changes from site and deliver as-built drawings. Your maintenance team then knows what is behind every cover, and a later extension begins with correct information instead of a long search.",
    ),
  },
  offerings: {
    title: "Electrical Drafting Services for Every Project Need",
    items: [
      { icon: "", title: "Power Distribution", text: "Single-line diagrams, switchboards, feeders, and panel schedules, drawn in a clear order with ratings and cable sizes from your engineer. Names match on every sheet.", href: "", image: img("draw-single-line") },
      { icon: "", title: "Lighting Plans", text: "Fixtures, switches, sensors, and emergency lights with circuits and mounting heights, matched to the ceiling plan.", href: "", image: img("draw-lighting") },
      { icon: "", title: "Cable Trays and Conduits", text: "Routes with sizes, heights, bends, and supports, plus sections through corridors and shafts.", href: "", image: img("draw-tray") },
      { icon: "", title: "Equipment Layouts", text: "Electrical rooms with panels, transformers, and generators, including door swings and clear distances.", href: "", image: img("elec-sheet") },
      { icon: "", title: "Control Panels and Schematics", text: "Circuit diagrams, terminal plans, and panel fronts with wire numbers and parts lists.", href: "", image: img("draw-panel") },
      { icon: "", title: "Shop Drawings", text: "Dimensioned layouts and details your crew and your workshop can use directly.", href: "/services/shop-drawings-services", image: img("elec-lighting") },
      { icon: "", title: "As-Built Drawings", text: "The finished installation drawn from site markups, with circuits, routes, and panel names.", href: "/services/as-built-drawings", image: img("mep-scan") },
    ],
  },
  industries: tradeIndustries("Buildings We Draw Electrical Systems For", "From a single shop to a factory, we prepare the diagrams, layouts, and schedules that your project and your operator need."),
  helper: { title: "Not Sure Which Drawings You Need?", text: "Send us your diagrams or sketches. We suggest a sheet list and reply with a clear quote within 24 hours." },
  advantages: {
    title: "What You Gain From Electrical Drafting",
    points: ["Plans, diagrams, and schedules that use the same names", "Clear routes, heights, and dimensions for your crew", "Drawings that help with permits and inspections", "Fewer mistakes during installation", "Simple updates when the design changes", "Reliable files for maintenance and extensions"],
  },
  benefits: {
    title: "Why Choose Us for Electrical Drafting?",
    items: [
      { icon: "users", title: "Drafters Who Read Diagrams", text: "Our team understands how a circuit works, so missing protection or a double name is noticed while we draw." },
      { icon: "clipboard", title: "Symbols and Codes You Need", text: "IEC, ANSI, or your own symbols: we set them up once and use them on every sheet." },
      { icon: "folder", title: "Any Starting Point", text: "Paper markups, photos of old panels, PDFs, and DWG files can all be used." },
      { icon: "clock", title: "Quick Corrections", text: "Small changes are often returned the same day, and urgent floors can be moved to the front." },
      { icon: "check", title: "Names Checked Twice", text: "Circuits, panels, and schedules are compared by a second person before delivery." },
    ],
  },
  process: {
    title: "Our Electrical Drafting Process",
    steps: [
      { icon: "search", title: "File Review", text: "We read diagrams, load lists, and plans and collect all open questions." },
      { icon: "settings", title: "Standards and Scope", text: "Symbols, layers, names, and the sheet list are agreed with you." },
      { icon: "pencil", title: "Drafting", text: "Diagrams come first, then layouts, schedules, and details." },
      { icon: "check", title: "Checking", text: "Circuits, panels, and devices are compared on every sheet." },
      { icon: "send", title: "Comments and Delivery", text: "We include your markups and send DWG and PDF files." },
    ],
  },
  coverage: { title: "Electrical Drafting for Teams in Many Countries", html: p("We draft online for engineers, contractors, and panel builders. Symbols, voltages, and paper sizes follow your local practice and your engineer's design."), ...draftingPlace("Electrical drafting") },
  projects: {
    title: "Electrical Drafting Project Examples",
    text: "These sample entries show how your own electrical drawings will look here, with a picture, a short text, and four quick facts about the project.",
    items: [
      project("Office Lighting Plans", "draw-lighting", "Example entry. Lighting and switching plans for four office floors, with circuits, fixture schedule, and emergency lights.", "Toronto, Canada", "86,000 sq. ft.", "Commercial", "Lighting plans"),
      project("Factory Power Supply", "draw-single-line", "Example entry. Single-line diagram, switchboard layout, and panel schedules for a production hall with a backup generator and space for later machines.", "Warsaw, Poland", "210,000 sq. ft.", "Industrial", "Power diagrams"),
      project("Pump Control Panel", "draw-panel", "Example entry. Circuit diagrams, terminal plan, and panel front for a water pumping station. Wire numbers and the parts list were taken from the drawing, so the panel builder could order at once.", "Lyon, France", "Two panels", "Public works", "Control drawings"),
      project("Hospital Cable Routes", "draw-tray", "Example entry. Cable tray plans and corridor sections for one hospital wing, with heights that leave room for ducts and pipes.", "London, UK", "74,000 sq. ft.", "Healthcare", "Tray layouts"),
    ],
  },
  articles: { title: "Articles About Electrical Drafting", text: "Short articles about diagrams, layouts, and coordination with other trades. They help engineers and contractors to prepare better files and avoid mistakes." },
  closing: { title: "Get a Quote for Your Electrical Drafting Project", text: "Send us your diagrams, panel schedules, DWG files, or sketches. We confirm the sheets, the symbols, and the delivery date, and reply within 24 hours." },
  faqs: {
    title: "Frequently Asked Questions About Electrical Drafting",
    items: [
      { question: "What are electrical drafting services?", answer: "We prepare the technical drawings of electrical systems: diagrams, plans, schedules, and details. They show power, lighting, trays, and control circuits with clear names and sizes. Your engineer provides the design, and our drawings make it readable for the contractor, the panel builder, and the maintenance team." },
      { question: "Which electrical drawings can you prepare?", answer: "Single-line diagrams, lighting and power plans, tray layouts, panel schedules, circuit diagrams, and as-built drawings." },
      { question: "What do you need to begin?", answer: "Sketches or markups, load lists, and the building plans. We list what is missing." },
      { question: "Which symbols and standards do you use?", answer: "IEC, ANSI, or your own office standard. Your engineer decides." },
      { question: "Can you turn 2D drawings into a 3D model?", answer: "Yes. Trays, panels, and fixtures can be modeled in Revit." },
      { question: "Which files do you deliver?", answer: "DWG and PDF as standard, other formats on request." },
      { question: "How long does it take?", answer: "Small sets take a few days. You receive an exact date with the quote." },
      { question: "Do you size cables or breakers?", answer: "No. Your engineer does this. We show the approved values on the drawings." },
    ],
  },
  start: { title: "Ready to Begin Your Electrical Drawings?", text: "Tell us which diagrams and layouts you need and when they are due. We suggest a sheet list and send a clear quote within one working day.", image: img("draw-single-line") },
});

const plumbingDrafting = build({
  hero: {
    title: "Plumbing Drafting Services for Water, Drainage, and Riser Drawings",
    text: "We prepare plumbing plans, riser diagrams, and isometric views for homes, towers, and public buildings. Contractors and engineers receive drawings with sizes, slopes, and levels that are easy to follow.",
    points: ["Water, waste, vent, and rainwater systems on clear sheets", "Riser diagrams and isometric views with sizes and parts", "Drafting from sketches, fixture lists, PDFs, or DWG files"],
    inputs: [],
    image: img("draw-plumbing"),
  },
  clients,
  intro: {
    title: "Plumbing Drawings Made for the Crew",
    text: "A plumber needs short answers. Which pipe is it, what size, how high, and in which direction does it fall? We draw plumbing plans that give these answers without a search. Cold, hot, and waste lines have their own style, slopes are written next to the pipe, and every fixture carries the tag from the schedule.\n\nWe work for plumbing contractors, engineers, and builders. You send sketches, fixture lists, or marked-up plans, and we prepare the sheets with your layers and symbols. You can order one bathroom group or the plumbing of a complete building.",
  },
  second: {
    title: "Why Clear Plumbing Drawings Pay Off",
    html: p(
      "Water finds every mistake. A drain with too little slope or a missing cleanout causes trouble for years, and repairs behind tiles are expensive. Correct drawings show slopes, levels, and access points before the first wall is closed.",
      "They also help with prices and permits. Quantities can be counted, the authority finds the riser diagram where it expects it, and the concrete team knows the exact place of each sleeve.",
    ),
  },
  detail: {
    title: "How Plumbing Drawings Support Your Project",
    html: p(
      "During design, we place risers, main lines, and fixtures and check the long drainage routes with their slope. If a line becomes too low, you see it while walls and shafts can still move. Simple schematics help the engineer to explain the system to the architect and the owner.",
      "For the permit and the installation, the set becomes complete. Floor plans show every pipe with size and height. Riser diagrams show how the floors are connected, with vents, cleanouts, and valves. Isometric views show bathrooms and pump rooms in a way that is easy to build, and parts lists help with orders. Sleeve plans go to the concrete team in good time. If you want to check the pipes against beams and ducts in 3D, our <a href=\"/services/plumbing-bim-services\">plumbing BIM team</a> can build the model from the same drawings. At the end, the confirmed changes are added, and the owner receives as-built drawings with valve names and locations for later repairs.",
    ),
  },
  offerings: {
    title: "Plumbing Drafting Services for Every Project Need",
    text: "Order single sheets or a full plumbing set. Sizes and slopes come from your engineer, symbols and layers from your standard, and all drawings are checked against each other.",
    items: [
      { icon: "", title: "Plumbing Floor Plans", text: "Water and waste pipes with sizes, heights, slopes, and fixture tags on every floor, matched to walls, shafts, and ceilings of the building.", href: "", image: img("draw-plumbing") },
      { icon: "", title: "Riser Diagrams", text: "Vertical schematics with stacks, vents, valves, and cleanouts, so the whole system can be understood at a glance.", href: "", image: img("draw-riser") },
      { icon: "", title: "Isometric Drawings", text: "Three-dimensional pipe views with lengths, fittings, and parts lists for bathrooms, risers, and pump rooms.", href: "", image: img("draw-isometric") },
      { icon: "", title: "Drainage and Sewer Plans", text: "Pipes below the slab and outside the building with manholes, levels, and slopes to the connection point.", href: "", image: img("draw-drainage") },
      { icon: "", title: "Equipment and Details", text: "Pump rooms, tanks, heaters, and supports with connections and service space.", href: "", image: img("draw-equipment") },
      { icon: "", title: "As-Built Drawings", text: "The installed pipes drawn from site markups or scans, with valve names for the maintenance team.", href: "/services/as-built-drawings", image: img("plumb-sheet") },
    ],
  },
  helper: { title: "Not Sure Which Plumbing Drawings You Need?", text: "Send us your fixture list, a sketch, or a PDF. We suggest the right sheets and reply with a clear quote within 24 hours." },
  industries: tradeIndustries("Buildings We Draw Plumbing Systems For", "Bathrooms, kitchens, laboratories, and laundries all have their own rules. We prepare the sheets that fit your building."),
  advantages: {
    title: "What You Gain From Plumbing Drafting",
    points: ["Plans with sizes, heights, and slopes on every pipe", "Riser diagrams that match the floor plans", "Sleeve positions before the concrete is poured", "Fewer questions on site", "Parts lists that help with orders", "Useful records for later repairs"],
  },
  benefits: {
    title: "Why Choose Us for Plumbing Drafting?",
    items: [
      { icon: "users", title: "Drafters Who Know Pipework", text: "We think about slope, access, and the place where the cleanout has to be, not only about lines on a plan." },
      { icon: "clipboard", title: "Codes Named by Your Engineer", text: "We follow the standard given for your project and show the required notes." },
      { icon: "folder", title: "Simple Inputs Are Enough", text: "A fixture list and a marked-up plan are enough to prepare a first sheet." },
      { icon: "clock", title: "Sheets When You Need Them", text: "Sleeve plans and underground pipes can be delivered first, because the site needs them first." },
      { icon: "check", title: "Plans and Risers Compared", text: "A second person checks that sizes and names agree on all sheets." },
    ],
  },
  process: {
    title: "Our Plumbing Drafting Process",
    steps: [
      { icon: "search", title: "File Review", text: "We read plans, fixture lists, and notes and send our questions." },
      { icon: "settings", title: "Standards and Scope", text: "Symbols, pipe styles, and the sheet list are agreed." },
      { icon: "pencil", title: "Drafting", text: "Waste lines and risers first, then water pipes and details." },
      { icon: "check", title: "Checking", text: "Slopes, sizes, and names are compared on all sheets." },
      { icon: "send", title: "Comments and Delivery", text: "We include your markups and send the files." },
    ],
  },
  coverage: { title: "Plumbing Drafting for Projects Worldwide", html: p("We draft online for plumbing contractors, engineers, and builders. Pipe sizes, materials, and symbols are shown in the way your country and your engineer require."), ...draftingPlace("Plumbing drafting") },
  projects: {
    title: "Plumbing Drafting Project Examples",
    text: "These sample entries show how your own plumbing drawings will look here. Each card has room for a drawing, a short description, and four quick facts that tell visitors what was done and how large the project was.",
    items: [
      project("Apartment Riser Diagrams", "draw-riser", "Example entry. Water, waste, and vent risers for a residential building, drawn together with the plans of all floors.", "Toronto, Canada", "110,000 sq. ft.", "Residential", "Riser diagrams"),
      project("Hotel Bathroom Plans", "draw-plumbing", "Example entry. Plans and isometric views for three bathroom types that repeat through the hotel, with parts lists for prefabrication.", "Lisbon, Portugal", "150,000 sq. ft.", "Hospitality", "Plans and isometrics"),
      project("School Drainage", "draw-drainage", "Example entry. Underground drainage with manholes, levels, and slopes up to the public sewer. Sleeve drawings were delivered first.", "Dublin, Ireland", "64,000 sq. ft.", "Education", "Drainage plans"),
      project("Pump Room Piping", "draw-isometric", "Example entry. Isometric drawings for pumps, valves, and headers, with dimensions and supports.", "Hamburg, Germany", "2,400 sq. ft.", "Industrial", "Isometrics"),
    ],
  },
  articles: { title: "Articles About Plumbing Drafting", text: "Short articles about riser diagrams, slopes, sleeves, and permit drawings. They help contractors and engineers to prepare clear information for the site." },
  closing: { title: "Get a Quote for Your Plumbing Drafting Project", text: "Send us your fixture list, plumbing sketches, PDFs, or CAD files. We confirm the sheets, the standards, and the date, and reply within 24 hours." },
  faqs: {
    title: "Frequently Asked Questions About Plumbing Drafting",
    items: [
      { question: "What are plumbing drafting services?", answer: "We prepare drawings for water supply, drainage, vents, and rainwater. They show pipes, fixtures, and equipment with sizes, slopes, and levels. Your engineer provides the design. Our drawings are used for permits, prices, installation, and later maintenance." },
      { question: "Which plumbing drawings can you prepare?", answer: "Floor plans, riser diagrams, isometric views, drainage plans, details, and as-built drawings." },
      { question: "What do you need to begin?", answer: "The building plans, a fixture list, and your sketch or markup." },
      { question: "Which plumbing codes do you follow?", answer: "The code your engineer names for the project." },
      { question: "Can you draw isometrics for prefabrication?", answer: "Yes, with lengths, fittings, and parts lists." },
      { question: "Which files do you deliver?", answer: "DWG and PDF as standard, and RVT when you need a model." },
      { question: "How long does it take?", answer: "Small sets take a few days. The date is part of your quote." },
      { question: "Do you size the pipes?", answer: "No. We show the sizes that your engineer has approved." },
    ],
  },
  start: { title: "Ready to Begin Your Plumbing Drawings?", text: "Tell us which systems you need and when the drawings are due. We suggest a sheet list and send a clear quote within one working day.", image: img("draw-riser") },
});

const shopDrawings = build({
  hero: {
    eyebrow: "Drawings for workshop and site",
    title: "Shop Drawing Services for Fabrication, Installation, and Every Building Trade",
    text: "We prepare detailed shop drawings for contractors, fabricators, and suppliers. Dimensions, materials, connections, and parts lists are complete, so your workshop can produce and your crew can install without waiting for answers.",
    inputsLabel: "Shop drawings for these trades",
    inputs: ["Structural steel", "Concrete and rebar", "HVAC", "Electrical", "Plumbing", "Fire protection", "Millwork"],
    image: img("draw-rebar"),
  },
  clients,
  intro: {
    title: "Shop Drawings That Connect Design and Production",
    text: "Design drawings explain what a building should be. Shop drawings explain how each part is made. They show cuts, holes, joints, materials, and tolerances, and they are the last check before money is spent on production.\n\nWe read the approved design, compare it with your products and your way of working, and prepare sheets for each trade. Where the design leaves a question open, we ask before we draw.\n\nEvery package is checked for dimensions, revisions, and conflicts with other trades. You receive clean PDF and DWG files for approval, and after the comments are included, a final set for your workshop.",
    image: img("draw-isometric"),
  },
  offerings: {
    label: "What we do",
    title: "Shop Drawings for Every Trade",
    text: "Order one trade or combine several. All sheets follow the same numbering and the same standard, so approvals, deliveries, and installation stay easy to follow.",
    items: [
      { icon: "building", title: "Structural Shop Drawings", text: "Steel assemblies, connections, reinforcement, and precast parts with marks and lists.", href: "/services/structural-bim-modeling", image: "" },
      { icon: "settings", title: "Mechanical Shop Drawings", text: "Ducts, pipe spools, hangers, and equipment connections with sizes, levels, and parts lists for fabrication.", href: "/services/mechanical-drafting-services", image: "" },
      { icon: "zap", title: "Electrical Shop Drawings", text: "Tray and conduit layouts, electrical rooms, and panel details with dimensions, supports, and clear distances.", href: "/services/electrical-drafting-services", image: "" },
      { icon: "droplet", title: "Plumbing Shop Drawings", text: "Water and waste pipes with slopes, sleeves, isometric views, and fitting lists.", href: "/services/plumbing-drafting-services", image: "" },
      { icon: "shield", title: "Fire Protection Shop Drawings", text: "Sprinkler mains, branches, and heads with pipe lengths, hangers, and levels.", href: "", image: "" },
      { icon: "home", title: "Millwork and Casework Drawings", text: "Cabinets, counters, and wall panels with joints, materials, and hardware.", href: "", image: "" },
    ],
  },
  helper: { title: "Not Sure Which Service Your Project Needs?", text: "Send us your design drawings, specifications, or a short description. We tell you which shop drawings are required and send a detailed quote within 24 hours." },
  detailing: {
    label: "Why us",
    title: "Why Teams Order Their Shop Drawings Here",
    html: "",
    image: img("draw-millwork"),
    points: [
      "We read the complete design first, so contradictions are found before production begins.",
      "Each trade is drawn by people who know its materials, tools, and typical connections.",
      "Drawings are compared with the other trades, so parts fit together on site and not only on paper.",
      "Marks, parts lists, and revisions follow one clear system that your workshop can trust.",
      "Comments from the approval are collected in one list and answered point by point.",
      "Urgent areas can be drawn first, so production and deliveries stay on schedule.",
    ],
  },
  industries: {
    label: "Sectors",
    title: "Projects We Prepare Shop Drawings For",
    items: [{ icon: "home", title: "Residential" }, { icon: "clipboard", title: "Education" }, { icon: "building", title: "Commercial" }, { icon: "key", title: "Hotels" }, { icon: "shield", title: "Medical" }, { icon: "factory", title: "Industrial" }],
  },
  coverage: { title: "Shop Drawings for Contractors in Many Countries", html: p("We work online with contractors, fabricators, and suppliers. Units, material grades, and drawing standards are set up for the country where the parts are made and installed."), ...draftingPlace("The work on your shop drawings") },
  banner: { title: "Have a Design Ready for Shop Drawings?", text: "Send your design drawings and specifications. We confirm the trades, the sheets, and the dates, then reply with a clear quote within 24 hours." },
  projects: {
    title: "Shop Drawing Project Examples",
    text: "These sample entries show how your own shop drawings will look here, with a picture, a short text, and four quick facts about each project.",
    items: [
      project("Concrete Beam Reinforcement", "draw-rebar", "Example entry. Reinforcement drawings and bending schedules for the beams of an office building, delivered floor by floor.", "Chicago, USA", "140,000 sq. ft.", "Commercial", "Rebar drawings"),
      project("Hotel Reception Millwork", "draw-millwork", "Example entry. Reception desk, wall panels, and bar with joints, material list, and hardware, prepared for the joiner and the interior designer.", "Dubai, UAE", "6,200 sq. ft.", "Hospitality", "Millwork drawings"),
      project("Warehouse Sprinkler System", "draw-sprinkler", "Example entry. Sprinkler mains and branches with lengths, hangers, and levels. The layout was checked against lights and steel beams before the pipes were cut.", "Leeds, UK", "310,000 sq. ft.", "Industrial", "Fire protection"),
      project("Hospital Duct Package", "draw-duct", "Example entry. Duct parts and hanger plans for two hospital floors, sorted by delivery so each area could be installed in one step.", "Munich, Germany", "88,000 sq. ft.", "Healthcare", "HVAC shop drawings"),
    ],
  },
  articles: { title: "Articles About Shop Drawings", text: "Short articles about approvals, revisions, and drawings for different trades, written for contractors and fabricators." },
  closing: { title: "Tell Us Which Shop Drawings You Need", text: "Send us your design drawings, the trade, and your production date. We check the files and reply with a sheet list, a fixed price, and a delivery date within 24 hours." },
});

const bimCoordination = build({
  hero: {
    eyebrow: "One model for every trade",
    title: "BIM Coordination Services That Bring Architecture, Structure, and MEP Together",
    text: "We collect the models of all trades, place them in one shared file, and keep them in step while the design moves forward. You receive a short list of real problems, a person responsible for each one, and a date by which it has to be solved. Your designers, engineers, and contractors discuss the same view, so decisions are made in the meeting and not weeks later on a ladder.",
    inputsLabel: "We coordinate from the files you already have",
    inputs: ["Revit models", "IFC files", "AutoCAD drawings", "Tekla models", "Point clouds", "PDF sets"],
    image: img("coord-model"),
  },
  clients,
  intro: {
    title: "What Is BIM Coordination?",
    text: "BIM coordination is the work between the models. Each trade designs its own part well, but nobody owns the space where the parts meet. A coordinator puts the models together, compares them, and leads the team to one solution that everyone can build.\n\nThis work starts with simple rules: a shared origin point, clear file names, and fixed upload days. After that, the models are reviewed in a steady rhythm until every floor is signed off and the drawings can be issued.",
    image: img("clash-matrix"),
  },
  offerings: {
    label: "What we do",
    title: "Our Coordination Services",
    text: "",
    items: [
      { icon: "layers", title: "Combined Project Models", text: "We join the files of all trades in one model, check their position, and update it after each upload. Your whole team can open it without special software.", href: "", image: "" },
      { icon: "search", title: "Clash Checks by Discipline", text: "Tests are set up for pairs that matter, such as ducts and beams or pipes and cable trays. We sort the results, so you see causes and not a list of duplicates.", href: "/services/clash-detection-services", image: "" },
      { icon: "users", title: "Online Meetings", text: "We prepare the views, lead the discussion, and send the decisions on the same day.", href: "", image: "" },
      { icon: "droplet", title: "MEP Space Planning", text: "We plan zones for ducts, pipes, and trays above ceilings before anyone draws the final route.", href: "/services/mep-coordination-services", image: "" },
      { icon: "grid", title: "Openings and Sleeves", text: "Every hole in a wall or slab is listed with its size and level, ready for the structural engineer.", href: "", image: "" },
      { icon: "clipboard", title: "Coordination Drawings", text: "Combined plans and sections show all services with heights, so installers know who goes first.", href: "", image: "" },
    ],
  },
  helper: { title: "Not Sure How Much Coordination Your Project Needs?", text: "Send us the models or drawings you have today. We look at the open points, suggest a sensible scope, and send a clear quote within 24 hours." },
  detail: {
    label: "Coordination workflow",
    title: "A Steady Weekly Rhythm Keeps the Model Useful",
    html: p(
      "Coordination fails when it is done once, at the end, with a huge report. We work in short rounds. On a fixed day all trades upload their files. We combine them, run the checks, and look at the results ourselves before anyone else has to. What remains is a list that a busy team can finish in a week.",
      "Every point in the list has a number, a picture, a place in the building, and one responsible trade. If two trades have to decide together, we show two possible solutions with their effect on ceiling height and access. This turns a long discussion into a simple choice, and the result is written down where everybody can find it.",
      "At the end of each round you see how many points are new, solved, and still open. The trend tells you honestly if a floor will be ready in time. When it is, we mark the area as approved, freeze the routes, and prepare the drawings for the workshop and the site.",
    ),
  },
  audience: {
    label: "Who we help",
    title: "Coordination Support for Every Role on the Project",
    text: "",
    items: [
      { icon: "pencil", title: "Architects", text: "Your ceilings, shafts, and room heights stay as you designed them. We show early where a service needs more space, with a view and a suggestion, so you can protect the important rooms and adjust the others while changes are still easy. You keep control of the design and do not have to search through five models for one problem." },
      { icon: "building", title: "Structural Engineers", text: "You receive one organized list of openings with sizes, levels, and grid positions. Beams and walls that cannot be cut are marked from the start, and the other trades plan around them. When a large opening is unavoidable, you hear about it early enough to check the loads and adapt the reinforcement without pressure." },
      { icon: "settings", title: "MEP Engineers", text: "We reserve zones for ducts, pipes, and trays before the detailed routes are drawn. Your team sees the beams, the insulation, and the space needed for maintenance in one view. Fewer routes have to be drawn twice, and your calculations stay valid because major changes are known early." },
      { icon: "helmet", title: "General Contractors", text: "You get a clear status for each floor and know which areas are ready for work. Open points have an owner and a date, so your site meetings are shorter. The combined model also helps you plan the order of trades in narrow corridors, where the installation sequence often matters more than the design." },
      { icon: "wrench", title: "Trade Contractors", text: "Your crew receives routes that have already been checked against the other trades. Hangers, heights, and access are visible before parts are ordered. You can prepare more in the workshop, carry less to the site, and avoid the discussion about who has to move when two systems meet." },
      { icon: "key", title: "Owners and Developers", text: "You do not need to read models to follow the progress. We send a short summary with pictures, open decisions, and their effect on the schedule. After handover you own a coordinated model that shows what is behind walls and ceilings, which is helpful for maintenance and later changes." },
    ],
  },
  process: {
    label: "How it works",
    title: "Our Coordination Process in Six Steps",
    text: "The same six steps are used on small and large projects. Only the number of rounds changes. You know at any time where your project stands and what comes next.",
    image: img("clash-report"),
    steps: [
      { title: "Start Meeting", text: "We agree on goals, trades, areas, and dates. One page records who delivers which file, and on which day of the week." },
      { title: "Model Check", text: "We test every file for origin, levels, and missing parts, then tell each author what to correct before the first round." },
      { title: "Combined Model", text: "All trades come together in one file with clear colors and saved views for each floor and zone." },
      { title: "Clash Review", text: "We run the tests, remove false results, and group the rest by cause, so the team sees what really has to be solved." },
      { title: "Solutions Meeting", text: "We go through open points online, compare options, and write down the decision, the responsible trade, and the date." },
      { title: "Approval and Handover", text: "Finished areas are signed off. You receive the final model, the closed list, and coordinated drawings for the site." },
    ],
    note: "",
  },
  detailing: {
    label: "Why us",
    title: "Why Project Teams Let Us Lead Their Coordination",
    html: "",
    image: img("mech-pipes"),
    points: [
      "You work with one contact person who knows your building and is present in every meeting.",
      "We look at each result before we report it, so nobody wastes time on clashes that are not real.",
      "Our suggestions consider insulation, hangers, slopes, and access, not only free space in the model.",
      "Reports are short, have pictures, and can be understood without BIM knowledge.",
      "We work with Revit, Navisworks, IFC, and BCF, so your partners can keep the software they use.",
    ],
  },
  banner: { title: "Ready to Bring Your Models Together?", text: "Send us your current files or a short description. We check them for free and reply with a scope, a rhythm, and a price within 24 hours." },
  industries: {
    label: "Sectors",
    title: "Building Types That Gain Most From Coordination",
    text: "The more systems share one ceiling, the more coordination pays off. Hospitals and laboratories have dense corridors. Hotels repeat the same bathroom a hundred times, so one mistake is copied as often. Offices need flexible floors with low ceilings. We adapt the tests, the zones, and the meeting rhythm to the type of building you are planning.",
    items: [{ icon: "building", title: "Offices and Retail" }, { icon: "shield", title: "Hospitals" }, { icon: "clipboard", title: "Schools" }, { icon: "key", title: "Hotels" }, { icon: "home", title: "Apartments" }, { icon: "factory", title: "Industrial" }],
  },
  projects: {
    label: "Projects",
    title: "BIM Coordination Project Examples",
    items: [
      project("Hospital Corridor Zones", "mep-duct", "Example entry. Ducts, medical gas, pipes, and trays in narrow hospital corridors, coordinated floor by floor with fixed zones for each trade.", "Boston, USA", "180,000 sq. ft.", "Healthcare", "MEP coordination"),
      project("Office Tower Model", "massing", "Example entry. Architecture, steel, and building services of an office tower joined in one model, with weekly rounds until every typical floor was approved.", "London, UK", "320,000 sq. ft.", "Commercial", "Full coordination"),
      project("School Plant Room", "mep-plant", "Example entry. Boilers, pumps, and air units placed in a small plant room, with clear paths for service and replacement.", "Munich, Germany", "64,000 sq. ft.", "Education", "Plant room model"),
      project("Hotel Bathroom Shafts", "plumb-bath", "Example entry. Water, waste, and air lines in the shafts of a typical hotel floor, solved once and repeated on every level.", "Dubai, UAE", "210,000 sq. ft.", "Hospitality", "Typical floor"),
    ],
  },
  coverage: { title: "BIM Coordination for Teams in Different Cities", html: p("Most project teams no longer sit in one office. We bring architects, engineers, and contractors together online, whatever city they work in. Meetings are planned in your time zone and recorded as a short list of decisions, so people who could not attend know exactly what was agreed."), ...draftingPlace("Coordination work") },
  faqs: {
    label: "FAQ",
    title: "Questions About BIM Coordination",
    items: [
      { question: "When should coordination begin?", answer: "Start when the main routes and the structure are known, usually during design development. At this point a change costs a few minutes in the model. If your project is already further along, we can begin with the most crowded areas, such as corridors, shafts, and plant rooms." },
      { question: "What is the difference between coordination and clash detection?", answer: "Clash detection is a test that finds conflicts. Coordination is the complete process around it: rules, meetings, decisions, and follow-up until the conflict is solved." },
      { question: "Do all partners need the same software?", answer: "No. Revit, Tekla, AutoCAD MEP, and other programs can export IFC or NWC files. We combine these formats and send comments back as BCF or PDF." },
      { question: "How often do you hold meetings?", answer: "Once a week is normal while the design is moving. In quiet phases every second week is enough. Short projects may need only two or three meetings." },
      { question: "Can you also correct the models?", answer: "Yes. If you wish, we change the MEP routes ourselves and send them to your engineer for approval. Otherwise each trade corrects its own model." },
      { question: "What do we receive at the end?", answer: "The combined model in NWD or IFC, the closed list of points with all decisions, and coordinated plans and sections if they are part of the scope." },
    ],
  },
  articles: { title: "Articles About BIM Coordination", text: "" },
  closing: { title: "Tell Us About the Project You Want to Coordinate", text: "Share your models, the trades involved, and your key dates. We review the files, point out the first critical areas, and send a fixed quote within 24 hours. The first look at your project is free and without obligation." },
});

const clashDetection = build({
  hero: {
    eyebrow: "Find it before you build it",
    title: "Clash Detection Services for Conflict-Free Buildings",
    text: "We find the places where ducts, pipes, trays, and beams want the same space, while they are still only lines in a model. Each conflict is checked by a person, sorted by importance, and sent to the right trade with a picture and a suggestion, so your crew can install without surprises.",
    inputsLabel: "Disciplines we coordinate",
    inputs: ["Architecture", "Structure", "HVAC", "Plumbing", "Electrical", "Fire protection"],
    image: img("mech-clash"),
  },
  clients,
  intro: {
    title: "What Clash Detection Is, and Why It Belongs in the Design Phase of Every Project",
    text: "Clash detection compares the 3D models of different trades and marks every point where two elements overlap or come too close. Software finds the overlaps in minutes. Deciding which ones matter takes people who know how a building is put together.\n\nA conflict found in the model is moved with a few clicks. The same conflict found on site stops two crews, delays a third, and may need new parts. That is why the check should run early and be repeated.",
    image: img("mep-systems"),
  },
  offerings: {
    label: "What we do",
    title: "Clash Detection for Every Discipline",
    text: "Order a single check before a deadline, or let us follow your project from the first model to the last floor. These are the services our clients use most.",
    items: [
      { icon: "building", title: "Structure and MEP", text: "Ducts and pipes are compared with beams, columns, and slabs, including insulation and the space that hangers need.", href: "", image: "" },
      { icon: "swap", title: "MEP Against MEP", text: "Air, water, power, and sprinklers often share one ceiling. We show who crosses whom, and which route is easiest to move.", href: "/services/mep-clash-detection-services", image: "" },
      { icon: "home", title: "Architecture and MEP", text: "We check ceilings, doors, shafts, and wall openings, so services fit behind the finishes the architect has planned.", href: "", image: "" },
      { icon: "ruler", title: "Clearance and Access", text: "Valves, filters, and panels need free space in front of them. We test these zones like real objects and report each blocked one.", href: "", image: "" },
      { icon: "list", title: "Reports With Priorities", text: "Conflicts are grouped by cause and sorted by effect, so your team solves the important ones first.", href: "", image: "" },
      { icon: "check", title: "Repeat Checks", text: "After each update we test again, close solved points, and warn you if a correction has created a new conflict.", href: "", image: "" },
    ],
  },
  helper: { title: "Not Sure Which Check Your Model Needs?", text: "Send us your files and the stage of the project. We suggest the right tests, name the trades involved, and send a quote within 24 hours." },
  detail: {
    label: "Navisworks clash detection",
    title: "Navisworks Checks With Rules That Fit Your Building",
    html:
      p("Navisworks can compare thousands of elements in a short time. Without good rules, it also reports thousands of points that nobody needs. We prepare search sets, tolerances, and test pairs for your project before the first run, and we save them, so every later check is comparable.", "We look at three kinds of conflicts:") +
      ul("Hard clashes, where two elements occupy the same space, for example a pipe that runs through a beam", "Clearance clashes, where the space for insulation or maintenance is too small", "Time clashes, where two trades need the same area in the same week") +
      p("You do not need a Navisworks license. Reports can be opened as PDF or Excel files, and the combined model can be viewed with a free viewer. Teams that work in the cloud receive the points as issues in their own system, linked to the right view and the responsible person.", "The settings stay with your project. If you continue the checks with your own team later, you take over the complete file."),
  },
  compare: {
    label: "Before and after",
    title: "The Same Corridor, Before and After",
    text: "This example model shows a typical ceiling zone. On the left, every trade has taken the shortest way. On the right, the routes have been planned together.",
    before: img("clash-before"),
    beforeLabel: "Before",
    beforeText: "The duct runs through the beam zone, pipes cross the duct, and the cable tray has no free path.",
    image: img("clash-after"),
    afterLabel: "After",
    afterText: "The duct is below the beams, pipes run next to each other, and the tray has its own level.",
    items: [
      { icon: "search", title: "Found Early", text: "Conflicts appear on the screen, not on the ladder." },
      { icon: "layers", title: "Clear Zones", text: "Each trade has a fixed level above the ceiling." },
      { icon: "wrench", title: "Easy Access", text: "Valves and filters can be reached for service." },
      { icon: "clock", title: "Steady Progress", text: "Crews follow one another without waiting or removing finished work." },
    ],
  },
  process: {
    label: "How it works",
    title: "Our Clash Detection Process From File to Fix",
    text: "Four steps lead from separate models to an approved ceiling. The steps are repeated until no important conflict is open.",
    image: "",
    steps: [
      { title: "Collect and Prepare", text: "We bring your models into one file, check origin and levels, and look for missing parts. If something does not fit, we tell the author before testing, because wrong positions create false results." },
      { title: "Test and Sort", text: "We run the agreed tests, remove false results, and group points that have the same cause, so one decision can close many of them." },
      { title: "Report and Discuss", text: "You receive a list with pictures, locations, and priorities. In a short online meeting, the trades agree on who will move." },
      { title: "Correct and Repeat", text: "After the models are updated, we test again and compare the result with the last round. Solved points are closed, and anything new is marked. This continues until the area can be approved for drawings." },
    ],
    note: "Small projects often need two rounds. Larger buildings are checked floor by floor, every week or two.",
  },
  detailing: {
    label: "Why us",
    title: "Reports Your Team Can Act On",
    html: p("A list of four thousand clashes helps nobody. We see our task as finished only when your team knows what to do next. That is why we spend more time on sorting the results than on running the test.", "Our coordinators also know how systems are installed. They can tell a harmless overlap from a problem that will stop the work, and they suggest a solution that can be built. This is what you can count on:"),
    image: img("clash-report"),
    points: [
      "Every point has a number, a picture, a grid position, and one responsible trade, so nobody has to ask.",
      "Priorities show which conflicts affect the structure, the ceiling height, or the schedule.",
      "Each new report starts with the changes since the last one: closed, open, and new points.",
    ],
  },
  banner: { title: "Want to See What Your Model Is Hiding?", text: "Send us your models or a link to your shared folder. We take a first look, tell you which areas are critical, and reply with a clear quote within 24 hours. You decide afterwards." },
  pair: {
    items: [
      { title: "Clash Detection During Design", html: p("In the design phase, the aim is to keep space free. We check main routes, shafts, and plant rooms, while walls can still move and beams can change their height. Engineers see quickly if a concept works, and architects keep the ceilings they have promised to their client. The result is a tender set with fewer open questions.") },
      { title: "Clash Detection Before Installation and Fabrication", html: p("Before parts are ordered, the check becomes more precise. We include hangers, insulation, flanges, and the real sizes of selected products. Contractors get routes that can be prepared in the workshop, and the site team receives drawings with confirmed heights for every trade.") },
    ],
  },
  industries: {
    label: "Sectors",
    title: "Buildings Where Clash Checks Are Worth It",
    text: "Any building with a suspended ceiling can have conflicts. The check is most valuable where many systems meet in a small space, and where work has to continue without interruption.",
    items: [{ icon: "shield", title: "Hospitals and Laboratories" }, { icon: "building", title: "Office Buildings" }, { icon: "key", title: "Hotels and Restaurants" }, { icon: "clipboard", title: "Schools and Campuses" }, { icon: "home", title: "Residential Towers" }, { icon: "factory", title: "Factories and Data Centers" }],
  },
  projects: {
    label: "Projects",
    title: "Clash Detection Project Examples",
    items: [
      project("Laboratory Ceiling Check", "mep-duct", "Example entry. Supply air, exhaust air, gas, and water lines above laboratory rooms, tested every week with clearance rules for valves.", "Boston, USA", "90,000 sq. ft.", "Healthcare", "MEP clash checks"),
      project("Apartment Tower Shafts", "plumb-drain", "Example entry. Waste pipes and ventilation shafts compared with the concrete structure. Openings were confirmed before the first slab was poured.", "Toronto, Canada", "210,000 sq. ft.", "Residential", "Structure and MEP"),
      project("Data Center Trays", "mep-electrical", "Example entry. Cable trays, cooling pipes, and sprinklers sorted into levels, with free access to each cabinet row.", "Frankfurt, Germany", "130,000 sq. ft.", "Industrial", "Clearance checks"),
      project("Hotel Corridor Review", "mech-pipes", "Example entry. Chilled water pipes, ducts, and trays above guest room corridors, solved once for a typical floor and then repeated.", "Dubai, UAE", "240,000 sq. ft.", "Hospitality", "Typical floor check"),
    ],
  },
  reviews: { title: "What Our Clients Say" },
  coverage: { title: "Clash Detection for Projects in Any Location", html: p("The check needs only your models and a stable connection. We work with design offices and contractors in many countries and adapt units, fire rules for openings, and report language to the place where the building will stand. Files are exchanged through your own platform or a protected folder."), ...draftingPlace("A clash check") },
  faqs: {
    label: "FAQ",
    title: "Questions About Clash Detection",
    items: [
      { question: "Which files do you need for a check?", answer: "Send one 3D model for each trade. Revit, IFC, NWC, Tekla, and 3D DWG files all work. If a trade exists only in 2D, we can model it first. Please include the levels, the grid, and a short note that explains which areas are most urgent for your schedule." },
      { question: "How long does one check take?", answer: "A small building can be tested and sorted within a few days. Larger projects are divided into floors or zones, and each zone gets a fixed date." },
      { question: "What is a tolerance?", answer: "It is the overlap we allow before a point is reported. A small tolerance hides contacts that do not matter in practice." },
      { question: "Can you solve the clashes too?", answer: "Yes. We can move the MEP routes in your model and send the changes to your engineer for approval." },
      { question: "Do you check 2D drawings?", answer: "Yes. We build simple 3D models from your plans and sections, then test them in the same way." },
    ],
  },
  articles: { title: "Articles About Clash Detection", text: "" },
  closing: { title: "Send Us Your Models and See the Conflicts Before the Site Does", text: "Share the models you have and the date that matters most. We tell you which trades should be tested first, how many rounds make sense, and what the work will cost. You receive this reply within 24 hours, free of charge.\n\nMissing a model for one trade? We can create it from your drawings." },
});

const bimConsulting = build({
  hero: {
    eyebrow: "Advice and practical help",
    title: "BIM Consulting Services for Teams That Want Simple Rules",
    text: "BIM should make projects easier. Often it does the opposite: too many rules, models nobody opens, and staff who feel left alone with new software. We help architects, engineers, contractors, and owners to choose what they really need. Together we set goals, write short standards, build clean templates, and train your people on their own projects, until the new way of working feels normal.\n\nOur advice comes from daily production work. We model, draw, and coordinate buildings ourselves, so we know which ideas survive a busy week and which stay on paper. You can ask us for one workshop, a complete plan for your office, or support during a single project with special BIM requirements.",
    inputsLabel: "Who we support",
    inputs: ["Architects", "Engineers", "Contractors", "Building owners"],
    image: img("arch-night"),
  },
  clients,
  intro: {
    title: "What a BIM Consultant Does for Your Office and Your Projects",
    text: "A BIM consultant looks at how information moves through your projects. Who creates it, who needs it, and where does it get lost? The answers show which software, rules, and skills will help, and which would only cost money.\n\nWe begin by listening. Your drafters, project leads, and site managers tell us what slows them down. We look at two or three finished projects and compare the models with the drawings that were issued.\n\nAfter that, you receive a short plan in plain language. It names a few steps, in the right order, with the time and cost of each. You can carry it out alone or with our help. We stay available for questions, review the first projects, and adjust the rules where daily work shows that something does not fit. The aim is always the same: your team should be able to continue without us.",
    image: img("arch-building"),
  },
  offerings: {
    label: "What we do",
    title: "BIM Consulting Services for Offices and Projects",
    text: "",
    items: [
      { icon: "search", title: "Review of Your Current Way of Working", text: "We study your files, templates, and habits, and talk with the people who use them. You receive an honest picture with strengths, gaps, and quick improvements.", href: "", image: "" },
      { icon: "clipboard", title: "BIM Execution Plans for Projects and Tenders", text: "We write the plan your client asks for: goals, roles, exchange dates, and model detail. It stays short enough that the project team really reads it and uses it.", href: "", image: "" },
      { icon: "list", title: "Office Standards and Naming Rules", text: "Names, line weights, views, and folder structures are defined once. A new colleague understands a project on the first day and delivers sheets that match all others.", href: "", image: "" },
      { icon: "cube", title: "Revit Templates and Families", text: "We build a template with your title blocks, views, schedules, and the families you use every week. New projects start with a clean file and not with an old copy.", href: "/services/revit-drafting-services", image: "" },
      { icon: "users", title: "Training on Your Own Projects", text: "Short lessons replace long courses. Your team learns on its current project, with exercises for each role and a contact for questions afterwards.", href: "", image: "" },
      { icon: "layers", title: "Coordination and Model Checks", text: "We set up clash tests, review rounds, and quality checks, then lead the first meetings until your own coordinator takes over.", href: "/services/bim-coordination-services", image: "" },
    ],
  },
  helper: { title: "Not Sure Where to Start With BIM?", text: "Tell us how you work today and what annoys you most. We suggest a small first step and send a quote within 24 hours." },
  benefits: {
    title: "Why Offices Choose Us for BIM Consulting",
    text: "Good advice should be easy to follow. We avoid thick manuals and expensive software lists. Each step has a clear purpose, and you see the result in your next project. Here is what makes our work different.",
    image: "",
    items: [
      { title: "We Work in Production", text: "Our consultants build models and drawings every week. The advice is based on real deadlines and real files. If a rule does not help a drafter at five in the afternoon, we do not recommend it." },
      { title: "Plain Language for All Participants", text: "No long lists of abbreviations. We explain every term once, and we write rules so that site managers and clients understand them too." },
      { title: "Small Steps With Visible Results", text: "We change a few things at a time. After each step you can see what has become faster or clearer, and decide if you want to continue with the next one." },
      { title: "Independent Software Advice", text: "We do not sell licenses. If your present software is good enough, we tell you so, and we show you how to use it better than before." },
      { title: "Support After the First Project", text: "Questions come when the work begins. We stay reachable by phone and email, and we review the first live models." },
      { title: "Everything Belongs to Your Office", text: "Templates, families, and standards are handed over as open files. Your team can change them at any time, without asking us first." },
    ],
  },
  improvements: {
    label: "Benefits",
    title: "What Changes When BIM Is Set Up Well",
    text: "You will notice it in small things first. Files open faster, sheets look the same, and fewer people ask where the latest version is. Later, the larger effects appear: better tenders, calmer deadlines, and clients who trust your information because it has been right every time.",
    items: [
      { icon: "check", title: "Fewer Corrections", text: "Plans, sections, and schedules come from one model. When something changes, it changes everywhere, so sheets no longer contradict each other." },
      { icon: "clock", title: "Faster Starts", text: "A ready template replaces days of preparation. Your team begins with the design and not with settings." },
      { icon: "users", title: "Easier Teamwork", text: "Everyone knows where files are, what they are called, and who may change them. Holidays stop being a risk." },
      { icon: "list", title: "Reliable Quantities", text: "Areas, doors, and materials can be counted from the model, which supports your cost estimates." },
      { icon: "eye", title: "Clearer Decisions", text: "Clients see rooms in 3D and understand options quickly. Meetings end with an answer and not a question." },
      { icon: "send", title: "Stronger Tenders", text: "With a tested plan and clean sample files, you can answer BIM requirements with confidence." },
    ],
  },
  pair: {
    title: "Consulting for Each Stage, From the First Idea to Building Operation",
    items: [
      { title: "Before the Project Begins", html: p("The best time for clear rules is before the first model exists. We read the requirements of your client and explain what they mean for your team. Then we write the execution plan, agree on the level of detail for each stage, and prepare the shared folder with the right access for all partners. A short start meeting makes sure that everyone has understood the plan. Open questions are answered at that point, and nobody has to rebuild a model later because a rule was missing.") },
      { title: "While the Design Is Moving", html: p("During design we act as a quiet helper in the background. We check models at fixed dates, show problems with names and file structure, and prepare the coordination meetings. If a partner delivers a file that does not follow the plan, we speak with them directly. Your team receives a short list of points and can stay with its own work. You also see early if the promised information will be ready for the next stage.") },
      { title: "At Handover and in Operation", html: p("Owners need information they can use for many years. We check if rooms, equipment, and documents are complete, and if their names match the system used for maintenance. Extra detail that only served the construction work is removed, so the file becomes lighter. Finally, we show the people who run the building how to find a valve, a warranty, or a room size in the model. A short written guide stays with them, and new employees can use it without a training course.") },
    ],
  },
  industries: {
    label: "Sectors",
    title: "Who Asks for Our BIM Consulting",
    text: "We advise small offices with five people as well as larger project teams. The building type influences the rules: a hospital needs detailed room data, a housing project needs fast repetition, and a factory needs space for machines.",
    items: [{ icon: "pencil", title: "Architecture and Design Offices" }, { icon: "settings", title: "Engineering Companies" }, { icon: "helmet", title: "Contractors and Builders" }, { icon: "bank", title: "Public Building Owners" }, { icon: "home", title: "Housing Companies" }, { icon: "factory", title: "Industrial Clients" }],
  },
  projects: {
    label: "Projects",
    title: "BIM Consulting Project Examples",
    items: [
      project("Template for a Small Architecture Office", "arch-plan", "Example entry. A new Revit template with title blocks, views, and door families for an office of eight people, followed by three short lessons.", "Dublin, Ireland", "8 people", "Architecture", "Template and training"),
      project("Execution Plan for a School Tender", "massing", "Example entry. A short BIM execution plan with roles, exchange dates, and model detail, written for the tender of a new school building.", "Hamburg, Germany", "84,000 sq. ft.", "Education", "Execution plan"),
      project("Standards for a Contractor", "site", "Example entry. Naming rules, folder structure, and weekly model checks, introduced on one live project and then used by all teams.", "Toronto, Canada", "Three project teams", "Construction", "Office standards"),
      project("Room Data for a Hospital Owner", "interior", "Example entry. Rooms and equipment in the handover model compared with the maintenance system, with all missing information listed and completed.", "Manchester, UK", "160,000 sq. ft.", "Healthcare", "Handover check"),
    ],
  },
  reviews: { title: "Feedback From Offices and Project Teams We Work With" },
  coverage: {
    title: "BIM Consulting Online, in Your Time Zone",
    html: p("Workshops, training, and reviews take place in short online sessions, so nobody has to travel and your people can continue with their work in between. We respect the rules of your country, for example:") + ul("National BIM guides and client requirements", "Local units, sheets, and symbols") + p("If a requirement is new to us, we read it first and tell you openly how much time we need."),
    note,
    endHtml: p("Is your country not on the list? Ask us, we are happy to help."),
  },
  faqs: {
    label: "FAQ",
    title: "Questions About BIM Consulting",
    items: [
      { question: "Is our office too small for BIM consulting?", answer: "No. Small offices often gain the most, because one good template helps everybody at once. A first project can be as small as a file review and a half-day workshop. You see the result quickly and decide afterwards if you want to go further." },
      { question: "How long does it take to introduce BIM?", answer: "A simple start needs a few weeks. Until all projects follow the new standard, several months are realistic, because people learn best on live work." },
      { question: "Do we have to buy new software?", answer: "Not always. We look at what you already own. If a change makes sense, we explain why and compare the real cost." },
      { question: "Can you help with a BIM requirement in a tender?", answer: "Yes. We read the documents, write the execution plan, and prepare sample files that show your client how you will work." },
      { question: "Do you follow ISO 19650?", answer: "We can set up naming, status codes, and exchange steps according to ISO 19650. We do not issue certificates, but we prepare your files for a review." },
    ],
  },
  closing: { title: "Tell Us What Should Become Easier in Your Daily Work", text: "Describe your office, your software, and the biggest problem you have with models or drawings. A few lines are enough.\n\nWe answer within 24 hours with first ideas, a suggestion for a small start, and a clear price. If we think you do not need a consultant, we will say that too, and tell you what you could try first with your own team." },
});

const simulation4d = build({
  hero: {
    eyebrow: "See the schedule before work begins",
    title: "4D Construction Simulation Services for Clear, Realistic Schedules",
    text: "We connect your 3D model with your construction schedule and turn both into a simulation. Your team sees week by week what will be built, where the crane stands, and which trades meet in the same area.",
    inputsLabel: "What we need for your simulation",
    inputs: ["3D model", "Primavera P6 file", "Microsoft Project file", "Excel schedule", "Site plan"],
    image: img("sim-4d"),
  },
  clients,
  intro: {
    title: "What 4D Construction Simulation Shows You",
    text: "A bar chart with six hundred lines is hard to read, even for experienced planners. In a 4D simulation, each line is linked to the parts of the building it describes. Time becomes the fourth dimension, and the schedule turns into a film of your construction site.\n\nMistakes that hide in a table become easy to see. A wall appears before the slab below it. Two crews need the same corridor in the same week. A delivery arrives when its storage area is still an open pit. You can correct these points while they cost nothing, and test a second sequence before you decide. The same simulation explains your plan to people who never read schedules.\n\nWe prepare simulations for tenders, for planning meetings, and for progress reviews during construction. You receive a video, still images, and the linked file, so your planners can continue to work with it.",
    image: img("sim-phases"),
  },
  offerings: {
    label: "What we do",
    title: "4D Simulation Services for Each Phase",
    text: "You can order a short film for a tender or a detailed simulation that is updated every month. We agree on the purpose first, because a film for neighbors needs other views than a study for crane operators. These four services cover most projects.",
    items: [
      { icon: "calendar", title: "Construction Sequences", text: "The complete building process from excavation to handover, shown week by week. Each activity has its own color, and dates are visible in every view of the film.", href: "", image: "" },
      { icon: "pin", title: "Site Logistics", text: "Cranes, storage, gates, and truck routes are placed in the model. You see when space becomes narrow, and how the site changes from one phase to the next.", href: "", image: "" },
      { icon: "compare", title: "Planned and Actual", text: "We compare the plan with the real progress and color the areas that are early, on time, or late, so a review meeting needs one picture.", href: "", image: "" },
      { icon: "megaphone", title: "Tender Films", text: "A short, clear film with titles that explains your method to the client and the jury.", href: "", image: "" },
    ],
  },
  helper: { title: "Not Sure if a 4D Simulation Is Worth It?", text: "Send us your model and your schedule, even if both are unfinished. We tell you honestly what a simulation would show and send a quote within 24 hours." },
  detailing: {
    label: "Why us",
    title: "Why Planners Use Our Simulations",
    html: "",
    image: img("sim-logistics"),
    points: [
      "We check the logic of your schedule before we animate it, and report what looks wrong.",
      "Your model is divided into the zones and stages your site team really uses, so the film matches the daily work on site.",
      "Cranes, scaffolding, and storage areas are included, because they decide if a plan is possible.",
      "Two or three sequences can be compared side by side with the same camera, so your team can choose based on what it sees and not on a feeling.",
      "Updates are simple: when dates change, we load the new schedule and create the film again.",
      "You receive the linked file as well as the video, so your own planners can continue with the simulation at any time.",
    ],
  },
  banner: { title: "Want to See Your Schedule in Motion?", text: "Send us your model and your schedule. We reply within 24 hours with a scope, a delivery date, and a price." },
  industries: {
    label: "Sectors",
    title: "Projects We Simulate in 4D",
    items: [{ icon: "building", title: "Office Towers" }, { icon: "home", title: "Residential" }, { icon: "shield", title: "Hospitals" }, { icon: "factory", title: "Industrial" }, { icon: "compare", title: "Infrastructure" }, { icon: "bank", title: "Work in Occupied Buildings" }],
  },
  coverage: { title: "4D Simulation for Construction Teams Around the World", html: p("We work online with contractors, planners, and owners. Calendars, holidays, working hours, and units are set for the place where you build, so the dates in the film are correct."), ...draftingPlace("A 4D simulation") },
  projects: {
    title: "4D Simulation Project Examples",
    text: "These sample entries show how your own simulations will look here, with a picture, a short description, and four quick facts about each project.",
    items: [
      project("Office Building Sequence", "sim-4d", "Example entry. Structure, facade, and interior work of an eight-storey office building, linked to a schedule of seven months.", "Chicago, USA", "160,000 sq. ft.", "Commercial", "Construction sequence"),
      project("City Site Logistics", "sim-logistics", "Example entry. Crane position, storage areas, and truck routes on a narrow city site, checked for each phase.", "London, UK", "95,000 sq. ft.", "Residential", "Logistics study"),
      project("Steel Hall Assembly Plan", "steel-frame", "Example entry. Columns, beams, and bracing shown in the order of assembly, with delivery groups for each working day. The crew used still images from the film as a daily guide.", "Leeds, UK", "120,000 sq. ft.", "Industrial", "Assembly sequence"),
      project("Hospital Extension Film", "sim-phases", "Example entry. A short tender film that explains how an extension can be built while the hospital stays open.", "Munich, Germany", "88,000 sq. ft.", "Healthcare", "Tender film"),
    ],
  },
  articles: { title: "Articles About Planning and 4D", text: "Short articles about schedules, site logistics, and working with models during construction." },
  closing: { title: "Tell Us About the Schedule You Want to See in 4D", text: "Send your model, your schedule, and the date of your next meeting. We check both files and reply within 24 hours." },
});

const cadToBim = build({
  hero: {
    title: "CAD to BIM Services for Clean, Usable Revit Models",
    text: "Your drawings hold years of knowledge, but flat lines cannot answer a question. We turn DWG, DXF, and PDF files into structured 3D models with real walls, doors, floors, and systems. You can cut a new section, count the windows, or check a ceiling height in seconds.\n\nArchitects, engineers, contractors, and building owners send us single floors as well as complete archives. We read the drawings first, tell you where they disagree, and model to the level of detail that your next step needs. You receive native Revit files, and IFC or NWC if your partners need them.",
    image: img("cad-split"),
  },
  clients,
  intro: {
    title: "",
    text: "Most offices have folders full of CAD files that nobody likes to open. Layers have strange names, dimensions were typed by hand, and the section shows a different window than the plan. Copying these lines into a new program does not solve the problem. It only moves it.\n\nThat is why we treat every conversion as a small investigation. We compare plans, sections, and elevations, set up correct levels and grids, and then build the model with real elements. Each open point is listed with a suggestion, so you can decide quickly and trust the result.",
    image: img("plan-to-model"),
  },
  industries: {
    title: "Buildings We Convert From CAD to BIM",
    text: "Old office plans, school extensions, hotel floors, and protected houses all come with their own drawing habits. We know the typical gaps in each kind of archive and ask for the missing information at the start, so your model is complete when you need it.",
    items: [{ icon: "building", title: "Office Buildings" }, { icon: "clipboard", title: "Schools and Universities" }, { icon: "bank", title: "Historic Buildings" }, { icon: "key", title: "Hotels" }, { icon: "home", title: "Homes and Apartments" }, { icon: "factory", title: "Factories and Warehouses" }],
  },
  offerings: {
    title: "CAD to BIM Services From Plan to Model",
    text: "Choose a simple model for early planning or a detailed one for construction. You can order one discipline or a complete building. The list shows what each service includes.",
    items: [
      { icon: "cube", title: "2D CAD to 3D Revit Models", text: "We take floor plans, sections, and elevations and rebuild the building in three dimensions. Walls get their real thickness and layers, doors and windows become families with sizes and marks, and floors sit on correct levels.\n\nThe finished file has clean views, clear names, and no imported leftovers. Your team can open it and continue on the same day.", href: "", image: "" },
      { icon: "file", title: "PDF to BIM Conversion", text: "When only a PDF or a scan of an old print exists, we set the scale with known dimensions and model from there. Unclear areas are marked in color, so you know which sizes should be checked on site.", href: "", image: "" },
      { icon: "pencil", title: "Architectural CAD to BIM", text: "We model walls, floors, roofs, stairs, ceilings, and openings, and prepare room names and areas. If you wish, we also place plans, sections, and door schedules on sheets with your title block.", href: "/services/architectural-bim-services", image: "" },
      { icon: "building", title: "Structural CAD to BIM", text: "Columns, beams, slabs, and foundations are modeled on your grid with the sizes from the structural drawings. Concrete and steel can be separated, which makes quantities and later checks simple.", href: "/services/structural-bim-modeling", image: "" },
      { icon: "settings", title: "MEP CAD to BIM", text: "Ducts, pipes, and cable trays follow the routes and sizes in your drawings. Where heights are missing, we suggest a level that fits the ceiling and mark it for your engineer.", href: "/services/mep-bim-services", image: "" },
      { icon: "layers", title: "Drawing Archives to BIM", text: "For owners with many buildings, we sort the existing files, agree on one template, and convert the buildings in groups. Every model then has the same structure, which helps your facility team to find information.", href: "", image: "" },
      { icon: "swap", title: "Updates of Existing Models", text: "Send us new CAD revisions, and we compare them with the model, change what is different, and return a short list of all changes.", href: "", image: "" },
    ],
  },
  audience: {
    label: "For offices, sites, and owners",
    title: "Who Uses Our CAD to BIM Services?",
    text: "People come to us at different moments of a project. These are the most common ones:",
    items: [{ icon: "pencil", title: "Architects who want to reuse old projects", text: "" }, { icon: "settings", title: "Engineers who need a model for checks", text: "" }, { icon: "helmet", title: "Contractors who plan work in 3D", text: "" }, { icon: "bank", title: "Owners who renew their building records", text: "" }, { icon: "home", title: "Developers who compare options for an extension", text: "" }],
  },
  advantages: {
    title: "One floor plan is enough to begin. You see the quality before you send the rest.",
    points: ["Every model is checked against the original drawings", "Open questions arrive as one short list", "Files in RVT, IFC, NWC, and DWG", "One contact person from the first file to delivery"],
  },
  improvements: {
    title: "Why Clients Send Us Their CAD Drawings",
    text: "We do not trace lines. We build models that people can work with.",
    items: [
      { icon: "search", title: "We Read Before We Model", text: "Plans, sections, and details are compared first. You learn about contradictions on the first days, not after the delivery." },
      { icon: "ruler", title: "True Dimensions", text: "Typed dimensions, measured lines, and grids are checked against each other. We never stretch a wall just to make it fit." },
      { icon: "layers", title: "Real Building Elements", text: "A wall is a wall and a door is a door. Schedules, quantities, and changes therefore work as expected." },
      { icon: "list", title: "Your Template and Names", text: "We use your Revit template, view names, and line styles. Without a template, we prepare a simple one for you." },
      { icon: "cube", title: "The Right Level of Detail", text: "You pay for what the next step needs. Simple areas stay light, important areas are modeled precisely." },
      { icon: "users", title: "People You Can Reach", text: "Questions go to the person who works on your model, and the answer comes back on the same working day." },
      { icon: "check", title: "Second Check by a Colleague", text: "Someone who did not model the building compares it with your drawings before it leaves our office." },
      { icon: "clock", title: "Delivery in Parts", text: "Large buildings arrive floor by floor. Your team can begin while we finish the remaining levels." },
      { icon: "shield", title: "Safe Handling of Files", text: "Your drawings are used only for your project. We can sign a confidentiality agreement before you send them." },
    ],
  },
  banner: { title: "Start With One Drawing and See What You Get", text: "Choose a typical floor and send it to us. We explain how we would model it, which information is missing, and what the complete building would cost. The offer is free, and you are not obliged to continue." },
  helper: { title: "Send your DWG or PDF and receive a quote within 24 hours.", text: "We answer with a scope, a level of detail, and a delivery date. No long forms, just your files and a short note." },
  coverage: { title: "CAD to BIM for Teams Near and Far", html: p("Drawings travel quickly. We convert files for offices in many countries and work with metric and imperial units, local sheet sizes, and different drawing languages."), ...draftingPlace("A conversion from CAD to BIM") },
  process: {
    label: "Simple and easy to follow",
    title: "How Your Drawings Become a Model",
    steps: [
      { icon: "upload", title: "Send Files", text: "Upload DWG, DXF, or PDF files and tell us what the model will be used for." },
      { icon: "search", title: "Review", text: "We check completeness, list open points, and confirm detail, price, and date." },
      { icon: "cube", title: "Modeling", text: "Levels, grids, and elements are built in Revit. You see a first area early and comment on it." },
      { icon: "check", title: "Check and Deliver", text: "The model is compared with your drawings, corrected, and sent in all agreed formats." },
    ],
  },
  projects: {
    title: "CAD to BIM Project Examples",
    text: "These sample entries show how your own conversions will look here, with a picture, a short description, and four quick facts.",
    items: [
      project("Apartment House From DWG", "cad-split", "Example entry. Plans and elevations of a six-storey apartment house converted to a Revit model with room areas.", "Lyon, France", "78,000 sq. ft.", "Residential", "CAD to Revit"),
      project("Office Floor From PDF", "plan-to-model", "Example entry. One office floor rebuilt from a scanned PDF. Uncertain sizes were marked and measured later by the client.", "Chicago, USA", "14,000 sq. ft.", "Commercial", "PDF to BIM"),
      project("School Structure", "concrete-frame", "Example entry. Concrete columns, beams, and slabs of a school modeled from old structural drawings as a base for an extension.", "Leeds, UK", "92,000 sq. ft.", "Education", "Structural model"),
      project("Hotel Building Services", "mep-systems", "Example entry. Ducts, pipes, and trays of two hotel floors modeled from CAD plans, with suggested heights for the engineer.", "Dubai, UAE", "60,000 sq. ft.", "Hospitality", "MEP model"),
    ],
  },
  articles: { title: "Reading About CAD, BIM, and Revit", text: "Short articles that help you prepare drawings, choose a level of detail, and plan the change from 2D to 3D." },
  closing: { title: "Send Your Drawings and Get a Quote", text: "Add your DWG, DXF, or PDF files and a short note about your goal. We check them and reply within 24 hours." },
  faqs: {
    title: "Questions About CAD to BIM",
    items: [
      { question: "What does CAD to BIM mean?", answer: "CAD to BIM means rebuilding flat drawings as a 3D model with information. Lines become walls, doors, beams, or pipes that know their size, material, and position. From this model you can create new plans, sections, and lists at any time." },
      { question: "Which files can you work with?", answer: "DWG, DXF, DGN, and PDF files are fine. Scans and photos of paper drawings also work if at least a few dimensions are readable." },
      { question: "Do you use automatic conversion?", answer: "No. Automatic tools copy mistakes and create elements that are hard to edit. Our modelers build the project by hand in Revit and use your drawings as a reference." },
      { question: "What happens if the drawings contradict each other?", answer: "We list the difference with a screenshot, suggest which version is more likely, and wait for your decision before we continue in that area." },
      { question: "How detailed will the model be?", answer: "That depends on your goal. LOD 200 is enough for early studies, LOD 300 suits planning and coordination, and LOD 350 or more is used for construction. We help you choose." },
      { question: "How long does a conversion take?", answer: "A single house needs a few working days. Larger buildings are delivered floor by floor, with a date for each part." },
      { question: "Can you also create new drawings from the model?", answer: "Yes. Plans, sections, elevations, and schedules can be placed on your sheets and exported as PDF and DWG." },
      { question: "Is a model from CAD the same as an as-built model?", answer: "Not always. Drawings show what was planned. If the building has changed, we recommend a laser scan or a few control measurements on site." },
      { question: "How do you calculate the price?", answer: "We look at the size, the disciplines, the quality of the drawings, and the level of detail. You then receive a fixed price." },
    ],
  },
  start: { title: "Ready to Turn Your CAD Files Into a Model?", text: "Share one drawing or a complete archive. We tell you what is possible, what it costs, and when you can have it. If a simple 2D cleanup is the better choice for you, we will say so." },
});

const scanToBim = build({
  hero: {
    eyebrow: "Point cloud to Revit",
    title: "Scan to BIM Services for Buildings That Already Exist",
    text: "A laser scan captures every corner of a building, but millions of points are hard to work with. We turn your scan data into a clean Revit model with walls, openings, structure, and building services, exactly where they are in reality. Architects, engineers, and owners use these models to plan renovations, extensions, and maintenance without another trip to the site.",
    image: img("scan-split"),
  },
  clients,
  intro: {
    title: "From a Cloud of Points to a Model You Can Use",
    text: "Old plans rarely tell the whole story. Walls were moved, ceilings were lowered, and pipes took a different route. A scan shows the real building, and our model makes this information easy to read.\n\nWe work with scans from your own surveyor or from a company near the building. Before we model, we check the position, the density, and the gaps in the cloud. Then we agree on what you need: only walls and floors, or also beams, pipes, and decoration. Nothing is modeled just because it can be seen.\n\nYou receive a file that fits your template, with a note about every area that the scanner could not see.",
    image: img("scan-building"),
  },
  offerings: {
    label: "What we do",
    title: "Our Scan to BIM Services",
    text: "Select the part that you need, or let us model the complete building. Each service can be ordered for one room, one floor, or a whole group of buildings, always with the same structure and the same checks.",
    items: [
      { icon: "cube", title: "Architectural Models From Scans", text: "Walls, floors, ceilings, stairs, doors, and windows are modeled at their real position. We keep small irregularities where they matter and straighten walls where you prefer a simpler model. The tolerance is agreed in writing, so everybody knows how close the model is to the scan. Room names and areas can be added.", href: "/services/architectural-bim-services", image: "" },
      { icon: "building", title: "Structural Models From Scans", text: "Visible columns, beams, slabs, and trusses are measured in the cloud and modeled with the closest standard profile. Your engineer gets a reliable base for calculations and new openings. Hidden elements are marked, not guessed.", href: "/services/structural-bim-modeling", image: "" },
      { icon: "settings", title: "MEP Models From Scans", text: "Ducts, pipes, trays, and equipment are modeled with sizes and heights. We sort them by system, so you can switch on only the ones you need. This is useful for plant rooms, hospitals, and factories, where a new pipe has to find its way between many old ones. Connection points are modeled with special care.", href: "/services/mep-bim-services", image: "" },
      { icon: "home", title: "As-Built Models for Renovation", text: "We separate existing, demolished, and new elements with Revit phases. Your design team can begin immediately and show clearly what stays and what goes. The old building remains in the file as a record, even after the work is finished.", href: "/services/as-built-bim-modeling", image: "" },
      { icon: "bank", title: "Historic Buildings", text: "Curved vaults, uneven walls, and carved details need patience. We decide with you which ornaments are modeled, which are shown as simple shapes, and which stay in the point cloud. The model is light enough for daily work and still respects the character of the building.", href: "", image: "" },
      { icon: "ruler", title: "Plans and Sections From Scans", text: "If you do not need a model, we draw floor plans, sections, and elevations straight from the cloud. The drawings follow your layers and line weights. You can choose CAD files now and order a model later from the same scan.", href: "/services/architectural-drafting-services", image: "" },
      { icon: "image", title: "Facade Models", text: "Windows, ledges, balconies, and wall surfaces are modeled in detail for facade renovation. Areas and quantities can be taken from the model, which helps with insulation, scaffolding, and new windows. Leaning or curved walls are shown as they are.", href: "", image: "" },
      { icon: "factory", title: "Industrial Plants", text: "Tanks, pumps, pipe bridges, and platforms are modeled in zones. We begin with the connection points of your new equipment and work outward from there, so planning can start before the complete plant is finished. Clearances and access routes are checked.", href: "", image: "" },
      { icon: "pin", title: "Site and Surroundings", text: "Terrain, roads, trees, and neighboring buildings are modeled in a simple form. This gives your project the right context for views, shadows, and site planning. The level of detail becomes lower with distance, so the file stays fast.", href: "", image: "" },
      { icon: "layers", title: "Cloud Cleanup and Alignment", text: "People, furniture, and reflections are removed, and single scans are aligned to one coordinate system. You receive a tidy file in RCP, E57, or LAS format, divided into useful areas such as floors or wings.", href: "", image: "" },
      { icon: "compare", title: "Comparison of Model and Scan", text: "Already have a model? We compare it with a new scan and show the differences in color. This tells you if the building was built as planned, or where an old model can no longer be trusted. The result is a short report with views and measurements.", href: "", image: "" },
      { icon: "list", title: "Data for Building Operation", text: "Rooms, doors, and equipment receive numbers and basic data that match your maintenance system. A technician can then find a valve in the model before walking to it. We begin with a small set of data and extend it when it is really used.", href: "", image: "" },
    ],
  },
  helper: { title: "Not Sure What to Model?", text: "Tell us what you plan to do with the building. We suggest the elements and the level of detail, then send a quote within 24 hours." },
  detail: {
    label: "Formats and deliverables",
    title: "Scans in, Revit, IFC, and CAD Out",
    html: p(
      "We accept RCP, RCS, E57, LAS, PTS, and many scanner formats. If your files are very large, we give you an upload folder or work with a hard drive link from your surveyor. Panorama photos are welcome, because they explain what a point cloud alone cannot show.",
      "The finished model is delivered as RVT and, if needed, as IFC, NWC, or DWG. We include the cleaned point cloud, the shared coordinates, and a one-page note about tolerances and areas that could not be seen. Anyone who opens the file later will understand how it was made.",
    ),
  },
  improvements: {
    label: "Why us",
    title: "Why Teams Trust Us With Their Scan Data",
    text: "A scan is a real investment. These habits make sure that you get the full value from it.",
    items: [
      { icon: "search", title: "Scan Check First", text: "We look for gaps and alignment errors before modeling begins." },
      { icon: "ruler", title: "Written Tolerances", text: "You know how far the model may differ from the cloud, for each type of element." },
      { icon: "eye", title: "Honest About Hidden Areas", text: "What the scanner did not see is marked in the model and never invented." },
      { icon: "layers", title: "Light and Clean Files", text: "We use normal Revit elements wherever possible, so the model stays easy to edit." },
      { icon: "clock", title: "Delivery by Area", text: "Urgent floors or rooms come first, and your design team does not have to wait." },
      { icon: "check", title: "Comparison Before Delivery", text: "The finished model is placed over the cloud again and checked in sections through every floor and wing." },
    ],
  },
  process: {
    label: "How it works",
    title: "How Your Point Cloud Becomes a Revit Model",
    text: "Four steps take you from raw scan data to a checked model. You see a sample area first, so the level of detail is clear before we continue.",
    image: img("scan-heritage"),
    steps: [
      { title: "Check and Align", text: "We open the scans, test their position, remove noise, and set the coordinate system, levels, and north direction." },
      { title: "Agree on the Scope", text: "Together we decide which elements are modeled, how detailed they are, and which tolerance is acceptable for your work." },
      { title: "Model in Revit", text: "We build the main walls and floors first, then openings, structure, and services. A sample area is sent to you for approval." },
      { title: "Compare and Deliver", text: "The model is laid over the point cloud, and differences are corrected. You receive all files, the notes about hidden areas, and an answer to every question you have." },
    ],
    note: "",
  },
  benefits: {
    title: "What You Gain From a Model of the Existing Building",
    text: "When your team works with the real building and not with old assumptions, many small problems disappear:",
    image: img("heritage"),
    items: [
      { icon: "pin", title: "Fewer Site Visits", text: "Measure a room, a beam, or a window from your desk, as often as you need." },
      { icon: "check", title: "Better Decisions", text: "You see early what fits and what does not, with correct heights and wall positions." },
      { icon: "ruler", title: "Parts That Fit", text: "New windows, stairs, and steel parts are planned with real dimensions and not with those from an old plan." },
      { icon: "users", title: "One Base for Everyone", text: "Architects, engineers, and contractors begin with the same file and the same coordinates." },
      { icon: "search", title: "Early Conflict Checks", text: "New ducts and pipes can be tested against the existing structure before anyone orders material or opens a ceiling." },
      { icon: "grid", title: "Reliable Areas and Quantities", text: "Floor areas, wall surfaces, and numbers of doors or windows come straight from the model and can be checked at any time." },
      { icon: "bank", title: "A Record of the Building", text: "The scan and the model keep the present state of a historic building for future generations, with all its irregular shapes." },
      { icon: "wrench", title: "Easier Maintenance", text: "Technicians find equipment, valves, and shafts in the model and prepare their work before they leave the workshop." },
      { icon: "home", title: "Clear Renovation Plans", text: "Old, removed, and new parts are shown in different colors, so clients and builders understand the plan." },
    ],
  },
  articles: { title: "Read our articles about Scan to BIM" },
  banner: { title: "Is Your Scan Data Ready?", text: "Send us a link to your files in RCP, E57, or LAS format. We check the scans, suggest a scope, and reply with a price and a date within 24 hours." },
  industries: {
    label: "Existing buildings of every age",
    title: "Where Scan to BIM Makes the Biggest Difference",
    text: "The older or the more complex a building is, the more a scan helps. We model small houses with crooked walls as well as plant rooms full of pipes.\n\nTypical projects are:",
    items: [{ icon: "building", title: "Office Buildings" }, { icon: "bank", title: "Historic Buildings" }, { icon: "clipboard", title: "Schools" }, { icon: "shield", title: "Hospitals" }, { icon: "factory", title: "Industrial Plants" }, { icon: "compare", title: "Stations and Airports" }],
  },
  projects: {
    label: "Projects",
    title: "Scan to BIM Project Examples",
    items: [
      project("Old Chapel Survey Model", "scan-heritage", "Example entry. A small chapel with a tower modeled from a laser scan. Roof shape, wall thickness, and window openings were kept as they are.", "York, UK", "4,800 sq. ft.", "Historic building", "Scan to Revit"),
      project("Apartment Block Facade", "scan-building", "Example entry. Facade, balconies, and windows of an apartment block modeled from a point cloud for a new insulation system.", "Hamburg, Germany", "110,000 sq. ft.", "Residential", "Facade model"),
      project("Plant Room Renewal", "mep-scan", "Example entry. Pipes, pumps, and tanks of an old plant room modeled from scans, with exact connection points for the new boilers.", "Boston, USA", "6,500 sq. ft.", "Industrial", "MEP as-built model"),
      project("Office Interior Survey", "scan-split", "Example entry. Five office floors with walls, ceilings, and stairs, separated into existing and new elements for the design team.", "Toronto, Canada", "85,000 sq. ft.", "Commercial", "Renovation model"),
    ],
  },
  reviews: { title: "What Clients Say About Working With Us" },
  coverage: { title: "Scan to BIM for Buildings Anywhere", html: p("Your surveyor scans the building, and we model it online. We can explain to a local company which scan positions and formats we need, so the data is complete after one visit."), note, endHtml: p("Is your country not on the list? Ask us, we are happy to help.", "We do not carry out scans ourselves. If you have no surveyor yet, we prepare a short list of requirements that you can send to companies near your building.") },
  faqs: {
    label: "FAQ",
    title: "Questions About Scan to BIM and Point Clouds",
    items: [
      { question: "What is Scan to BIM?", answer: "A laser scanner measures a building and creates a cloud of millions of points. Scan to BIM means using this cloud as a guide to build a 3D model with real elements such as walls, beams, and pipes. The model is lighter than the cloud and can be edited, measured, and used for new plans." },
      { question: "Do you scan the building for us?", answer: "No. A local surveyor does the scan, and we do the modeling. We are happy to write down the requirements for the surveyor." },
      { question: "Which scan formats do you accept?", answer: "RCP, RCS, E57, LAS, and PTS are the most common ones. Please ask us if you have a different format." },
      { question: "How exact is the model?", answer: "That depends on the scan and on the agreed tolerance. We write the tolerance for walls, structure, and services into the offer, so it can be checked." },
      { question: "What happens with crooked walls?", answer: "You decide. We can model them as straight walls within a tolerance, or follow the real shape where it is important." },
      { question: "Can you model pipes and ducts from a scan?", answer: "Yes, as long as they are visible. Insulated pipes are modeled with their outer size, and we add a note." },
      { question: "What about areas the scanner could not see?", answer: "They are marked in the model. You can add photos or measurements later, and we complete the area." },
      { question: "How large can the scan be?", answer: "We work with large data sets by dividing them into floors or zones. File transfer is usually the only limit." },
      { question: "Can you deliver CAD drawings as well?", answer: "Yes. Plans, sections, and elevations can be delivered as DWG and PDF, with or without a model." },
      { question: "How long does it take?", answer: "A house takes a few days. For larger buildings, we send a sample area first and then deliver floor by floor." },
      { question: "Which level of detail should I choose?", answer: "LOD 200 or 300 is enough for most renovations. We suggest more detail only for areas where new parts connect to old ones." },
    ],
  },
  closing: { title: "Tell Us About the Building You Scanned", text: "Send a link to your scan files and a few words about your plans. We check the data and reply with a scope and a price within 24 hours." },
});

const revitFamilies = build({
  hero: {
    eyebrow: "Custom Revit content",
    title: "Revit Family Creation Services for Parts You Can Rely On",
    text: "Good families make a model fast. Bad ones make it slow, heavy, and full of errors. We create custom Revit families for architects, engineers, contractors, and product manufacturers, from a simple door to a pump with connectors and data. Each family is small in size, easy to change, and tested in a real project before you receive it.\n\nYou decide which sizes, materials, and options people may change. We build the logic behind them, name the parameters according to your standard, and add a preview for every type. Your team loads the family and simply uses it.\n\nWe deliver RFA files for the Revit version that your office uses.",
    inputsLabel: "We create families from",
    inputs: ["CAD drawings", "PDF data sheets", "Product catalogs", "Sketches", "Photos with sizes", "3D models"],
    image: img("family-set"),
  },
  clients,
  intro: {
    title: "Custom Families That Behave the Way You Expect",
    text: "Many families from the internet look good until you change the width. Then lines disappear, errors pop up, or the file grows by twenty megabytes. Your team loses time on objects that should save time.\n\nWe begin with a simple question: what should this object do in your project? A chair for an image needs a nice shape. A pump for coordination needs the right connectors and free space around it. A window for a schedule needs clean data. We plan the family around that answer and leave out everything else.\n\nThe result is a small set of reliable families that your whole office can share.",
    image: img("family-params"),
  },
  offerings: {
    label: "What we do",
    title: "Revit Families for Every Discipline",
    text: "Order a single object or a complete library for your office. We cover these groups:",
    items: [
      { icon: "home", title: "Architectural Families", text: "Doors, windows, stairs, railings, curtain panels, and ceilings with the sizes and options you build most often.", href: "/services/architectural-bim-services", image: "" },
      { icon: "building", title: "Structural Families", text: "Columns, beams, foundations, connection plates, and precast parts with correct profiles for plans and schedules.", href: "/services/structural-bim-modeling", image: "" },
      { icon: "settings", title: "Mechanical Families", text: "Air units, fans, valves, and diffusers with connectors, flow data, and the free space that is needed for service.", href: "/services/mechanical-bim-services", image: "" },
      { icon: "zap", title: "Electrical Families", text: "Lights, panels, switches, and sockets with symbols for plans, connection data, and loads for your circuits.", href: "/services/electrical-bim-services", image: "" },
      { icon: "droplet", title: "Plumbing Families", text: "Sinks, toilets, pumps, and fittings with the right pipe sizes and connection heights.", href: "/services/plumbing-bim-services", image: "" },
      { icon: "shield", title: "Fire Protection Families", text: "Sprinkler heads, hose cabinets, alarms, and detectors with clear symbols and ranges.", href: "", image: "" },
      { icon: "key", title: "Furniture and Interiors", text: "Tables, chairs, kitchens, and reception desks, simple in plan and good looking in 3D.", href: "", image: "" },
      { icon: "layers", title: "Annotation and Title Blocks", text: "Tags, symbols, and sheets with your logo, fonts, and fields, ready for every new project.", href: "", image: "" },
      { icon: "factory", title: "Families for Manufacturers", text: "We turn your product range into Revit families that planners like to use. Sizes come from a list, product data stays up to date, and the geometry shows enough detail without giving away how your product is made.", href: "", image: "" },
    ],
  },
  helper: { title: "Not Sure How Your Object Should Be Built?", text: "Send a data sheet, a photo, or a sketch. We suggest the right parameters and the right level of detail, and we send a quote within 24 hours." },
  audience: {
    label: "Why us",
    title: "Why Offices Order Their Families From Us",
    text: "",
    items: [
      { icon: "check", title: "Tested in a Project", text: "Every size and option is tried in a real file. A family that breaks when the width changes never leaves our office." },
      { icon: "clock", title: "Small and Fast", text: "We model what people see and need. Files stay small, even when a project has hundreds of copies." },
      { icon: "list", title: "Clean Parameters", text: "Names follow your standard, and nothing unnecessary is shown in the list." },
      { icon: "users", title: "Easy for Everyone", text: "A new colleague understands the options without reading a manual." },
      { icon: "grid", title: "Ready for Schedules", text: "Sizes, marks, and product data appear in your lists as you expect, without manual typing." },
      { icon: "swap", title: "Changes Included", text: "We adjust the family after your first test, so it really fits." },
    ],
  },
  detailing: {
    label: "How we build them",
    title: "One Family, Many Sizes, and No Surprises",
    html: "",
    image: img("family-types"),
    points: ["Sizes change through clear parameters, not by redrawing", "Simple views in plan, more detail in 3D and in sections", "No imported CAD geometry inside the family", "Materials can be changed for each type", "Connectors and free space for technical equipment"],
  },
  banner: { label: "Build your own library", title: "Want Families Your Whole Office Can Use?", text: "Tell us which objects you need most often. We suggest a first set, agree on names and parameters, and build the library step by step. You can begin with five families and extend the set whenever a project needs more. All files belong to you." },
  industries: {
    label: "Sectors",
    title: "Who Uses Our Revit Families",
    text: "Our families are used in small design offices and in large project teams. Manufacturers offer them to planners as a free download. For each group we choose a different balance between detail, data, and file size.",
    items: [{ icon: "home", title: "Housing Projects" }, { icon: "building", title: "Office Buildings" }, { icon: "clipboard", title: "Schools and Universities" }, { icon: "shield", title: "Hospitals and Laboratories" }, { icon: "key", title: "Hotels and Restaurants" }, { icon: "factory", title: "Industrial Buildings" }, { icon: "folder", title: "Shops and Retail Chains" }, { icon: "settings", title: "Product Manufacturers" }],
  },
  coverage: { title: "Revit Families for Offices Around the World", html: p("We create families in metric and imperial units, with symbols that are common in your country. Parameter names and descriptions can be written in your language, if you give us a list of terms."), ...draftingPlace("Family creation") },
  faqs: {
    label: "FAQ",
    title: "Questions About Revit Families",
    items: [
      { question: "What is a Revit family?", answer: "A family is a building object in Revit, such as a door, a lamp, or a pump. It can have many types with different sizes and materials, all controlled from one file." },
      { question: "What do you need from us?", answer: "A drawing or data sheet with the main dimensions is enough for most objects. Please also tell us your Revit version and how the family will be used." },
      { question: "Can you repair our existing families?", answer: "Yes. We reduce the file size, fix broken parameters, and adapt names to your standard. Sometimes a new family is cheaper than a repair, and then we tell you." },
      { question: "Which Revit version do you deliver?", answer: "We deliver the version you use. Families can be opened in newer versions, but not in older ones, so please tell us the oldest version in your office." },
      { question: "Can families include product data?", answer: "Yes. Manufacturer, model number, weight, power, and web links can be included and shown in schedules." },
      { question: "How long does one family take?", answer: "Simple objects take about a day. Equipment with connectors and many options can take several days. For a library, we agree on weekly deliveries." },
      { question: "Do you create families for product websites?", answer: "Yes. We prepare neutral, light files with previews and a short guide, ready to be offered as a download." },
    ],
  },
  projects: {
    label: "Projects",
    title: "Revit Family Project Examples",
    text: "These sample entries show how your own families and libraries will look here. Replace the pictures, texts, and facts in the admin panel when your projects are ready to be shown.",
    items: [
      project("Door Set With Options", "family-params", "Example entry. One door family with twelve sizes, glass panel, and closer as options, prepared for door schedules.", "Dublin, Ireland", "12 types", "Architecture", "Door family"),
      project("Window Range", "family-types", "Example entry. Windows with one, two, or three panels that share the same frame, materials, and tags.", "Hamburg, Germany", "18 types", "Residential", "Window families"),
      project("Office Furniture Library", "render-product", "Example entry. Chairs, tables, lamps, and shelves for an interior design office, simple in plan and detailed in 3D.", "Toronto, Canada", "40 objects", "Interior design", "Furniture library"),
      project("Air Unit Family", "mep-unit", "Example entry. An air handling unit with duct connectors, service space, and technical data for schedules.", "Leeds, UK", "6 types", "Building services", "Equipment family"),
    ],
  },
  articles: { title: "Articles About Revit and BIM" },
  closing: { title: "Tell Us Which Families You Need", text: "Describe the object, the sizes, and the options you would like to have. Add a drawing, a data sheet, or a photo if you have one. We check everything, ask if something is missing, and reply with a price and a delivery date within 24 hours." },
});

const rendering3d = build({
  hero: {
    title: "3D Rendering Services That Show Your Project Before It Is Built",
    text: "Plans convince experts. Images convince everyone else. We turn your drawings and models into clear, attractive pictures of houses, interiors, products, and outdoor spaces. Architects, designers, and developers use them for client meetings, approvals, brochures, and sales, long before work begins on site.",
    points: ["Exterior, interior, and aerial views", "Product images, gardens, and 3D floor plans", "Made from your CAD, Revit, or SketchUp files"],
    inputsLabel: "",
    inputs: [],
    image: img("render-dusk"),
  },
  clients,
  intro: {
    title: "Images That Explain Your Design",
    text: "A good rendering answers questions. How does the light fall into the living room? Does the dark facade fit the street? Is the terrace large enough for a table? We choose views that show what matters to the person who has to decide.\n\nWe follow your design closely. Dimensions, materials, and colors come from your files, and we ask when something is open, because a pretty picture of the wrong building helps nobody.",
  },
  second: {
    title: "Built on a Correct 3D Model",
    html: p("Every image begins with a clean model. We use your Revit, SketchUp, or 3ds Max file, or build a new model from plans and sections. Because the geometry is right, all views match each other and the later building.", "Materials, light, and surroundings are added step by step. You see simple drafts first and choose the camera before we work on details. This saves time, and it keeps changes easy for both sides."),
  },
  detail: {
    title: "3D Renderings for the People Who Plan, Sell, and Build",
    html: p("Each group needs a different kind of picture. We ask who will look at the image and where it will be used, then choose the view, the mood, and the size."),
  },
  audience: {
    title: "",
    text: "",
    items: [
      { icon: "pencil", title: "Architects", text: "Show your idea in competitions, client meetings, and applications. We keep your style and do not add decoration that you never planned." },
      { icon: "home", title: "Interior Designers", text: "Compare fabrics, wood, and colors in the same room. Your client sees the difference and decides in one meeting." },
      { icon: "helmet", title: "Contractors", text: "Explain phases, details, and finished areas to clients and crews with pictures that everyone understands." },
      { icon: "key", title: "Developers", text: "Present apartments and offices while the site is still empty. Images, floor plans, and aerial views are ready for your website and brochure." },
    ],
  },
  offerings: {
    title: "Types of 3D Rendering We Offer",
    text: "",
    items: [
      { icon: "", title: "Exterior Rendering", text: "We show your building from the street, from the garden, or from above, with the right surroundings and time of day. Facade materials, windows, and planting follow your plans. Day and evening versions can be made from the same scene, which is useful for brochures and planning meetings.", href: "", image: img("house") },
      { icon: "", title: "Interior Rendering", text: "Rooms are shown with furniture, light, and materials as you specify them. We pay attention to the way daylight moves through the space, because it decides how a room feels. Different colors or furniture can be compared from the same point of view.", href: "", image: img("interior") },
      { icon: "", title: "Product Rendering", text: "Furniture, lamps, and building products are shown in a calm scene or on a plain background. One model gives you many pictures: new colors, other angles, and close views, without another photo session.", href: "", image: img("render-product") },
      { icon: "", title: "Landscape Rendering", text: "Gardens, courtyards, parking areas, and paths are shown together with the building. Trees are drawn at a realistic size, so your client understands how the place will look and how people will use it.", href: "", image: img("site") },
      { icon: "", title: "3D Floor Plans", text: "A floor plan seen from above with walls, furniture, and colors is easier to read than a technical drawing. It is a favorite for apartment sales and rental websites, and it can be prepared for every unit in the same style.", href: "", image: img("arch-plan") },
    ],
  },
  industries: {
    title: "Who We Create Renderings For",
    text: "From one family house to a complete quarter, we adapt the style of the images to your market, your brand, and the place where they will be shown.",
    items: [{ icon: "home", title: "Houses and Apartments" }, { icon: "building", title: "Offices and Retail" }, { icon: "key", title: "Hotels and Restaurants" }, { icon: "megaphone", title: "Property Marketing" }, { icon: "image", title: "Interior and Product Design" }, { icon: "sun", title: "Parks and Public Spaces" }],
  },
  helper: { title: "Not Sure Which Images You Need?", text: "Send us your plans and tell us where the images will be used. We suggest views, style, and size, and we send a quote within 24 hours. Two good images often do more than ten average ones." },
  advantages: {
    title: "What Good Renderings Do for Your Project",
    points: ["Clients understand the design without reading plans", "Materials and colors are decided before anything is ordered", "Approvals and neighbor meetings become easier", "Sales can begin before the first stone is laid", "Design mistakes are seen while they are still cheap", "One 3D scene can be used for web, print, and film"],
  },
  benefits: {
    title: "Why Clients Choose Us for 3D Renderings",
    items: [
      { icon: "ruler", title: "True to Your Plans", text: "Our team draws buildings every day. Sizes, details, and proportions in the image match your drawings, so nobody is disappointed later." },
      { icon: "eye", title: "Drafts Before Details", text: "You choose the camera position from simple gray previews. Changes at this point take minutes." },
      { icon: "sun", title: "Natural Light", text: "We set the sun for the real location, the season, and the time of day. Shadows fall where they will fall in reality." },
      { icon: "users", title: "One Person to Talk To", text: "Your contact knows the scene and answers questions on the same working day." },
      { icon: "clock", title: "Agreed Dates", text: "We confirm a date for drafts and final images, and we keep it." },
      { icon: "image", title: "Files for Every Use", text: "You receive large images for print and smaller ones for web and social media, in the formats you need." },
      { icon: "check", title: "Clear Prices", text: "The quote lists views, rounds of changes, and sizes. You know the total before we begin." },
    ],
  },
  process: {
    title: "How We Create Your Renderings",
    steps: [
      { icon: "search", title: "Files and Goal", text: "We look at your drawings and references and agree on views, style, and use." },
      { icon: "cube", title: "3D Model", text: "We build or clean the model and send gray previews, so you can choose the camera." },
      { icon: "sun", title: "Materials and Light", text: "Surfaces, sunlight, plants, and furniture are added according to your design." },
      { icon: "eye", title: "Your Comments", text: "You mark changes directly on the draft. We collect them and correct the scene." },
      { icon: "send", title: "Final Images", text: "We calculate the images in full size, adjust the colors, and send all files." },
    ],
  },
  coverage: { title: "3D Renderings for Clients in Many Countries", html: p("Light, plants, and building styles are different in every region. We set the sun for your location and choose surroundings that look like the place where you build."), note, endHtml: p("Is your country not on the list? Ask us, we are happy to help.", "All drafts and comments are exchanged online. You can approve a view from your phone, and your client can comment on the same link.") },
  projects: {
    title: "3D Rendering Project Examples",
    text: "These sample entries show how your own renderings will look here. Replace the pictures, texts, and facts in the admin panel when your projects are ready.",
    items: [
      project("Evening View of a House", "render-dusk", "Example entry. A family house with pool and terrace, shown in the evening with warm light in the windows.", "Malaga, Spain", "3,200 sq. ft.", "Residential", "Exterior rendering"),
      project("Open Living Room", "interior", "Example entry. Living and dining area with two versions of sofa and floor, prepared for a client meeting.", "Dublin, Ireland", "900 sq. ft.", "Interior design", "Interior rendering"),
      project("Apartment Building for Sale", "arch-building", "Example entry. Street view of an eight-storey apartment building for a sales website and a large site banner.", "Toronto, Canada", "110,000 sq. ft.", "Residential", "Exterior rendering"),
      project("City Block Study", "massing", "Example entry. A simple aerial view that explains the height and position of new buildings to the city council.", "Manchester, UK", "420,000 sq. ft.", "Urban planning", "Aerial view"),
    ],
  },
  articles: { title: "Articles About 3D and Design", text: "Tips about views, materials, and preparing your files for a rendering." },
  closing: { title: "Tell Us What You Want to Show", text: "Send your plans, a model, or a few photos with your ideas. Tell us where the images will be used and when you need them.\n\nWe reply with suggested views, a price, and a date within 24 hours." },
  faqs: {
    title: "Questions About 3D Rendering",
    items: [
      { question: "What is a 3D rendering?", answer: "It is a picture that is calculated from a 3D model. Materials, light, and surroundings are added to the model, so the image shows how a building, a room, or a product will look in reality." },
      { question: "Which files do you need?", answer: "Revit, SketchUp, 3ds Max, DWG, and PDF files all work. If you only have sketches with dimensions, we can build the model for you." },
      { question: "How many changes are included?", answer: "The number of rounds is written in your quote. Two rounds are enough for most projects, because you approve the view before we add details." },
      { question: "How long does one image take?", answer: "With a finished 3D model, a few working days are normal. If we have to build the model first, we confirm the date after checking your files." },
      { question: "Which image size do we receive?", answer: "We deliver the size you need, from web images to large prints. Please tell us about posters or site banners at the beginning." },
      { question: "Can you place the building in a photo?", answer: "Yes. Send us a photo of the site with the position of the camera, and we fit the building into the picture." },
      { question: "Do you also make animations?", answer: "Yes. Short films and walkthroughs can be made from the same model. We plan the route and the length with you." },
    ],
  },
  start: { title: "Ready to See Your Project?", text: "Send us your drawings or your model and tell us what you want to show. We suggest the views and reply with a clear quote.\n\nOne image is a good way to start.", image: img("arch-night") },
});

type Exact = { category?: string; title: string; excerpt: string; seo_title: string; seo_description: string; image: string; design: number; content: ServiceContent };
const entry = (design: number, title: string, excerpt: string, seo_title: string, seo_description: string, content: ServiceContent): Exact => ({ design, title, excerpt, seo_title, seo_description, image: content.hero.image, content });

/** Key: address of the service. */
export const exactServices: Record<string, Exact> = {
  "architectural-bim-services": entry(5, "Architectural BIM Services", "Architectural BIM models and documentation, built from your sketches, PDFs, or CAD files and ready for coordination.", "Architectural BIM Services | Revit Models and Drawings", "Architectural BIM services for architects, developers, and builders. Clean Revit models, details, and drawing sets from sketches, CAD, or PDF. Free quote in 24 hours.", architecturalBim),
  "architectural-3d-modeling-services": entry(6, "Architectural 3D Modeling Services", "Accurate 3D models of homes, offices, and public buildings for approvals, images, and construction drawings.", "Architectural 3D Modeling Services | Exterior and Interior", "Architectural 3D modeling services for exteriors, interiors, massing studies, and sites. True sizes, clean files, and a free quote within 24 hours.", architectural3d),
  "structural-bim-modeling": entry(7, "Structural BIM Services", "Structural models for concrete and steel buildings, coordinated with architecture and MEP.", "Structural BIM Services | Concrete and Steel Models", "Structural BIM services for engineers, contractors, and fabricators. Revit models, rebar, shop drawings, and quantities. Free quote within 24 hours.", structuralBim),
  "tekla-bim-services": entry(8, "Tekla BIM Services", "Tekla models, steel detailing, and fabrication drawings for steel and precast projects.", "Tekla BIM Services | Steel Detailing and Shop Drawings", "Tekla BIM services for steel and precast projects. LOD 300 to 500 models, connection details, shop drawings, and machine files. Free quote in 24 hours.", teklaBim),
  "mep-bim-services": entry(9, "MEP BIM Services", "Detailed 3D models of HVAC, electrical, plumbing, and fire protection systems.", "MEP BIM Services | Modeling, Coordination, Drawings", "MEP BIM services for engineers and contractors. Coordinated HVAC, electrical, plumbing, and fire protection models with shop drawings. Free quote in 24 hours.", mepBim),
  "mechanical-bim-services": entry(9, "Mechanical BIM Services", "HVAC duct, piping, and equipment models with clash checks, shop drawings, and spool sheets.", "Mechanical BIM Services | HVAC Modeling and Coordination", "Mechanical BIM services for contractors and engineers. HVAC duct and piping models in Revit, clash detection, and shop drawings. Free quote in 24 hours.", mechanicalBim),
  "electrical-bim-services": entry(9, "Electrical BIM Services", "Cable tray, power, and lighting models in Revit, coordinated with all other trades.", "Electrical BIM Services | Cable Tray and Lighting Models", "Electrical BIM services for contractors and engineers. Cable trays, conduits, power, and lighting in Revit with layout drawings. Free quote in 24 hours.", electricalBim),
  "plumbing-bim-services": entry(9, "Plumbing BIM Services", "Water, waste, and rainwater pipe models with real slopes, sleeve plans, and spool sheets.", "Plumbing BIM Services | Revit Pipe Modeling", "Plumbing BIM services for contractors and engineers. Water and drainage models in Revit with slopes, sleeve plans, and spool sheets. Free quote in 24 hours.", plumbingBim),
  "revit-drafting-services": { ...entry(10, "Revit Drafting Services", "Plans, sections, elevations, and schedules in Revit for architectural, structural, and MEP projects.", "Revit Drafting Services | Clear BIM Drawing Sets", "Revit drafting services for architects, engineers, and contractors. Plans, sections, and schedules in your template from sketches, PDF, or CAD. Quote in 24 hours.", revitDrafting), category: "Drafting Services" },
  "architectural-drafting-services": { ...entry(9, "Architectural Drafting Services", "Floor plans, elevations, sections, and details for permits, tenders, and construction.", "Architectural Drafting Services | Plans and Details", "Architectural drafting services for floor plans, elevations, sections, and details. Clean 2D and 3D CAD files from sketches or PDF. Free quote in 24 hours.", architecturalDrafting), category: "Drafting Services" },
  "mechanical-drafting-services": { ...entry(9, "Mechanical Drafting Services", "HVAC duct, piping, and equipment drawings for tender, fabrication, and installation.", "Mechanical Drafting Services | HVAC CAD Drawings", "Mechanical drafting services for HVAC layouts, piping, plant rooms, and shop drawings. 2D and 3D CAD files for contractors and engineers. Quote in 24 hours.", mechanicalDrafting), category: "Drafting Services" },
  "electrical-drafting-services": { ...entry(9, "Electrical Drafting Services", "Single-line diagrams, lighting plans, tray layouts, and control panel drawings.", "Electrical Drafting Services | CAD Electrical Drawings", "Electrical drafting services for single-line diagrams, lighting and power plans, trays, and control panels. Clear CAD drawings. Free quote in 24 hours.", electricalDrafting), category: "Drafting Services" },
  "plumbing-drafting-services": { ...entry(9, "Plumbing Drafting Services", "Plumbing plans, riser diagrams, isometric views, and drainage drawings.", "Plumbing Drafting Services | Piping CAD Drawings", "Plumbing drafting services for floor plans, riser diagrams, isometrics, and drainage. Clear CAD drawings with sizes and slopes. Free quote in 24 hours.", plumbingDrafting), category: "Drafting Services" },
  "shop-drawings-services": { ...entry(11, "Shop Drawings Services", "Shop drawings for steel, concrete, HVAC, electrical, plumbing, fire protection, and millwork.", "Shop Drawing Services | Fabrication and Installation", "Shop drawing services for structural, MEP, fire protection, and millwork. Complete dimensions, marks, and parts lists. Free quote within 24 hours.", shopDrawings), category: "Drafting Services" },
  "bim-coordination-services": { ...entry(12, "BIM Coordination Services", "Architecture, structure, and MEP models combined, checked, and solved in a steady weekly rhythm.", "BIM Coordination Services | One Model for Every Trade", "BIM coordination services for architects, engineers, and contractors. Combined models, clash reviews, online meetings, and clear reports. Quote in 24 hours.", bimCoordination), category: "Coordination Services" },
  "clash-detection-services": { ...entry(13, "Clash Detection Services", "Conflicts between ducts, pipes, trays, and beams found and sorted before work starts on site.", "Clash Detection Services | Navisworks Checks and Reports", "Clash detection services for structure and MEP. Navisworks checks, sorted reports with pictures, and repeat tests until it fits. Free quote in 24 hours.", clashDetection), category: "Coordination Services" },
  "bim-consulting-services": { ...entry(14, "BIM Consulting Services", "Simple BIM standards, templates, execution plans, and training for offices and project teams.", "BIM Consulting Services | Standards, Templates, Training", "BIM consulting services for architects, engineers, contractors, and owners. Execution plans, Revit templates, and training. Free quote within 24 hours.", bimConsulting), category: "Coordination Services" },
  "4d-construction-simulation-services": { ...entry(15, "4D Construction Simulation Services", "Your 3D model and your schedule linked in one clear simulation of the construction process.", "4D Construction Simulation Services | Schedule in 3D", "4D construction simulation services for contractors and planners. Sequences, site logistics, progress, and tender films. Free quote within 24 hours.", simulation4d), category: "Coordination Services" },
  "cad-to-bim-services": entry(16, "CAD to BIM Services", "DWG, DXF, and PDF drawings rebuilt as clean Revit models with real walls, doors, and systems.", "CAD to BIM Services | DWG and PDF to Revit Models", "CAD to BIM services for architects, engineers, and owners. DWG, DXF, and PDF drawings become clean, checked Revit models. Free quote within 24 hours.", cadToBim),
  "scan-to-bim-services": entry(17, "Scan to BIM Services", "Laser scans and point clouds turned into accurate Revit models of existing buildings.", "Scan to BIM Services | Point Cloud to Revit Models", "Scan to BIM services for renovation, heritage, and industrial projects. Point clouds become clean Revit models with written tolerances. Quote in 24 hours.", scanToBim),
  "revit-family-creation-services": entry(18, "Revit Family Creation Services", "Custom Revit families with clean parameters, small file sizes, and reliable data.", "Revit Family Creation Services | Custom BIM Objects", "Revit family creation services for architects, engineers, and manufacturers. Light, tested families with clean parameters. Free quote within 24 hours.", revitFamilies),
  "3d-rendering-services": entry(19, "3D Rendering Services", "Exterior, interior, product, and landscape images made from your plans or 3D models.", "3D Rendering Services | Exterior and Interior Images", "3D rendering services for architects, designers, and developers. Exterior, interior, product, and floor plan images from your files. Quote in 24 hours.", rendering3d),
};
