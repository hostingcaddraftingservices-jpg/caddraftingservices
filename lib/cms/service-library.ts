/** Starter text for service pages, shared by all services of one category. Everything can be edited per service in the admin panel. */
type Item = [icon: string, title: string, text: string];
type Pair = [title: string, text: string];

export type CategoryLibrary = {
  image: string;
  inputs: string[];
  points: string[];
  deliverables: Item[];
  detail: string;
  audience: Item[];
  benefits: Pair[];
  faqs: Pair[];
};

const commonFaqs: Pair[] = [
  ["How do I get a quote?", "Send us your drawings or a short description of the project. We confirm the scope and reply with an estimate within 24 hours."],
  ["Will my files stay confidential?", "Yes. Project files are handled under our confidentiality policy, and we can sign an NDA before you share anything."],
];

const library: Record<string, CategoryLibrary> = {
  "bim-services": {
    image: "/images/services/bim.webp",
    inputs: ["Sketches", "2D CAD drawings", "PDFs", "Revit files", "Point clouds", "IFC files"],
    points: ["Models built to the level of detail you need", "Disciplines checked against each other", "Clean files that follow your standards"],
    deliverables: [
      ["cube", "3D models", "Organized models with correct levels, grids, families, and views, ready for your team to continue."],
      ["layers", "Coordinated disciplines", "Architecture, structure, and services combined in one model, so conflicts are visible early."],
      ["ruler", "Drawings from the model", "Plans, sections, elevations, and schedules that stay in step with the model when it changes."],
      ["clipboard", "Clash reports", "Grouped issues with locations and images, so each one can be assigned and closed."],
      ["list", "Quantities and schedules", "Counts and measurements taken directly from the model to support estimates."],
      ["folder", "Organized handover", "Native and exchange formats such as RVT, NWC, IFC, and DWG, with a short note on how the file is set up."],
    ],
    detail:
      "<p>A model is useful when it answers the questions your project is asking. Before we start, we agree on what the model is for, who will use it, and how much detail each element needs.</p><p>During the work you receive regular updates, so changes are made while they are still small. Your comments are logged and checked off before the next issue.</p><ul><li>Shared coordinates, levels, and naming set up at the start</li><li>Level of detail agreed element by element</li><li>Internal review before every delivery</li></ul><p>We can work in your template or prepare one that your office can keep using.</p>",
    audience: [
      ["pencil", "Architects", "Turn design intent into coordinated models and drawing sets without stretching your own team."],
      ["settings", "Engineers", "Get structure and services modeled around your calculations and markups."],
      ["helmet", "General contractors", "See conflicts and missing information before they reach the site."],
      ["wrench", "Trade contractors", "Work from models that leave room for supports, insulation, and access."],
      ["building", "Developers", "Review the project clearly and follow its progress at each stage."],
      ["key", "Owners", "Receive a model that still helps after the building is handed over."],
    ],
    benefits: [
      ["Fewer surprises on site", "Conflicts are found in the model, where they are cheaper to fix."],
      ["One source for drawings", "Plans, sections, and schedules come from the same model and agree with each other."],
      ["Flexible capacity", "Add modeling support for a deadline and scale back when it has passed."],
      ["Clear communication", "One contact follows your project and answers your questions."],
      ["Checked before delivery", "Every issue passes an internal review against your standards."],
    ],
    faqs: [
      ["Which software do you use?", "Mainly Autodesk Revit and Navisworks, with AutoCAD for drawings. We can match the version your team uses."],
      ["What level of detail do you model to?", "From LOD 100 to LOD 500, depending on the purpose. We agree on the level for each element before starting."],
      ["Can you work with our template?", "Yes. Send us your template, families, and standards, and we will follow them."],
    ],
  },
  "scan-to-bim-services": {
    image: "/images/services/scan-to-bim.webp",
    inputs: ["E57 and RCP files", "Registered point clouds", "Survey data", "Site photos", "Old drawings"],
    points: ["Geometry checked against the point cloud", "Tolerances agreed before modeling starts", "Hidden areas clearly marked"],
    deliverables: [
      ["cube", "As-built models", "Revit models traced from the point cloud, showing the building as it stands today."],
      ["ruler", "2D drawings", "Floor plans, elevations, and sections drafted from the scan for teams that work in CAD."],
      ["search", "Deviation checks", "Sections comparing the model with the cloud, so you know how close the match is."],
      ["layers", "Discipline models", "Architecture, structure, and visible services separated in the way you need them."],
      ["clipboard", "Survey notes", "A list of areas the scanner could not see, so nobody treats assumptions as measurements."],
      ["folder", "Ready-to-use files", "RVT, DWG, and IFC files on the coordinates of your survey."],
    ],
    detail:
      "<p>A scan records millions of points, but a project team needs walls, floors, beams, and pipes. We turn the cloud into elements that can be measured, scheduled, and designed around.</p><p>Existing buildings are rarely straight. We agree with you when to model the real shape and when to simplify it, and we note that rule in the file.</p><ul><li>Point cloud checked and aligned before modeling</li><li>Elements modeled within the agreed tolerance</li><li>Model compared with the cloud before delivery</li></ul>",
    audience: [
      ["pencil", "Renovation architects", "Start the design from measured conditions, not from old paper drawings."],
      ["search", "Survey companies", "Offer models and drawings to your clients without building a modeling team."],
      ["wrench", "MEP contractors", "Plan new routes around the services that are really there."],
      ["bank", "Heritage teams", "Record irregular shapes and ornament before restoration begins."],
      ["building", "Facility managers", "Keep an accurate record of spaces and systems for later work."],
      ["helmet", "General contractors", "Check existing conditions before pricing and planning the works."],
    ],
    benefits: [
      ["Design from real conditions", "Measurements come from the scan, so fewer assumptions reach the drawings."],
      ["Fewer return visits", "The cloud keeps the site available on screen when a question comes up later."],
      ["The right level of detail", "You pay for the elements you need, at the accuracy you need."],
      ["Useful in any format", "Choose a Revit model, CAD drawings, or both from the same scan."],
    ],
    faqs: [
      ["Which scan formats do you accept?", "E57, RCP, RCS, and most common point cloud formats. Registered clouds are the fastest to start with."],
      ["How accurate is the model?", "It depends on the scan and the agreed tolerance. We confirm the tolerance in writing before modeling."],
      ["Do you also scan buildings?", "We work from scan data that you or your survey partner provide, and we can advise what to capture."],
    ],
  },
  "cad-services": {
    image: "/images/services/cad.webp",
    inputs: ["Hand sketches", "PDFs", "Scanned paper", "Marked-up prints", "DWG and DXF files", "Images"],
    points: ["Your layers, title blocks, and text styles", "Clean, editable DWG files", "Every sheet checked by a second person"],
    deliverables: [
      ["ruler", "Plans and layouts", "Dimensioned floor plans and layouts drawn to scale from your input."],
      ["layers", "Sections and elevations", "Sections and elevations that agree with the plans and show the right levels."],
      ["pencil", "Details", "Enlarged details with materials, notes, and references to the sheets they belong to."],
      ["list", "Schedules", "Door, window, and finish schedules that match the drawings."],
      ["folder", "Organized DWG files", "Layers, blocks, and line types set up so your team can edit without cleaning first."],
      ["clipboard", "Print-ready sets", "Sheets with title blocks, scales, and revisions, ready to print or submit."],
    ],
    detail:
      "<p>A drawing is an instruction, and the person reading it may be on a busy site. We draw so that the sheet answers the question without a phone call.</p><p>Send what you have: a sketch, a scan, or an old file. When something is unclear or missing, we ask before drawing it.</p><ul><li>Drawn to your CAD standard or to ours</li><li>Dimensions checked against the source</li><li>Revisions clouded and recorded</li></ul>",
    audience: [
      ["pencil", "Architecture offices", "Keep drawing sets moving during busy periods."],
      ["settings", "Engineering firms", "Turn markups and calculations into clear drawings."],
      ["helmet", "Contractors", "Get clean drawings for pricing, coordination, and construction."],
      ["home", "Home builders", "Reuse and adapt standard plans without starting again."],
      ["factory", "Manufacturers", "Convert paper archives into files you can edit."],
      ["building", "Property owners", "Keep accurate drawings of buildings you manage."],
    ],
    benefits: [
      ["Consistent files", "Every sheet uses the same layers, text, and symbols."],
      ["Easy to edit", "Real objects and dimensions, not traced lines."],
      ["Support when you need it", "Send one sheet or a full set."],
      ["Clear revisions", "You can see what changed and when."],
    ],
    faqs: [
      ["Can you follow our CAD standards?", "Yes. Send your template or a sample file, and we will match the layers, text, and title block."],
      ["Can you work from a photo or a scan?", "Yes, as long as key dimensions are readable or can be confirmed."],
      ["Which formats do you deliver?", "DWG, DXF, and PDF are standard. Tell us if you need a particular version."],
    ],
  },
  "3d-rendering-services": {
    image: "/images/services/3d-rendering.webp",
    inputs: ["SketchUp and Revit models", "CAD drawings", "Sketches", "Material references", "Site photos"],
    points: ["Camera view approved first", "Real materials and believable light", "Review rounds planned from the start"],
    deliverables: [
      ["image", "Still images", "High-resolution images for presentations, planning, print, and web."],
      ["eye", "Camera studies", "Simple gray views first, so you can choose the angle before details are added."],
      ["sun", "Lighting options", "Daylight, evening, or interior lighting that supports the mood you want."],
      ["layers", "Material options", "Compare finishes and colors on the same view."],
      ["cube", "3D model", "A clean model that can be reused for more views or an animation."],
      ["folder", "Files for every use", "Sizes and formats prepared for print, screens, and social media."],
    ],
    detail:
      "<p>A good image helps people make a decision. A planning officer looks at scale, an investor looks for value, and a buyer imagines living there. We start by asking who the image is for.</p><p>Work moves in stages: view, materials, light, and then people and planting. Approving each stage keeps later changes small.</p><ul><li>View approved before detail work</li><li>Draft image for comments</li><li>Final image in the sizes you need</li></ul>",
    audience: [
      ["building", "Developers", "Present and sell a project before it is built."],
      ["pencil", "Architects", "Explain design ideas to clients and juries."],
      ["home", "Interior designers", "Show finishes, furniture, and light together."],
      ["megaphone", "Marketing teams", "Get images for brochures, websites, and signs."],
      ["bank", "Planning consultants", "Show how a proposal sits in its surroundings."],
      ["key", "Real estate agents", "Help buyers understand a space from plans alone."],
    ],
    benefits: [
      ["Faster decisions", "Clients react to an image more easily than to a drawing."],
      ["Fewer late changes", "Finishes and proportions are agreed before construction."],
      ["Honest images", "Views are based on your drawings, so the result can be built."],
      ["One model, many uses", "Add views or animation later from the same model."],
    ],
    faqs: [
      ["What do you need to start?", "Plans and elevations or a 3D model, plus references for materials and surroundings."],
      ["How many changes are included?", "We agree on the number of review rounds in the quote, so you know what to expect."],
      ["Can you match a real location?", "Yes. With suitable site photos we can place the design in its real surroundings."],
    ],
  },
  "facade-bim-services": {
    image: "/images/services/facade-bim.webp",
    inputs: ["Architectural models", "Façade concept drawings", "System profiles", "Structural models", "Specifications"],
    points: ["Joints, anchors, and tolerances included", "Coordinated with structure and slab edges", "Panel marks that stay the same to site"],
    deliverables: [
      ["cube", "Façade models", "Panels, mullions, and frames modeled with the detail needed for coordination."],
      ["layers", "Interface details", "Connections to slabs, roofs, and openings, where most problems appear."],
      ["ruler", "Shop drawings", "Elevations, sections, and part drawings for approval and production."],
      ["list", "Panel schedules", "Sizes, types, and quantities listed by panel mark."],
      ["clipboard", "Material takeoff", "Glass, metal, and profile quantities taken from the model."],
      ["settings", "Anchor layouts", "Bracket and embed positions coordinated with the structure."],
    ],
    detail:
      "<p>The façade meets almost every other part of the building. It has to keep out water and air, carry wind load, and allow for movement, all within a joint only a few millimeters wide.</p><p>We model the interfaces early, while panel sizes and anchor positions can still change.</p><ul><li>Panel grid reviewed for repetition</li><li>Anchors coordinated with slab edges</li><li>Movement and site tolerance allowed for</li></ul>",
    audience: [
      ["factory", "Façade fabricators", "Move from concept to production drawings without overloading your team."],
      ["helmet", "Façade installers", "Work from clear panel marks and anchor layouts."],
      ["pencil", "Architects", "Test the panel layout and keep the design intent."],
      ["building", "General contractors", "Coordinate the envelope with structure and services."],
      ["settings", "Façade engineers", "Get your calculations turned into coordinated geometry."],
      ["grid", "Glazing suppliers", "Receive reliable sizes and quantities."],
    ],
    benefits: [
      ["Fewer special panels", "Repetition is found early, which helps control cost."],
      ["Better fit on site", "Anchors and tolerances are planned, not improvised."],
      ["Reliable quantities", "Schedules come from the approved model."],
      ["Clear approvals", "Drawings show exactly what will be made."],
    ],
    faqs: [
      ["Which façade systems do you model?", "Unitized and stick-built curtain walls, cladding panels, structural glazing, skylights, and canopies."],
      ["Can you use our profile system?", "Yes. Send the system drawings or profiles, and we will model with them."],
      ["Do you provide quantities?", "Yes. Panel schedules and material takeoffs can be included."],
    ],
  },
  "shop-drawings-details": {
    image: "/images/services/shop-drawings.webp",
    inputs: ["Design drawings", "Revit models", "Specifications", "Site measurements", "Supplier data"],
    points: ["Drawn for the person who makes the part", "Coordinated with other trades", "Submittals and revisions tracked"],
    deliverables: [
      ["ruler", "Part drawings", "Complete dimensions, tolerances, and materials for each part."],
      ["layers", "Assembly drawings", "How parts fit together, with connection and weld details."],
      ["grid", "Installation layouts", "Positions and levels measured from building grids."],
      ["list", "Material lists", "Quantities, part marks, and finishes for ordering and production."],
      ["clipboard", "Submittal sets", "Organized sheets with a title block and revision record for approval."],
      ["wrench", "Field changes", "Drawings updated with site measurements before fabrication."],
    ],
    detail:
      "<p>Fabrication starts from the shop drawing, so a small mistake can be repeated many times. We check each sheet against the design information and ask when something is missing.</p><p>Comments from the review are logged and answered one by one, which makes the next submission easier to approve.</p><ul><li>Compared with architectural, structural, and MEP information</li><li>Openings, supports, and clearances reviewed</li><li>Old versions clearly replaced</li></ul>",
    audience: [
      ["factory", "Fabricators", "Start production from complete, readable drawings."],
      ["wrench", "Mechanical contractors", "Get duct and pipe drawings that fit the ceiling space."],
      ["settings", "Electrical contractors", "Plan trays, panels, and penetrations before installation."],
      ["helmet", "Steel contractors", "Detail members and connections for shop and site."],
      ["home", "Millwork shops", "Turn design drawings into buildable joinery."],
      ["building", "General contractors", "Keep submittals moving and coordinated."],
    ],
    benefits: [
      ["Less rework", "Questions are solved on the sheet and not in the workshop."],
      ["Smoother approvals", "Complete submittals are easier to review."],
      ["Faster installation", "Crews get positions, levels, and part marks in one place."],
      ["Clear version control", "Everyone knows which drawing is current."],
    ],
    faqs: [
      ["Which trades do you cover?", "MEP, architectural elements, structural steel, rebar, and precast."],
      ["Can you work from our model?", "Yes. Drawings can be produced from your Revit model or from 2D design drawings."],
      ["Do you handle review comments?", "Yes. We log the comments, update the sheets, and prepare the next submission."],
    ],
  },
};

for (const entry of Object.values(library)) entry.faqs.push(...commonFaqs);

export default library;
