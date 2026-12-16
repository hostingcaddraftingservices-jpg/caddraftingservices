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

type Exact = { title: string; excerpt: string; seo_title: string; seo_description: string; image: string; design: number; content: ServiceContent };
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
};
