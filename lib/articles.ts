/**
 * Sample article text, shared by every post of the same topic.
 * To publish a real article, add its own "article" object (same shape) to the post in lib/posts.json.
 */
export type Article = {
  takeaways: string[];
  sections: { title: string; paragraphs: string[]; list?: string[] }[];
  quote: string;
};

export const sampleArticles: Record<string, Article> = {
  BIM: {
    takeaways: [
      "Agree on the purpose of the model before anyone starts modeling.",
      "Define the level of detail for each element, not for the whole project.",
      "Review the model at fixed points, so problems are found early.",
    ],
    sections: [
      {
        title: "Start with what the model is for",
        paragraphs: [
          "A BIM model can support design, coordination, quantities, scheduling, and facility management. Few projects need all of them. When the purpose is unclear, teams add detail that nobody uses and miss information that somebody needs.",
          "Write down who will use the model and what decision it helps them make. That short list sets the scope for everything that follows.",
        ],
        list: ["Who will open the model?", "What will they check, measure, or export?", "At which project stage do they need it?"],
      },
      {
        title: "Set clear information requirements",
        paragraphs: [
          "Level of development should be set element by element. A structural column may need exact geometry, while loose furniture only needs a placeholder.",
          "Include naming rules, shared coordinates, file formats, and responsibilities in the BIM execution plan. These details feel small at the start and become expensive to fix later.",
        ],
      },
      {
        title: "Coordinate in short cycles",
        paragraphs: [
          "Combine the discipline models on a regular schedule and review the issues together. Group related clashes, assign one owner to each group, and agree on a date for the fix.",
          "A short weekly review usually works better than one long session before a deadline, because each decision still has room to change the design.",
        ],
      },
      {
        title: "Hand over a model people can use",
        paragraphs: [
          "Before handover, remove unused views and families, check the parameters, and confirm that drawings match the model. Include a short note that explains how the file is organized.",
        ],
        list: ["Model and drawings match", "Parameters are complete", "Links and worksets are clean", "Open issues are listed"],
      },
    ],
    quote: "A useful model is not the one with the most detail. It is the one that answers the question someone is asking.",
  },
  MEP: {
    takeaways: [
      "Reserve space for services while the structure can still change.",
      "Coordinate the largest and least flexible systems first.",
      "Keep room for access, insulation, and supports, not only for the pipe or duct.",
    ],
    sections: [
      {
        title: "Why MEP coordination is difficult",
        paragraphs: [
          "Ducts, pipes, cable trays, and sprinklers share the same ceiling space, and each trade often designs its own system first. On paper, every layout works. Together, they compete for the same few centimeters.",
          "A coordinated 3D model brings these layouts into one place, so conflicts are settled on screen and not on a ladder.",
        ],
      },
      {
        title: "Agree on a routing order",
        paragraphs: [
          "Some systems are easier to move than others. Gravity drainage needs a slope, and large ducts have few alternative routes. Small pipes and conduits can usually bend around them.",
        ],
        list: ["Gravity drainage", "Large ductwork", "Main pipework and sprinklers", "Cable trays", "Small pipes and conduits"],
      },
      {
        title: "Model what the installer needs",
        paragraphs: [
          "A pipe without insulation or a duct without hangers looks fine in the model and fails on site. Include insulation, supports, flanges, and access zones for valves and equipment.",
          "Ask the installation team to review the crowded areas. They often spot access problems that clash software does not report.",
        ],
      },
      {
        title: "Turn the model into drawings",
        paragraphs: [
          "When the model is approved, create shop drawings from it directly. Show dimensions from structural grids, elevations, sizes, and penetrations. If the model changes, update the drawings from the same source.",
        ],
      },
    ],
    quote: "If a valve cannot be reached after the ceiling is closed, the model was not finished.",
  },
  "Scan to BIM": {
    takeaways: [
      "Define the deliverable before booking the scan.",
      "Record where the scanner could not see, and say so in the model.",
      "Agree on tolerances in writing.",
    ],
    sections: [
      {
        title: "Old drawings are rarely the whole story",
        paragraphs: [
          "Buildings change. Walls move, services are added, and records are lost. A laser scan captures what is there today, so the design team starts from measured conditions.",
          "The scan itself is only a set of points. Its value comes from turning those points into drawings or a model that people can work with.",
        ],
      },
      {
        title: "Plan the scan around the deliverable",
        paragraphs: ["A model for space planning needs less detail than one for replacing pipework. Decide this first, because it affects the number of scan positions, the time on site, and the cost."],
        list: ["Areas and floors to include", "Disciplines to model", "Level of detail", "Required tolerance", "Software and version"],
      },
      {
        title: "From points to model",
        paragraphs: [
          "The scans are registered into one point cloud, cleaned, and aligned to project coordinates. Modelers then trace walls, floors, structure, and services, and check the geometry against the cloud.",
          "Real walls lean and floors slope. Agree when to model the real shape and when to simplify it, and note the rule in the file.",
        ],
      },
      {
        title: "Check before you design",
        paragraphs: ["Compare the finished model with the point cloud in several sections. Mark hidden areas, such as closed ceilings, as assumed, so nobody treats them as measured."],
      },
    ],
    quote: "The most helpful note in an as-built model is often the one that says: not visible during the survey.",
  },
  "CAD drafting": {
    takeaways: [
      "Standards come first: layers, text, scales, and title blocks.",
      "Dimension from fixed references, not from finishes.",
      "A second person should check every sheet.",
    ],
    sections: [
      {
        title: "Good drawings answer questions",
        paragraphs: [
          "A drawing is an instruction. The person reading it may be on a busy site with no time to call the office, so it should be complete, consistent, and easy to read.",
          "Missing dimensions and unclear notes lead to questions, and each question takes time from both teams.",
        ],
      },
      {
        title: "Set up the file properly",
        paragraphs: ["Agree on the template before drafting starts. A clean file is easier to update, easier to share, and easier to check."],
        list: ["Layer names and colors", "Text and dimension styles", "Sheet sizes and scales", "Title block and revision table", "File naming"],
      },
      {
        title: "Draft from the general to the detailed",
        paragraphs: [
          "Start with grids, levels, and main walls. Add openings, stairs, and fixed elements next, then dimensions, notes, and details. This order keeps corrections small when the design changes.",
          "Link details to the plans they belong to, so a reader can move between sheets without guessing.",
        ],
      },
      {
        title: "Check the set as one document",
        paragraphs: ["Review plans, sections, and schedules together. Door numbers, levels, and dimensions should match on every sheet. Print a page at full size at least once, because errors are easier to see on paper."],
      },
    ],
    quote: "If two sheets disagree, the site team has to guess. Drawings exist so that nobody has to.",
  },
  "Façade": {
    takeaways: [
      "Model the joint, not only the panel.",
      "Reduce the number of unique panels where the design allows it.",
      "Allow for movement and site tolerance from the beginning.",
    ],
    sections: [
      {
        title: "The façade connects everything",
        paragraphs: [
          "The building envelope meets the structure, the floors, the roof, and the services. It also has to manage water, air, heat, and movement. Small gaps in coordination show up quickly.",
          "A detailed model helps the team study these meeting points before panels are ordered.",
        ],
      },
      {
        title: "Plan the panels early",
        paragraphs: ["Panel size affects transport, lifting, cost, and appearance. Study the grid while the design is still flexible, and look for panels that can share the same size."],
        list: ["Maximum transport and lifting size", "Typical and special panels", "Joint widths", "Openings and corner conditions"],
      },
      {
        title: "Coordinate anchors and structure",
        paragraphs: [
          "Anchors often sit close to slab edges, reinforcement, and embedded plates. Include them in the model and review them with the structural team.",
          "Concrete and steel are never built to the exact millimeter. Adjustable brackets and clear tolerance notes help installers absorb the difference.",
        ],
      },
      {
        title: "Use the model for fabrication",
        paragraphs: ["When the geometry is approved, take panel schedules, quantities, and shop drawings from the model. Give each panel a mark that stays the same from factory to site."],
      },
    ],
    quote: "Panels are what people see. Joints decide how well the façade works.",
  },
  Rendering: {
    takeaways: [
      "Decide what the image has to communicate.",
      "Approve the camera view before materials and lighting.",
      "Collect references early, so feedback is about the design.",
    ],
    sections: [
      {
        title: "Start with the audience",
        paragraphs: [
          "A planning officer, an investor, and a home buyer look for different things. One wants to understand scale, another looks for value, and the third imagines living there.",
          "Choose views that answer the main question for that audience. Three well-chosen images are often more useful than ten similar ones.",
        ],
      },
      {
        title: "Prepare the right information",
        paragraphs: ["Clear input shortens the process. Send drawings or a model, material references, and notes about the surroundings."],
        list: ["Plans, elevations, or a 3D model", "Material and color references", "Landscape and site context", "Preferred time of day", "Image sizes and deadline"],
      },
      {
        title: "Review in stages",
        paragraphs: [
          "First, approve the camera position with a plain gray model. Next, review materials and lighting in a draft image. People, plants, and final color come last.",
          "Changing a camera at the end means repeating most of the work, so it is worth taking time over the first step.",
        ],
      },
      {
        title: "Keep the image honest",
        paragraphs: ["A rendering should show what can be built. Use real materials, realistic planting, and correct proportions, so the finished building meets the expectations that the image created."],
      },
    ],
    quote: "The best rendering makes people talk about the building, not about the rendering.",
  },
  "Shop drawings": {
    takeaways: [
      "Draw for the person who will cut, weld, or install the part.",
      "Confirm site dimensions before fabrication.",
      "Track revisions so that only one version is in use.",
    ],
    sections: [
      {
        title: "From design intent to fabrication",
        paragraphs: [
          "Design drawings show what the building should be. Shop drawings show how each part will be made and installed. They add exact sizes, materials, connections, and tolerances.",
          "Because fabrication starts from these sheets, a small error can be repeated many times before anyone notices it.",
        ],
      },
      {
        title: "What each sheet should include",
        paragraphs: ["A fabricator should be able to work from the sheet without searching through other documents."],
        list: ["Plan, elevation, and section of the part", "Complete dimensions and tolerances", "Material and finish", "Connection or weld details", "Part marks and quantities"],
      },
      {
        title: "Coordinate before submission",
        paragraphs: [
          "Compare the drawing with the architectural, structural, and MEP information. Openings, supports, and clearances deserve special attention.",
          "When information is missing, ask. A clear question before submission is much faster than a rejected drawing.",
        ],
      },
      {
        title: "Manage review and revisions",
        paragraphs: ["Keep a simple log of what was submitted, when it came back, and what changed. Mark revisions clearly on the sheet, and withdraw old versions from the workshop."],
      },
    ],
    quote: "A good shop drawing lets the workshop start without a phone call.",
  },
};
