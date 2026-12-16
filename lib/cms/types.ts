import type { home, menu, news, pricing, privacy, seo, site } from "@/lib/cms/default-content";

export type Status = "draft" | "published";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  takeaways: string[];
  category: string;
  topic: string;
  cover: string;
  cover_alt: string;
  status: Status;
  featured: boolean;
  published_at: string | null;
  minutes: number;
  seo_title: string;
  seo_description: string;
  focus_keyword: string;
  updated_at: string;
};
/** Lists never load the article body. */
export type PostSummary = Omit<Post, "content" | "takeaways">;

export type IconItem = { icon: string; title: string; text: string };
/** Sections used only by service designs 5 to 9. */
export type ExactContent = {
  clients: { label: string; title: string; text: string; button: string; items: { name: string; image: string }[] };
  second: { title: string; html: string; image: string };
  helper: { title: string; text: string };
  levels: { label: string; title: string; text: string; image: string; items: { name: string; title: string; text: string }[] };
  detailing: { label: string; title: string; html: string; image: string; points: string[] };
  pair: { title?: string; items: { title: string; html: string }[] };
  advantages: { title: string; points: string[] };
  improvements: { label?: string; title: string; text: string; items: IconItem[] };
  industries: { label: string; title: string; text: string; items: { icon: string; title: string }[] };
  reviews: { title: string };
  coverage: { title: string; html: string; note: string; endHtml: string };
  articles: { title: string; text: string };
  start: { title: string; text: string; image: string };
  compare: { label: string; title: string; text: string; before: string; beforeLabel: string; beforeText: string; image: string; afterLabel: string; afterText: string; items: IconItem[] };
};

export type ServiceContent = ExactContent & {
  hero: { eyebrow: string; title: string; text: string; points: string[]; inputsLabel: string; inputs: string[]; image: string; before: string; beforeLabel: string; afterLabel: string };
  intro: { title: string; text: string; image: string };
  offerings: { label?: string; title: string; text: string; items: (IconItem & { href: string; image: string })[] };
  banner: { label?: string; title: string; text: string };
  detail: { label?: string; title: string; html: string };
  audience: { label?: string; title: string; text: string; items: IconItem[] };
  process: { label?: string; title: string; text: string; image: string; note?: string; steps: { title: string; text: string; icon?: string }[] };
  benefits: { title: string; text: string; image: string; items: { title: string; text: string; icon?: string }[] };
  sectors: { title: string; text: string };
  projects: { label?: string; title: string; text: string; items: { image: string; title: string; text: string; location: string; area: string; sector: string; scope: string }[] };
  faqs: { label?: string; title: string; items: { question: string; answer: string }[] };
  closing: { title: string; text: string };
};

export type Service = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  parent: string;
  image: string;
  design: number;
  sort: number;
  status: Status;
  content: ServiceContent;
  seo_title: string;
  seo_description: string;
  focus_keyword: string;
  updated_at: string;
};
export type ServiceSummary = Omit<Service, "content">;

export type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  page: string;
  status: "new" | "read" | "done";
  created_at: string;
};

export type SiteContent = {
  site: typeof site;
  menu: typeof menu;
  home: typeof home;
  seo: typeof seo;
  redirects: { items: { from: string; to: string }[] };
  pricing: typeof pricing;
  news: typeof news;
  privacy: typeof privacy;
};
export type ContentKey = keyof SiteContent;
