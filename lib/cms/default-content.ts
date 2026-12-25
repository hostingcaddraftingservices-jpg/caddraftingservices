import { engagementIntro, engagementModels } from "@/lib/engagement-models";
/** Starter content. It is shown until the same section is saved in the admin panel. */
const services = [
  {
    title: "BIM Services",
    href: "/services/bim-services",
    image: "/images/services/bim.webp",
    description: "Intelligent 3D Building Information Modeling (BIM) to elevate your design, coordination, and construction process.",
    includes: ["Architectural", "Structural", "MEP"],
  },
  {
    title: "Scan to BIM Services",
    href: "/services/scan-to-bim-services",
    image: "/images/services/scan-to-bim.webp",
    description: "Accurate conversion of point cloud laser scans into intelligent 3D BIM models for renovation and retrofitting.",
    includes: ["Revit-Based Services", "CAD-Based Services"],
  },
  {
    title: "CAD Services",
    href: "/services/cad-services",
    image: "/images/services/cad.webp",
    description: "Precision 2D drafting and conversion services tailored for architecture, engineering, and construction.",
    includes: ["CAD Drafting Services", "CAD Conversion Services", "As-Built Drawing Services"],
  },
  {
    title: "3D Rendering Services",
    href: "/services/3d-rendering-services",
    image: "/images/services/3d-rendering.webp",
    description: "Photorealistic architectural visualizations that bring your projects to life before construction begins.",
    includes: ["Architectural Rendering Services", "Architectural Walkthrough", "Planning & Site Visualization Services"],
  },
  {
    title: "Façade BIM Services",
    href: "/services/facade-bim-services",
    image: "/images/services/facade-bim.webp",
    description: "Comprehensive façade 3D modeling, curtain wall detailing, and shop drawings for modern building envelopes.",
    includes: [
      "Facade BIM Services",
      "Curtain Wall & Glazing BIM Services",
      "Cladding & Panel BIM Services",
      "Facade Documentation & Coordination Services",
    ],
  },
  {
    title: "Shop Drawings & Details",
    href: "/services/shop-drawings-details",
    image: "/images/services/shop-drawings.webp",
    description: "Detailed fabrication and installation blueprints ensuring absolute accuracy and seamless on-site construction.",
    includes: [
      "MEP Shop Drawing Services",
      "Spool Drawing Services",
      "Architectural Shop Drawings & Details",
      "Structural Shop Drawings & Details",
    ],
  },
];

const heroSlides = [
  {
    title: "Flagship CAD Drafting Services",
    image: "/images/services/cad.webp",
    text: "Get exact CAD drawings for your buildings – constructions, MEP, landscapes, interiors, etc. We offer precise drawings created by our experienced staff to assist contractors in carrying out their jobs effectively.",
  },
  {
    title: "Industry-Leading Dedicated Workforce Solutions",
    image: "/images/hero/workforce.webp",
    text: "Hire dedicated offshore CAD drafters and BIM modelers who work as an extension of your in-house team. Scale your production capacity, slash hiring costs, and speed up turnaround times with dedicated resources.",
  },
  {
    title: "Premier MEP BIM Services",
    image: "/images/hero/mep.webp",
    text: "We deliver precise 3D MEP coordination models that prevent spatial clashes on site. Fully coordinated HVAC, plumbing, electrical, and fire protection systems aligned for seamless construction.",
  },
  ...[1, 3].map((i) => ({
    title: services[i].title,
    image: services[i].image,
    text: services[i].description,
  })),
];

const tools = [
  { name: "Revit", image: "/images/tools/revit.webp" },
  { name: "ReCap Pro", image: "/images/tools/recap-pro.webp" },
  { name: "AutoCAD", image: "/images/tools/autocad.webp" },
  { name: "BIM Collaborate Pro", image: "/images/tools/bim-collaborate-pro.webp" },
  { name: "Navisworks", image: "/images/tools/navisworks.webp" },
  { name: "3ds Max", image: "/images/tools/3ds-max.webp" },
];

const aboutParagraphs = [
  "CAD Drafting Services is committed to providing building design support solutions that are accurate and reliable for companies in the AEC industry all over the world. We are really good at drafting, creating BIM models, and making construction documents. This helps architects, engineers, contractors, and design firms get their work done efficiently and with more confidence.",
  "Our team knows a lot about the industry. Uses the latest design technologies to make precise drawings and smart 3D models. These models help with planning, coordination, and getting projects done. We make sure that every stage of the process is done with quality, consistency, and accuracy. We do this from the beginning, when ideas are being developed, to the end, when all the details are in place.",
  "At CAD Drafting Services, we want to build relationships with our clients that last a long time. We do this by being professional, transparent, and always available to help. We help businesses by reducing their workload, using their resources wisely, and making sure their documents are accurate. This way, our clients can focus on growing their business while we take care of the details that make a project successful.",
];

const stats = [
  { icon: "users", value: "132+", label: "Global Architects & Engineers" },
  { icon: "building", value: "15000+", label: "Projects Completed" },
  { icon: "userCheck", value: "500+", label: "Global Clients" },
  { icon: "calendar", value: "22+", label: "Years of Operation" },
  { icon: "globe", value: "15+", label: "Countries Served" },
];

const sectors = [
  { title: "Commercial Real Estate", image: "/images/sectors/commercial-real-estate.jpg", text: "High-precision models and coordination for corporate towers and office complexes." },
  { title: "Healthcare Facilities", image: "/images/sectors/healthcare-facilities.jpg", text: "Specialized layout plans meeting stringent medical coding and airflow regulations." },
  { title: "Residential High-Rises", image: "/images/sectors/residential-high-rises.jpg", text: "Smart 3D drafting and structural layouts optimized for modern urban living." },
  { title: "Industrial Plants", image: "/images/sectors/industrial-plants.jpg", text: "Complex piping, equipment layout modeling, and steel structure detailing." },
  { title: "Educational Institutions", image: "/images/sectors/educational-institutions.jpg", text: "Scalable BIM models for universities, schools, and state-of-the-art campus facilities." },
  { title: "Infrastructure & Bridges", image: "/images/sectors/infrastructure-bridges.jpg", text: "Heavy civil structural drawings, reinforcement models, and highway layouts." },
  { title: "Hospitality & Hotels", image: "/images/sectors/hospitality-hotels.jpg", text: "Interior rendering and shop drawings for premium hotels, resorts, and suites." },
  { title: "Retail Complexes", image: "/images/sectors/retail-complexes.jpg", text: "Storefront detailing, cladding mockups, and MEP plans for multi-brand retail outlets." },
];

const standards = [
  "International Building Code (IBC)",
  "AWS (American Welding Society)",
  "International Residential Code (IRC)",
  "DIN (Deutsches Institut fur Normung)",
  "International Zoning Code (IZC)",
  "ADM",
  "AIA (American Institute of Architects)",
  "ANSI (American National Standard Institute)",
  "RIBA (Royal Institute of British Architects)",
  "AA ASD (Aluminum Standards and Data US Customary)",
  "ISO 19650 (BIM STANDARD)",
  "ASTM (American Society for Testing and Materials)",
  "National Fire Protection Association (NFPA) Codes",
  "International Mechanical Code (IMC)",
  "International Plumbing Code (IPC)",
  "IEC (International Electrotechnical Commission)",
  "ASME (American Society of Mechanical Engineers)",
  "EN (Europaische Norm)",
];

const processSteps = [
  { icon: "search", title: "Discovery & Scoping", text: "We review your drawings, models, and goals to define deliverables, level of detail, applicable standards, and timelines before any work begins." },
  { icon: "file", title: "Contract Alignment", text: "NDAs, service agreements, and SLAs are signed to ensure full confidentiality, accountability, and clarity in engagement documentation expectations." },
  { icon: "users", title: "Team Allocation", text: "A dedicated team of CAD/BIM specialists is assembled and briefed. Project leads, modelers, and QA reviewers are matched to your scope and complexity." },
  { icon: "settings", title: "Execution & QA", text: "Drawings and models are produced to your standards, with regular progress updates and a multi-tier QA/QC review at every stage." },
  { icon: "check", title: "Final Delivery", text: "Final files are delivered in your preferred formats, fully checked, well layered, and ready to use on your project." },
];

const countries = [
  { name: "Australia", flag: "/images/flags/australia.svg" },
  { name: "Austria", flag: "/images/flags/austria.svg" },
  { name: "Denmark", flag: "/images/flags/denmark.svg" },
  { name: "France", flag: "/images/flags/france.svg" },
  { name: "Germany", flag: "/images/flags/germany.svg" },
  { name: "Italy", flag: "/images/flags/italy.svg" },
  { name: "Ireland", flag: "/images/flags/ireland.svg" },
  { name: "UK", flag: "/images/flags/uk.svg" },
  { name: "Canada", flag: "/images/flags/canada.svg" },
  { name: "USA", flag: "/images/flags/usa.svg" },
  { name: "Norway", flag: "/images/flags/norway.svg" },
  { name: "UAE", flag: "/images/flags/uae.svg" },
  { name: "Netherlands", flag: "/images/flags/netherlands.svg" },
  { name: "Poland", flag: "/images/flags/poland.svg" },
  { name: "Malaysia", flag: "/images/flags/malaysia.svg" },
];

const regions = [
  { name: "North America", places: "USA, Canada" },
  { name: "United Kingdom & Ireland", places: "UK, Ireland" },
  { name: "Western Europe", places: "Germany, France, Austria, Netherlands, Italy" },
  { name: "Northern & Eastern Europe", places: "Denmark, Norway, Poland" },
  { name: "Middle East", places: "UAE" },
  { name: "Asia Pacific", places: "Australia, Malaysia" },
];

const trustItems = ["NDA Protected", "100% Confidential", "24-Hour Response"];

const testimonials = [
  { name: "Sarah M.", role: "General Contractor, UK", rating: 5, quote: "Their MEP clash detection caught massive routing issues in our HVAC system before we broke ground. The ROI on their coordination services was immediate and saved us weeks of rework." },
  { name: "David R.", role: "Principal Architect, USA", rating: 4, quote: "Outsourcing our Revit modeling to them has completely transformed our firm. We increased our production output by 40% without the overhead of hiring local staff. Extremely accurate LOD 400 models." },
  { name: "Andrew H.", role: "Senior Structural Engineer, Australia", rating: 5, quote: "We've worked with multiple drafting services over the years, but their attention to detail, adherence to local building standards (RIBA/IBC), and 24-hour response times are unmatched." },
  { name: "Michael K.", role: "BIM Manager, Germany", rating: 4.5, quote: "The speed and level of detail (LOD 350) they achieved on our prefabrication model was stellar. They coordinated over 120 MEP clashes in Navisworks ahead of schedule." },
  { name: "Elena G.", role: "Project Architect, Canada", rating: 4, quote: "Their shop drawings and scan-to-BIM conversions are highly reliable. They understand building standard codes deeply and integrate changes overnight." },
];

const faqs = [
  { question: "What software do you use to get things done?", answer: "We use a lot of software like Autodesk Revit, Navisworks Manage, AutoCAD, Tekla Structures, and Civil 3D." },
  { question: "What is your time frame for finishing projects?", answer: "It takes us an amount of time to finish each project, but since we have people all around the world, we can often give you updates the next morning so you can look at them away." },
  { question: "How do you ensure quality and drawing precision?", answer: "We employ a multi-tier QA/QC process. Models and sheets are drafted by specialists, cross-referenced with your local standards, and reviewed by senior engineers before delivery to eliminate clashes and coordinate sheets." },
  { question: "Is my project data and IP information protected by non-disclosure?", answer: "Definitely. Any information related to a project and its files are strictly treated according to the confidentiality policy. We are ready to sign a Non-Disclosure Agreement (NDA) prior to working on your data. Your data will not be provided to anyone but you." },
  { question: "What file formats do you accept and provide?", answer: "We work with almost all kinds of source files: PDF, DWG, DXF, RVT, IFC, and even scanned images. We provide the deliverable file(s) in the format which suits you best - either DWG, RVT or PDF - well layered, fully dimensioned and ready-to-print." },
  { question: "Are you ready to complete both one-time and long-term tasks?", answer: "We are ready to complete various kinds of orders - starting from conversion of one floor plan to long-term outsourcing of your projects. You pay for exactly what you order." },
];

const serviceOptions = [
  "Architectural BIM & Revit Modeling",
  "MEPF BIM Modeling & Coordination",
  "BIM Coordination, Clash Detection & Resolution",
  "Scan-to-BIM & As-Built Modeling",
  "MEPF Shop Drawings & Fabrication Drawings",
  "CAD Drafting Services",
  "Construction Documentation Services",
  "Structural BIM & Revit Modeling",
  "3D Rendering, Visualization & Walkthroughs",
  "Revit Family Creation & BIM Content",
  "Dedicated BIM & VDC Team",
  "4D/5D BIM & Quantity Takeoffs",
  "Other BIM / AEC Services",
];

export const home = {
  /** 1 Original, 2 Bright, 3 Red blueprint, 4 Dark CAD workspace */
  design: 1,
  heroSlides,
  tools,
  aboutParagraphs,
  stats,
  services,
  sectors,
  standards,
  processSteps,
  countries,
  regions,
  trustItems,
  testimonials,
  faqs,
  serviceOptions,
};

export const site = {
  name: "CAD Drafting Services",
  tagline: "Serving architects, engineers, and contractors worldwide",
  logo: "/images/logo.webp",
  email: "info@caddraftingservices.online",
  phone: "+1 260 253 0106",
  footerText:
    "Delivering high-quality CAD Drafting and BIM Modeling services for the global AEC industry. Precision, accuracy, and quick turnaround.",
  copyright: "© 2026 CAD Drafting Services. All rights reserved.",
  quoteButton: "Get a Quote",
  socials: [
    { name: "LinkedIn", href: "https://www.linkedin.com/company/cad-drafting-services-online/" },
    { name: "X", href: "https://x.com/cds_insider" },
    { name: "Instagram", href: "https://www.instagram.com/caddraftingservices.online/" },
  ],
  badges: [
    { image: "/images/stamps/stamp-1.webp", alt: "ISO 19650" },
    { image: "/images/stamps/stamp-2.webp", alt: "ISO 27001" },
    { image: "/images/stamps/stamp-3.webp", alt: "GDPR" },
    { image: "/images/stamps/stamp-4.webp", alt: "Google Partner" },
  ],
};

const link = (label: string, slug: string) => ({ label, href: `/services/${slug}` });

export const menu = {
  servicesLabel: "Services",
  columns: [
    {
      title: "BIM modeling",
      links: [
        link("BIM Services", "bim-services"),
        link("Architectural BIM", "architectural-bim-services"),
        link("Architectural 3D Modeling", "architectural-3d-modeling-services"),
        link("Structural BIM", "structural-bim-modeling"),
        link("Tekla BIM Services", "tekla-bim-services"),
        link("MEP BIM Services", "mep-bim-services"),
        link("Mechanical BIM Services", "mechanical-bim-services"),
        link("Electrical BIM Services", "electrical-bim-services"),
        link("Plumbing BIM Services", "plumbing-bim-services"),
        link("MEP Coordination", "mep-coordination-services"),
        link("Clash Detection", "mep-clash-detection-services"),
        link("Revit Modeling", "revit-modeling"),
      ],
    },
    {
      title: "Scan & conversion",
      links: [
        link("Scan to BIM Services", "scan-to-bim-services"),
        link("Point Cloud to BIM", "point-cloud-to-bim"),
        link("As-Built BIM Modeling", "as-built-bim-modeling"),
        link("CAD to BIM Conversion", "cad-to-bim-conversion"),
        link("PDF to BIM Conversion", "pdf-to-bim"),
        link("PDF to CAD Conversion", "pdf-to-cad-conversion"),
        link("Scan to CAD Drafting", "scan-to-cad-drafting"),
      ],
    },
    {
      title: "CAD & shop drawings",
      links: [
        link("CAD Services", "cad-services"),
        link("Architectural CAD Drafting", "architectural-cad-drafting"),
        link("Structural CAD Drafting", "structural-cad-drafting"),
        link("MEP CAD Drafting", "mep-cad-drafting"),
        link("As-Built Drawings", "as-built-drawing-services"),
        link("Shop Drawings & Details", "shop-drawings-details"),
        link("MEP Shop Drawings", "mep-shop-drawings"),
      ],
    },
    {
      title: "Visuals & façade",
      links: [
        link("3D Rendering Services", "3d-rendering-services"),
        link("Exterior Rendering", "3d-exterior-rendering-services"),
        link("Interior Rendering", "3d-interior-rendering-services"),
        link("Architectural Walkthrough", "architectural-walkthrough"),
        link("Façade BIM Services", "facade-bim-services"),
        link("Curtain Wall Modeling", "curtain-wall-modeling"),
        link("Cladding & Panel BIM", "cladding-panel-bim"),
      ],
    },
  ],
  promo: {
    title: "15000+ projects completed",
    text: "Get a free quote within 24 hours",
    button: "All services",
    href: "/services",
  },
  links: [
    { label: "About Us", href: "/#about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blogs", href: "/blogs" },
  ],
};

export const seo = {
  title: "CAD & BIM Outsourcing Services | Premium Drafting & Modeling",
  description:
    "High quality CAD Drafting, BIM Modeling, Scan to BIM, and 3D Rendering services for AEC professionals worldwide. 22+ years serving global clients.",
  ogImage: "/images/blog/dummy-03.webp",
  googleVerification: "",
  bingVerification: "",
  googleAnalyticsId: "",
  tagManagerId: "",
  metaPixelId: "",
  clarityId: "",
  robotsBlocked: [] as string[],
  pages: [
    { path: "/services", title: "Services | CAD Drafting Services", description: "CAD drafting, BIM modeling, Scan to BIM, 3D rendering, façade, and shop drawing services." },
    { path: "/blogs", title: "Blog | CAD Drafting Services", description: "Stay updated with the latest trends in digital construction, LOD standards, and international CAD/BIM compliance." },
    { path: "/engagement-models", title: "Engagement Models | CAD Drafting Services", description: engagementIntro },
    ...engagementModels.map((m) => ({ path: `/engagement-models/${m.slug}`, title: `${m.title} | CAD Drafting Services`, description: m.excerpt })),
    { path: "/about-us", title: "About Us | CAD Drafting Services", description: "Learn about CAD Drafting Services: CAD drafting, BIM modeling and construction documentation for architects, engineers, contractors and design firms." },
    { path: "/contact-us", title: "Contact Us | CAD Drafting Services", description: "Contact CAD Drafting Services about CAD drafting, BIM modeling, Scan to BIM and 3D rendering. Share your project scope and get a reply from our team." },
    { path: "/pricing", title: "Pricing | CAD Drafting Services", description: "Hourly, fixed-price, and dedicated staff options for CAD drafting and BIM projects." },
    { path: "/news-updates", title: "News & Updates | CAD Drafting Services", description: "Company announcements, team expansion, and technology updates from CAD Drafting Services." },
    { path: "/privacy-policy", title: "Privacy Policy | CAD Drafting Services", description: "How CAD Drafting Services collects, uses, and protects your information." },
  ],
};

export const pricing = {
  label: "Pricing",
  title: "Our pricing models",
  text: "Choose the option that fits your scope, timeline, and budget.",
  image: "/images/bim/arch-night.webp",
  buttons: [{ label: "Get a Quote", href: "#contact" }, { label: "Compare Plans", href: "#plans" }],
  faqTitle: "Common questions",
  faqText: "Quick answers about our CAD drafting, Revit modeling, and coordination services.",
  /** Empty: the questions of the home page are shown. */
  faqs: [] as { question: string; answer: string }[],
  formTitle: "Let's discuss your project",
  formText: "Tell us what you need and receive a free pricing estimate and detailed technical proposal within 24 hours.",
  closing: {
    title: "Let's discuss your project",
    text: "Choose the option that fits your scope, timeline, and budget.",
    buttons: [{ label: "Contact us", href: "#contact" }, { label: "View Services", href: "/services" }],
  },
  plans: [
  {
    name: "Hourly basis",
    recommended: false, button: "Contact us",
    text: "For work that is still changing. Buy a block of hours at a discounted rate and use it as needed.",
    facts: [{ label: "Flexibility", value: "High" }, { label: "Billing", value: "Every two weeks or monthly" }, { label: "Team", value: "Shared expert pool" }, { label: "Ideal for", value: "Concept design, evolving projects" }],
  },
  {
    name: "Project basis",
    recommended: true, button: "Contact us",
    text: "For a clear scope and fixed deliverables. We review the project first, then agree on a fixed price.",
    facts: [{ label: "Price", value: "Fixed" }, { label: "Billing", value: "Milestone payments" }, { label: "Revisions", value: "Unlimited within scope" }, { label: "Ideal for", value: "Construction documents, structural detailing" }],
  },
  {
    name: "Staff augmentation",
    recommended: false, button: "Contact us",
    text: "For ongoing work. A dedicated specialist works only for your firm, as part of your team.",
    facts: [{ label: "Time", value: "Full-time, 160 hours a month" }, { label: "Billing", value: "Monthly flat rate" }, { label: "Team", value: "Fully embedded" }, { label: "Ideal for", value: "Large AEC firms, ongoing pipelines" }],
  },
],
};

const engagementPage = (slug: string, image: string, stepsImage: string) => {
  const model = engagementModels.find((m) => m.slug === slug)!;
  return {
    label: "Engagement Models",
    title: model.title,
    text: model.intro,
    /** Text of the card on the overview page */
    excerpt: model.excerpt,
    image,
    buttons: [{ label: "Get a Quote", href: "#contact" }, { label: "How It Works", href: "#steps" }],
    fitsTitle: "When it fits",
    goodFor: model.goodFor,
    stepsTitle: "How it works",
    stepsImage,
    steps: model.steps,
  };
};

export const engagement = {
  overview: {
    label: "Engagement Models",
    title: "Engagement Models",
    text: engagementIntro,
    image: "/images/hero/workforce.webp",
    buttons: [{ label: "Get a Quote", href: "#contact" }, { label: "Compare Models", href: "#models" }],
  },
  cadTeams: engagementPage("dedicated-cad-teams", "/images/bim/draw-floor-plan.webp", "/images/bim/draw-section.webp"),
  bimTeams: engagementPage("dedicated-bim-teams", "/images/bim/arch-building.webp", "/images/bim/mep-systems.webp"),
  projectBased: engagementPage("project-based", "/images/bim/arch-night.webp", "/images/bim/arch-plan.webp"),
  hourlyBased: engagementPage("hourly-based", "/images/bim/draw-detail.webp", "/images/bim/draw-elevation.webp"),
  othersTitle: "Other engagement models",
  formTitle: "Tell us about your project",
  formText: "Share your drawings, scope and timeline. Our team will review the information and reply with the next steps.",
  closing: {
    title: "Let's Talk About Your Project",
    text: "Choose how you want to work with us. You can change model as your projects change.",
    buttons: [{ label: "Get a Quote", href: "#contact" }, { label: "View Pricing", href: "/pricing" }],
  },
};

export const about = {
  hero: {
    label: "About Us",
    title: "Building Design Support for the AEC Industry",
    text: "CAD Drafting Services supports architects, engineers, contractors and design firms with CAD drafting, BIM modeling and construction documents.",
    image: "/images/bim/arch-building.webp",
    buttons: [{ label: "Contact Us", href: "/contact-us" }, { label: "View Services", href: "/services" }],
  },
  story: {
    label: "Who We Are",
    title: "Accurate Drawings and Models, From First Idea to Final Detail",
    text: aboutParagraphs.join("\n\n"),
    image: "/images/hero/workforce.webp",
    buttons: [{ label: "Talk to Our Team", href: "/contact-us" }],
  },
  showNumbers: true,
  mission: {
    title: "Our Mission",
    text: "To provide building design support that is accurate and reliable, so our clients get their work done efficiently and with more confidence.",
  },
  vision: {
    title: "Our Vision",
    text: "To build long-lasting relationships with companies in the AEC industry all over the world, as the team that takes care of the details.",
  },
  values: {
    label: "Our Values",
    title: "What You Can Expect From Us",
    text: "",
    items: [
      { title: "Accuracy", text: "We make sure your drawings, models and documents are precise and consistent.", image: "/images/bim/draw-detail.webp" },
      { title: "Transparency", text: "We work openly and professionally with every client.", image: "/images/bim/draw-floor-plan.webp" },
      { title: "Availability", text: "We are available to help when you have a question about your project.", image: "/images/hero/workforce.webp" },
      { title: "Consistency", text: "Every stage gets the same care, from the first idea to the final details.", image: "/images/bim/draw-section.webp" },
      { title: "Current Technology", text: "We use the latest design technologies for precise drawings and smart 3D models.", image: "/images/bim/scan-split.webp" },
      { title: "Less Workload for You", text: "We take care of the documents, so you can focus on growing your business.", image: "/images/bim/arch-plan.webp" },
    ],
  },
  process: {
    label: "How We Work",
    title: "From Your Files to Finished Documents",
    text: "",
    image: "/images/bim/arch-plan.webp",
    steps: [
      { icon: "send", title: "Share Your Project", text: "Send us your drawings, scope and requirements." },
      { icon: "clipboard", title: "Agree on the Scope", text: "We review the information and discuss the next steps with you." },
      { icon: "layers", title: "Drafting and Modeling", text: "Our team prepares the drawings and models." },
      { icon: "check", title: "Review and Delivery", text: "We check the work and share the files with you." },
    ],
  },
  closing: {
    title: "Let's Talk About Your Project",
    text: "Share your drawings, scope and timeline. Our team will review the information and reply with the next steps.",
    buttons: [{ label: "Get a Quote", href: "/contact-us" }, { label: "View Services", href: "/services" }],
  },
};

export const contact = {
  label: "Contact Us",
  title: "Tell us about your project",
  text: "Share your drawings, scope and timeline. Our team will review the information and reply with the next steps.",
  formTitle: "Send us a message",
  formText: "Fields with a star are required.",
  replySubject: "Thank you for contacting us",
  replyText: "Thank you for your message. We have received your enquiry and our team will review it.\n\nWe will get back to you soon. If you want to add drawings or more details, simply reply to this email.",
};

export const news = {
  title: "News & updates",
  text: "Company announcements, team expansion, and technology updates.",
  items: [
  { title: "How CDS Delivers BIM Projects with 100% Clash-Free Coordination", date: "August 5, 2026", category: "Corporate", text: "How a structured coordination workflow reduces rework, RFIs, and project delays." },
  { title: "Best BIM Services for UK Commercial High-Rise Construction Projects", date: "July 1, 2026", category: "Corporate", text: "BIM support for compliant high-rise design, with better coordination, cost control, and approvals." },
  { title: "Best BIM Modeling Services Provider in USA | IBC Compliant", date: "June 29, 2026", category: "Corporate", text: "IBC-compliant Revit models from LOD 100 to 500, coordinated across disciplines." },
  { title: "CAD Drafting Services Integrates AI-Powered Coordinate Verification", date: "May 15, 2026", category: "Innovation", text: "A new step in our Revit workflow checks anchor placement and model coordinates automatically." },
  { title: "CDS Expands UK Operations with a New London Coordination Office", date: "April 8, 2026", category: "Expansion", text: "A Central London coordination office now supports our growing group of UK clients." },
  { title: "CDS Named a Top 10 BIM Outsourcing Partner by AEC Global Magazine", date: "March 12, 2026", category: "Awards", text: "Recognition for scalability, accuracy, and compliance on complex international projects." },
],
};

export const privacy = {
  title: "Privacy policy",
  html: "<h2>What this covers</h2><p>This notice covers information we collect through this website and in our offline business dealings. We may update it, and will tell you about significant changes where the law requires it.</p><h2>Information you give us</h2><p>This can include your name, job title, company, business contact details, and call recordings. It comes from online forms, offline contact, and, where permitted, third-party data providers.</p><h2>Information collected automatically</h2><p>We may collect device and browser data such as your IP address, device identifiers, and the pages you visit. Google Analytics cookies may be used, and Google may store that data in the United States. You can turn cookies off, although some features may then be limited.</p><h2>How we use it</h2><p>We use information to answer enquiries, provide services you request, run and improve the website, tell you about relevant services, and prevent fraud or legal violations.</p><h2>Who can see it</h2><p>Access is limited to staff who need it for their work. We do not sell personal data or share it with third parties, except where a law, regulation, or official request requires it.</p><h2>Security and storage</h2><p>We use technical, physical, and administrative safeguards. We keep data only as long as its purpose, the law, a dispute, or a contract requires. It may be processed in countries other than your own.</p><h2>Marketing emails</h2><p>We may send promotional emails, with your consent where the law requires it. You can opt out with the unsubscribe link or by contacting us.</p><h2>Your rights</h2><p>You can ask to see, correct, or delete your data, within legal limits. Depending on your local law, you may also restrict or object to processing, or ask for a portable copy.</p><h2>Contact us</h2><p>For privacy questions or requests, write to <a href=\"mailto:info@caddraftingservices.online\">info@caddraftingservices.online</a>.</p>",
};
