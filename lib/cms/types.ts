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
export type ServiceContent = {
  hero: { eyebrow: string; title: string; text: string; points: string[]; inputsLabel: string; inputs: string[]; image: string; before: string; beforeLabel: string; afterLabel: string };
  intro: { title: string; text: string; image: string };
  offerings: { title: string; text: string; items: (IconItem & { href: string; image: string })[] };
  banner: { title: string; text: string };
  detail: { title: string; html: string };
  audience: { title: string; text: string; items: IconItem[] };
  process: { title: string; text: string; image: string; steps: { title: string; text: string }[] };
  benefits: { title: string; text: string; image: string; items: { title: string; text: string }[] };
  sectors: { title: string; text: string };
  projects: { title: string; text: string; items: { image: string; title: string; text: string; location: string; area: string; sector: string; scope: string }[] };
  faqs: { title: string; items: { question: string; answer: string }[] };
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
