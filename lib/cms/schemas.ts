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

export const serviceFields: Field[] = [
  group("hero", "Top section", [
    text("eyebrow", "Small label above the title (designs 1 and 3)"),
    text("title", "Title"),
    area("text", "Text", "Leave an empty line between paragraphs."),
    image("image", "Main image"),
    image("before", "Before image (optional)", "Add one to show a before/after slider. The main image becomes the 'after' side."),
    text("beforeLabel", "Before label"),
    text("afterLabel", "After label"),
    lines("points", "Check points (design 2)"),
    text("inputsLabel", "Heading for accepted files"),
    lines("inputs", "Accepted files"),
  ]),
  group("intro", "Introduction", [text("title", "Title"), area("text", "Text", "Leave an empty line between paragraphs."), image("image", "Image")], hideHelp),
  group("offerings", "Services or deliverables", [
    text("title", "Title"),
    area("text", "Text"),
    list("items", "Items", "item", "title", [icon, text("title", "Title"), area("text", "Text"), text("href", "Link (optional)", "For example /services/bim-services"), image("image", "Image (design 2)")]),
  ], listHelp),
  group("banner", "Call to action", [text("title", "Title"), area("text", "Text")], hideHelp),
  group("detail", "Detailed text", [text("title", "Title"), { name: "html", label: "Text", type: "html" }], hideHelp),
  group("audience", "Who we work with (designs 2, 3, 4)", [text("title", "Title"), area("text", "Text"), list("items", "Items", "item", "title", [icon, text("title", "Title"), area("text", "Text")])], listHelp),
  group("process", "Process", [text("title", "Title"), area("text", "Text"), image("image", "Image (designs 1 and 3)"), list("steps", "Steps", "step", "title", [text("title", "Title"), area("text", "Text")])], listHelp),
  group("benefits", "Why choose us", [text("title", "Title"), area("text", "Text"), image("image", "Image"), list("items", "Items", "item", "title", [text("title", "Title"), area("text", "Text")])], listHelp),
  group("sectors", "Industries (designs 1, 3, 4)", [text("title", "Title"), area("text", "Text")], `${hideHelp} The industries themselves are edited under Home page.`),
  group("projects", "Projects", [
    text("title", "Title"),
    area("text", "Text"),
    list("items", "Projects", "project", "title", [image("image", "Image"), text("title", "Title"), area("text", "Text"), text("location", "Location"), text("area", "Area"), text("sector", "Sector"), text("scope", "Scope")]),
  ], "Hidden until you add a project."),
  group("faqs", "Questions and answers", [text("title", "Title"), list("items", "Questions", "question", "question", [text("question", "Question"), area("answer", "Answer")])], listHelp),
  group("closing", "Contact section", [text("title", "Title"), area("text", "Text")]),
];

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
    intro: "Columns and links of the Services menu, the red box beside them, and the other links in the header.",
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
    title: "Page SEO",
    intro: "Titles and descriptions for search engines. Posts and services have their own SEO box in the editor.",
    view: "/sitemap.xml",
    fields: [
      text("title", "Home page title", "Aim for 50 to 60 characters."),
      area("description", "Home page description", "Aim for 120 to 160 characters."),
      image("ogImage", "Sharing image", "Shown when a page is shared. 1200 x 630 works best."),
      text("googleVerification", "Google Search Console code", "Only the code inside content=\"...\"."),
      text("googleAnalyticsId", "Google Analytics ID", "Starts with G-. It loads only for visitors who accept analytics cookies."),
      list("pages", "Other pages", "page", "path", [text("path", "Page address"), text("title", "Title"), area("description", "Description")]),
    ],
  },
  redirects: {
    title: "Redirects",
    intro: "Send visitors from an old address to a new one. When you change the slug of a published post or service, a redirect is added here for you.",
    view: "/",
    fields: [list("items", "Redirects", "redirect", "from", [text("from", "Old address", "For example /blogs/old-name"), text("to", "New address", "For example /blogs/new-name")])],
  },
  pricing: {
    title: "Pricing page",
    intro: "The plans shown on the pricing page.",
    view: "/pricing",
    fields: [
      text("title", "Title"),
      area("text", "Text"),
      list("plans", "Plans", "plan", "name", [text("name", "Name"), { name: "recommended", label: "Mark as recommended", type: "toggle" }, area("text", "Text"), list("facts", "Details", "detail", "label", [text("label", "Label"), text("value", "Value")])]),
    ],
  },
  news: {
    title: "News page",
    intro: "Short company updates, newest first.",
    view: "/news-updates",
    fields: [text("title", "Title"), area("text", "Text"), list("items", "News", "news item", "title", [text("title", "Title"), text("date", "Date"), text("category", "Category"), area("text", "Text")])],
  },
  privacy: {
    title: "Privacy policy",
    intro: "Replace the starter text with the policy your company has approved.",
    view: "/privacy-policy",
    fields: [text("title", "Title"), { name: "html", label: "Text", type: "html" }],
  },
};
