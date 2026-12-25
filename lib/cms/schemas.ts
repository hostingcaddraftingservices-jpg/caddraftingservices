import type { ContentKey } from "@/lib/cms/types";

/** Describes a form. components/admin/SchemaForm.tsx draws the inputs from this. */
export type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "html" | "image" | "lines" | "toggle" | "icon" | "group" | "list" | "homeDesign";
  help?: string;
  fields?: Field[];
  /** Field shown as the title of a list item */
  titleField?: string;
  /** Name of one item, for the "Add ..." button */
  itemName?: string;
  /** Service designs that show this field. Without it, every design does. */
  designs?: number[];
};

const text = (name: string, label: string, help?: string): Field => ({ name, label, type: "text", help });
const area = (name: string, label: string, help?: string): Field => ({ name, label, type: "textarea", help });
const image = (name: string, label: string, help?: string): Field => ({ name, label, type: "image", help });
const lines = (name: string, label: string, help = "One item per line."): Field => ({ name, label, type: "lines", help });
const icon: Field = { name: "icon", label: "Icon", type: "icon" };
const group = (name: string, label: string, fields: Field[], help?: string): Field => ({ name, label, type: "group", fields, help });
const list = (name: string, label: string, itemName: string, titleField: string, fields: Field[], help?: string): Field => ({ name, label, type: "list", fields, itemName, titleField, help });

const hideHelp = "Leave the title empty to hide this section.";
const listHelp = "Remove all items to hide this section.";

const only = (designs: number[], field: Field): Field => ({ ...field, designs });
const html = (name: string, label: string): Field => ({ name, label, type: "html" });
const label = only([5, 7, 8, 11, 12, 13, 14, 15, 17, 18], text("label", "Small label above the title"));
const blankLine = "Leave an empty line between paragraphs.";

/** Top section of the engagement pages. */
const engagementTop: Field[] = [
  text("label", "Small label above the title"),
  text("title", "Title"),
  area("text", "Text", blankLine),
  image("image", "Image"),
  list("buttons", "Buttons", "button", "label", [text("label", "Text"), text("href", "Link")], "The first button is red. #contact opens the form."),
];

/** In the order of the page. The editor shows only the fields that the chosen design uses. */
export const serviceFields: Field[] = [
  group("hero", "Top section", [
    only([1, 3, 5, 6, 7, 8, 11, 12, 13, 14, 15, 16, 17, 18], text("eyebrow", "Small label above the title")),
    text("title", "Title"),
    area("text", "Text", blankLine),
    image("image", "Main image"),
    only([5], text("imageAlt", "Image description", "For search engines and screen readers.")),
    only([5], text("button", "Button text")),
    only([1, 2, 3, 4], image("before", "Before image (optional)", "Add one to show a before/after slider. The main image becomes the 'after' side.")),
    only([1, 2, 3, 4], text("beforeLabel", "Before label")),
    only([1, 2, 3, 4], text("afterLabel", "After label")),
    only([2, 6, 9, 19], lines("points", "Check points")),
    only([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19], text("inputsLabel", "Heading for accepted files")),
    only([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19], lines("inputs", "Accepted files")),
  ]),
  only([5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19], group("clients", "Logo wall", [
    text("label", "Small label"),
    text("title", "Title"),
    area("text", "Text"),
    text("button", "Button text"),
    list("items", "Logos", "logo", "name", [text("name", "Name"), image("image", "Logo", "Without a logo, the name is shown. Use client logos only with their permission.")], "Seven logos fit in one row."),
    only([5], { name: "clientsOnly", label: "Show clients only", type: "toggle", help: "Without clients, the section is hidden. Software logos are never shown." }),
  ], hideHelp)),
  only([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19], group("intro", "Introduction", [text("title", "Title"), area("text", "Text", blankLine), only([1, 2, 3, 4, 5, 7, 8, 11, 12, 13, 14, 15, 16, 17, 18], image("image", "Image")), only([5], text("imageAlt", "Image description", "For search engines and screen readers."))], hideHelp)),
  only([9, 19], group("second", "Second introduction column", [text("title", "Title"), html("html", "Text")], hideHelp)),
  only([8], group("levels", "Levels of development", [label, text("title", "Title"), area("text", "Text"), image("image", "Image"), list("items", "Levels", "level", "name", [text("name", "Level"), text("title", "Title"), area("text", "Text")], "Four fit in one row.")], hideHelp)),
  only([6, 9, 10, 19], group("detail", "Text panel", [only([10], text("label", "Small label above the title")), text("title", "Title"), html("html", "Text")], hideHelp)),
  group("offerings", "Services or deliverables", [
    label,
    only([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19], text("title", "Title")),
    only([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19], area("text", "Text")),
    list("items", "Items", "item", "title", [only([1, 2, 3, 4, 5, 7, 11, 12, 13, 14, 15, 17, 18], icon), text("title", "Title"), area("text", "Text"), text("href", "Link (optional)", "For example /services/bim-services"), only([2, 6, 8, 9, 10, 19], image("image", "Image"))]),
  ], listHelp),
  only([1, 2, 3, 4, 5, 7, 8, 10, 11, 12, 13, 15, 16, 17, 18], group("banner", "Call to action", [only([18], text("label", "Small label above the title")), text("title", "Title"), area("text", "Text")], hideHelp)),
  only([6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19], group("helper", "Call to action: not sure which service", [text("title", "Title"), area("text", "Text")], hideHelp)),
  only([1, 2, 3, 4, 5, 7, 12, 13, 17], group("detail", "Detailed text", [only([5, 7, 12, 13, 17], text("label", "Small label above the title")), text("title", "Title"), html("html", "Text"), only([5], image("image", "Image (optional)")), only([5], text("imageAlt", "Image description", "For search engines and screen readers."))], hideHelp)),
  only([5, 7], group("second", "Picture with text", [text("title", "Title"), html("html", "Text"), image("image", "Image"), only([5], text("imageAlt", "Image description", "For search engines and screen readers."))], hideHelp)),
  only([2, 3, 4, 12, 16, 18, 19], group("audience", "Who we work with", [only([12, 16, 18], text("label", "Small label above the title")), only([2, 3, 4, 12, 16, 18], text("title", "Title")), only([2, 3, 4, 12, 16, 18], area("text", "Text")), list("items", "Items", "item", "title", [icon, text("title", "Title"), only([2, 3, 4, 12, 18, 19], area("text", "Text"))])], listHelp)),
  only([1, 2, 3, 4, 5, 6, 7, 9, 10, 12, 13, 16, 17, 19], group("process", "Process", [
    only([5, 7, 12, 13, 16, 17], text("label", "Small label above the title")),
    text("title", "Title"),
    only([1, 2, 3, 4, 5, 7, 12, 13, 17], area("text", "Text")),
    only([1, 3, 5, 7, 12, 13, 17], image("image", "Image")),
    only([5], text("imageAlt", "Image description", "For search engines and screen readers.")),
    list("steps", "Steps", "step", "title", [only([6, 9, 10, 16, 19], icon), text("title", "Title"), area("text", "Text")]),
    only([5, 7, 12, 13, 17], area("note", "Closing line")),
  ], listHelp)),
  only([13], group("compare", "Before and after", [
    text("label", "Small label above the title"), text("title", "Title"), area("text", "Text"),
    image("before", "Picture before"), text("beforeLabel", "Label before"), area("beforeText", "Text before"),
    image("image", "Picture after"), text("afterLabel", "Label after"), area("afterText", "Text after"),
    list("items", "Cards below", "card", "title", [icon, text("title", "Title"), area("text", "Text")], "Four fit in one row."),
  ], hideHelp)),
  only([5, 7, 11, 12, 13, 15, 18], group("detailing", "Dark section with check points", [text("label", "Small label above the title"), text("title", "Title"), html("html", "Text"), image("image", "Image"), only([5], text("imageAlt", "Image description", "For search engines and screen readers.")), lines("points", "Check points", "One item per line. Text before a colon becomes bold.")], hideHelp)),
  only([5], group("banner2", "Second call to action", [text("title", "Title"), area("text", "Text")], "Leave the title empty to repeat the first one.")),
  only([5, 7, 13, 14], group("pair", "Text boxes", [only([14], text("title", "Title")), list("items", "Boxes", "box", "title", [text("title", "Title"), html("html", "Text"), only([5], image("image", "Image (optional)")), only([5], text("imageAlt", "Image description", "For search engines and screen readers."))])], listHelp)),
  only([6, 9, 16, 19], group("advantages", "Box with check points", [text("title", "Title or highlighted sentence"), lines("points", "Check points")], hideHelp)),
  only([1, 2, 3, 4, 6, 8, 9, 10, 14, 17, 19], group("benefits", "Why choose us", [text("title", "Title"), only([1, 2, 3, 4, 8, 10, 14, 17], area("text", "Text")), only([1, 2, 3, 4, 17], image("image", "Image")), list("items", "Items", "item", "title", [only([6, 9, 17, 19], icon), text("title", "Title"), area("text", "Text")])], listHelp)),
  only([8, 14, 16, 17], group("improvements", "Icon cards", [only([14, 17], text("label", "Small label above the title")), text("title", "Title"), area("text", "Text", blankLine), list("items", "Cards", "card", "title", [icon, text("title", "Title"), area("text", "Text", blankLine)], "Four fit in one row.")], hideHelp)),
  only([1, 3, 4], group("sectors", "Industries", [text("title", "Title"), area("text", "Text")], `${hideHelp} The industries themselves are edited under Home page.`)),
  only([5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19], group("industries", "Industries", [label, text("title", "Title"), only([5, 6, 7, 9, 10, 12, 13, 14, 16, 17, 18, 19], area("text", "Text")), list("items", "Industries", "industry", "title", [icon, text("title", "Title")], "Six fit best.")], hideHelp)),
  only([5], group("benefits", "Why choose us", [text("title", "Title"), area("text", "Text", blankLine)], hideHelp)),
  group("projects", "Projects", [
    only([5, 7, 12, 13, 14, 17, 18], text("label", "Small label above the title")),
    text("title", "Title"),
    area("text", "Text"),
    list("items", "Projects", "project", "title", [image("image", "Image"), text("title", "Title"), area("text", "Text"), text("location", "Location"), text("area", "Area"), text("sector", "Sector"), text("scope", "Scope")]),
  ], "Hidden until you add a project."),
  only([5, 6, 7, 9, 10, 13, 14, 17], group("reviews", "Client reviews", [text("title", "Title"), only([5], list("items", "Reviews for this page", "review", "name", [text("name", "Name"), text("role", "Role"), area("quote", "Review")], "Publish only reviews that clients really gave you. Without any, the reviews from the home page are shown."))], `${hideHelp} The reviews themselves are edited under Home page.`)),
  only([5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19], group("coverage", "Where we work", [text("title", "Title"), html("html", "Text"), text("note", "Line under the text"), html("endHtml", "Text below the region list"), only([5], { name: "hideRegions", label: "Hide the region list", type: "toggle" })], `${hideHelp} The regions themselves are edited under Home page.`)),
  only([5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19], group("articles", "Related articles", [text("title", "Title"), only([6, 8, 9, 10, 11, 15, 16, 19], area("text", "Text"))], `${hideHelp} Articles with a matching topic appear first.`)),
  group("faqs", "Questions and answers", [label, text("title", "Title"), list("items", "Questions", "question", "question", [text("question", "Question"), area("answer", "Answer")])], listHelp),
  group("closing", "Contact section", [text("title", "Title"), area("text", "Text", blankLine), only([5], text("button", "Button text"))]),
  only([6, 9, 10, 16, 19], group("start", "Closing call to action", [text("title", "Title"), area("text", "Text", blankLine), only([6, 9, 19], image("image", "Background image"))], hideHelp)),
];

/** Only the fields that one service design shows. */
export const fieldsForDesign = (design: number, fields: Field[] = serviceFields): Field[] =>
  fields.filter((f) => !f.designs || f.designs.includes(design)).map((f) => (f.fields ? { ...f, fields: fieldsForDesign(design, f.fields) } : f));

const hide: Field = { name: "hide", label: "Hide this section", type: "toggle" };
const buttons = list("buttons", "Buttons", "button", "label", [text("label", "Text"), text("href", "Link", "A page such as /pricing, or #contact for the enquiry form.")], "The first button is red. Two fit best.");
const alt = text("imageAlt", "Photo description", "For search engines and screen readers.");

/** Design 5 (see lib/cms/service-page.ts). Every section, in the order of the page. */
export const documentFields: Field[] = [
  group("hero", "1. Top section", [hide, text("eyebrow", "Small label above the title"), text("title", "Title"), area("text", "Text", blankLine), image("image", "Main image"), buttons, text("inputsLabel", "Heading above the trust points (optional)"), lines("inputs", "Trust points")]),
  group("intro", "2. Overview", [hide, text("label", "Small label"), text("title", "Title"), area("text", "Text", blankLine), image("image", "Image"), buttons]),
  group("offerings", "3. Service cards", [hide, text("label", "Small label"), text("title", "Title"), area("text", "Text"), text("cardLink", "Link text on every card"), list("items", "Cards", "card", "title", [icon, text("title", "Title"), area("text", "Text"), text("href", "Link", "The page that the card opens, or #contact for the enquiry form. Without a link, the card cannot be clicked."), image("image", "Photo on hover", "Without a photo, a matching one is used.")])], "Without cards, the section is hidden."),
  group("detail", "4. Scope tiles", [hide, text("label", "Small label"), text("title", "Title"), area("text", "Text above the tiles"), list("tiles", "Red tiles", "tile", "title", [text("title", "Title"), area("text", "Text below the title (optional)")])], "Without tiles, the section is hidden."),
  group("process", "5. Process", [hide, text("label", "Small label"), text("title", "Title"), area("text", "Text"), image("image", "Image"), list("steps", "Steps", "step", "title", [icon, text("title", "Title"), area("text", "Text")]), area("note", "Closing line")]),
  group("detailing", "6. Deliverables", [hide, text("label", "Small label"), text("title", "Title"), list("groups", "Cards", "card", "title", [text("title", "Title"), lines("items", "Check points")], "Three fit in one row."), html("endHtml", "Note below the cards"), image("image", "Image (shown only without cards)"), lines("points", "Check points (shown only without cards)")]),
  group("benefits", "7. Advantage cards", [hide, text("label", "Small label"), text("title", "Title"), area("text", "Text"), list("items", "Cards", "card", "title", [text("title", "Title"), area("text", "Text"), image("image", "Photo on hover")])]),
  group("clients", "8. Software logos", [hide, text("label", "Small label"), text("title", "Title"), area("text", "Text"), list("items", "Logos", "logo", "name", [text("name", "Name"), image("image", "Logo", "Without a logo, the name is shown."), { name: "showName", label: "Write the name below the logo", type: "toggle" }, area("text", "Text below (optional)")], "Four fit in one row.")]),
  group("industries", "9. Applications", [hide, text("label", "Small label"), text("title", "Title"), area("text", "Text"), list("items", "Cards", "card", "title", [text("title", "Title"), image("image", "Photo", "Without a photo, the icon is shown."), alt, icon, area("text", "Text below the title (optional)")])]),
  group("faqs", "10. Questions and enquiry form", [text("label", "Small label"), text("title", "Title"), list("items", "Questions", "question", "question", [text("question", "Question"), area("answer", "Answer")]), text("formTitle", "Heading above the form (optional)"), area("formText", "Text above the form (optional)")], "Always shown, because the buttons on the page open this form."),
  group("coverage", "11. Global markets", [hide, text("label", "Small label"), text("title", "Title", "Needed to show the section."), area("text", "Text"), list("countries", "Countries", "country", "name", [text("name", "Name"), text("code", "Short code", "For example US."), text("region", "Region"), text("note", "Line below the name"), image("image", "Photo"), text("alt", "Photo description", "For search engines and screen readers."), text("href", "Link (optional)", "Without a link, the card opens the enquiry form.")])]),
  group("articles", "12. Blog articles", [hide, text("title", "Title", "Needed to show the section.")], "The articles are edited under Blog posts."),
  group("closing", "13. Call to action", [hide, text("title", "Title"), area("text", "Text", blankLine), buttons]),
];

/** The form of one service: design 5 has its own. */
export const fieldsForPage = (design: number): Field[] => (design === 5 ? documentFields : fieldsForDesign(design));

const linkFields = [text("label", "Text"), text("href", "Link", "A page on this site, such as /pricing, or a full web address.")];

export const contentForms: Record<ContentKey, { title: string; intro: string; view: string; fields: Field[] }> = {
  home: {
    title: "Home page",
    intro: "Choose a home design and edit its content. Numbers, industries, reviews, and regions also appear on service pages.",
    view: "/",
    fields: [
      { name: "design", label: "Home page design", type: "homeDesign" },
      list("heroSlides", "Hero slides (Original design)", "slide", "title", [text("title", "Title"), area("text", "Text"), image("image", "Image")]),
      list("stats", "Numbers", "number", "label", [icon, text("value", "Number"), text("label", "Label")]),
      lines("aboutParagraphs", "About us", "One paragraph per line."),
      list("services", "Service cards", "service", "title", [text("title", "Title"), text("href", "Link"), image("image", "Image"), area("description", "Text"), lines("includes", "Includes")]),
      list("sectors", "Industries", "industry", "title", [text("title", "Title"), image("image", "Image"), area("text", "Text")]),
      list("processSteps", "Process steps", "step", "title", [icon, text("title", "Title"), area("text", "Text")]),
      list("testimonials", "Client reviews", "review", "name", [text("name", "Name"), text("role", "Role"), area("quote", "Review"), text("rating", "Stars (1 to 5)")], "Publish only reviews that clients really gave you."),
      list("faqs", "Questions and answers", "question", "question", [text("question", "Question"), area("answer", "Answer")]),
      list("tools", "Software logos", "logo", "name", [text("name", "Name"), image("image", "Logo")]),
      lines("standards", "Standards"),
      list("regions", "Regions (service pages)", "region", "name", [text("name", "Region"), area("places", "Countries")]),
      list("countries", "Countries with flags", "country", "name", [text("name", "Country"), image("flag", "Flag")]),
      lines("trustItems", "Trust points"),
      lines("serviceOptions", "Choices in the contact form"),
    ],
  },
  menu: {
    title: "Mega menu",
    intro: "Columns and links of the Services menu, the dark box beside them, and the other links in the header.",
    view: "/",
    fields: [
      text("servicesLabel", "Name of the mega menu"),
      list("columns", "Mega menu columns", "column", "title", [text("title", "Column title"), list("links", "Links", "link", "label", linkFields)], "Four columns fit best."),
      group("promo", "Box on the right", [text("title", "Title"), text("text", "Text"), text("button", "Button text"), text("href", "Button link")]),
      list("links", "Other header links", "link", "label", linkFields),
    ],
  },
  site: {
    title: "Company details",
    intro: "Logo, contact details, footer, and social links.",
    view: "/",
    fields: [
      text("name", "Company name"),
      image("logo", "Logo"),
      text("email", "Email"),
      text("phone", "Phone"),
      text("tagline", "Line in the top bar"),
      text("quoteButton", "Header button text"),
      area("footerText", "Footer text"),
      text("copyright", "Copyright line"),
      list("socials", "Social links", "link", "name", [text("name", "Name", "LinkedIn, X, and Instagram have their own icon."), text("href", "Link")]),
      list("badges", "Footer badges", "badge", "alt", [image("image", "Image"), text("alt", "Description")], "Show only certificates and partnerships that you hold."),
    ],
  },
  seo: {
    title: "Tracking & Sitemap",
    intro: "Codes from Google and other tools, and what search engines may read. Tracking tools load only for visitors who accept analytics cookies.",
    view: "/sitemap.xml",
    fields: [
      text("googleVerification", "Google Search Console code", "Only the code inside content=\"...\"."),
      text("bingVerification", "Bing Webmaster code", "Only the code inside content=\"...\"."),
      text("googleAnalyticsId", "Google Analytics ID", "Starts with G-."),
      text("tagManagerId", "Google Tag Manager ID", "Starts with GTM-. Leave it empty if Google Analytics above is enough, or visits are counted twice."),
      text("metaPixelId", "Meta (Facebook) Pixel ID", "Numbers only."),
      text("clarityId", "Microsoft Clarity ID", "The short project ID, such as abc123xyz."),
      image("ogImage", "Sharing image for pages without their own", "1200 x 630 works best."),
      lines("robotsBlocked", "Addresses that search engines should not open", "One per line, such as /old-folder/. The admin panel and the search page are always blocked. See the result at /robots.txt. To hide one page from Google, use Pages SEO instead."),
    ],
  },
  redirects: {
    title: "Redirects",
    intro: "Send visitors from an old address to a new one. It works for addresses that no longer have a page. When you change the slug of a published post or service, a redirect is added here for you.",
    view: "/",
    fields: [list("items", "Redirects", "redirect", "from", [text("from", "Old address", "For example /blogs/old-name"), text("to", "New address", "For example /blogs/new-name"), { name: "temporary", label: "Temporary (307)", type: "toggle", help: "Off means a permanent redirect (308), which is right for most cases." }])],
  },
  pricing: {
    title: "Pricing page",
    intro: "All texts, images, plans, and buttons of the pricing page. Phone and email are under Company details.",
    view: "/pricing",
    fields: [
      text("label", "Top section: small label above the title"),
      text("title", "Top section: title"),
      area("text", "Top section: text"),
      image("image", "Top section: image", "Without an image, the title is centered."),
      list("buttons", "Top section: buttons", "button", "label", [text("label", "Text"), text("href", "Link")], "The first button is red. #contact opens the form, #plans the plans."),
      list("plans", "Plans", "plan", "name", [text("name", "Name"), text("button", "Button text"), { name: "recommended", label: "Mark as recommended", type: "toggle" }, area("text", "Text"), list("facts", "Details", "detail", "label", [text("label", "Label"), text("value", "Value")])]),
      text("faqTitle", "Questions: title"),
      area("faqText", "Questions: text"),
      list("faqs", "Questions and answers", "question", "question", [text("question", "Question"), area("answer", "Answer")], "Leave this empty to show the questions of the home page."),
      text("formTitle", "Form: title"),
      area("formText", "Form: text"),
      group("closing", "Call to action (CTA)", [text("title", "Title"), area("text", "Text"), list("buttons", "Buttons", "button", "label", [text("label", "Text"), text("href", "Link")], "The first button is red.")], "This section is always shown."),
    ],
  },
  news: {
    title: "News page",
    intro: "Short company updates, newest first.",
    view: "/news-updates",
    fields: [text("title", "Title"), area("text", "Text"), list("items", "News", "news item", "title", [text("title", "Title"), text("date", "Date"), text("category", "Category"), area("text", "Text")])],
  },
  engagement: {
    title: "Engagement Models",
    intro: "Texts, images, and buttons of the overview page and the four engagement pages. The addresses stay the same. Change Google titles under Pages SEO.",
    view: "/engagement-models",
    fields: [
      group("overview", "Overview page", engagementTop),
      ...([["cadTeams", "Dedicated CAD Teams"], ["bimTeams", "Dedicated BIM Teams"], ["projectBased", "Project-Based Engagement"], ["hourlyBased", "Hourly-Based Engagement"]] as const).map(([name, title]) =>
        group(name, `Page: ${title}`, [
          ...engagementTop,
          area("excerpt", "Short text", "On the card of this model on the other pages."),
          text("fitsTitle", "When it fits: title"),
          lines("goodFor", "When it fits: points", "One point per line. Leave it empty to hide this section."),
          text("stepsTitle", "How it works: title"),
          image("stepsImage", "How it works: image"),
          list("steps", "How it works: steps", "step", "title", [text("title", "Title"), area("text", "Text")], listHelp),
        ]),
      ),
      text("othersTitle", "All pages: title above the other models"),
      text("formTitle", "All pages: form title"),
      area("formText", "All pages: form text"),
      group("closing", "All pages: call to action (CTA)", [text("title", "Title"), area("text", "Text"), list("buttons", "Buttons", "button", "label", [text("label", "Text"), text("href", "Link")], "The first button is red.")], "This section is always shown."),
    ],
  },
  about: {
    title: "About page",
    intro: "All texts, images, and buttons of the About Us page. The numbers come from Home page > Numbers. Change the Google title under Pages SEO.",
    view: "/about-us",
    fields: [
      group("hero", "1. Top section", [text("label", "Small label above the title"), text("title", "Title"), area("text", "Text", blankLine), image("image", "Image"), list("buttons", "Buttons", "button", "label", [text("label", "Text"), text("href", "Link")], "The first button is red.")]),
      group("story", "2. Who we are", [text("label", "Small label above the title"), text("title", "Title"), area("text", "Text", blankLine), image("image", "Image"), list("buttons", "Buttons", "button", "label", [text("label", "Text"), text("href", "Link")])], hideHelp),
      { name: "showNumbers", label: "3. Show the numbers of the home page", type: "toggle", help: "Projects, clients, years, and countries. Show only numbers that are true." },
      group("mission", "4. Mission", [text("title", "Title"), area("text", "Text")], hideHelp),
      group("vision", "5. Vision", [text("title", "Title"), area("text", "Text")], hideHelp),
      group("values", "6. Values", [text("label", "Small label above the title"), text("title", "Title"), area("text", "Text"), list("items", "Cards", "card", "title", [text("title", "Title"), area("text", "Text"), image("image", "Image on hover")], listHelp)]),
      group("process", "7. How we work", [text("label", "Small label above the title"), text("title", "Title"), area("text", "Text"), image("image", "Image"), list("steps", "Steps", "step", "title", [icon, text("title", "Title"), area("text", "Text")], listHelp)]),
      group("closing", "8. Call to action (CTA)", [text("title", "Title"), area("text", "Text"), list("buttons", "Buttons", "button", "label", [text("label", "Text"), text("href", "Link")], "The first button is red.")], "This section is always shown."),
    ],
  },
  contact: {
    title: "Contact page",
    intro: "Texts of the contact page, and the thank-you email that visitors receive. Email, phone, and social links are under Company details.",
    view: "/contact-us",
    fields: [
      text("label", "Small label above the title"),
      text("title", "Title"),
      area("text", "Text", blankLine),
      text("formTitle", "Heading above the form"),
      text("formText", "Text above the form"),
      text("replySubject", "Thank-you email: subject"),
      area("replyText", "Thank-you email: text", "The greeting with the name of the visitor is added for you. Leave an empty line between paragraphs."),
    ],
  },
  privacy: {
    title: "Privacy policy",
    intro: "Replace the starter text with the policy your company has approved.",
    view: "/privacy-policy",
    fields: [text("title", "Title"), { name: "html", label: "Text", type: "html" }],
  },
};
