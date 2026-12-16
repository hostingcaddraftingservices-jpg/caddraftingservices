import type { ExactContent, Post, Service } from "@/lib/cms/types";

/* Blank items for "New post" and "New service". */

export const emptyPost: Post = {
  id: "", slug: "", title: "", excerpt: "", content: "", takeaways: [], category: "", topic: "BIM", cover: "", cover_alt: "",
  status: "draft", featured: false, published_at: null, minutes: 1, seo_title: "", seo_description: "", focus_keyword: "", updated_at: "",
};

const emptyExact: ExactContent = {
  clients: { label: "", title: "", text: "", button: "", items: [] },
  second: { title: "", html: "", image: "" },
  helper: { title: "", text: "" },
  levels: { label: "", title: "", text: "", image: "", items: [] },
  detailing: { label: "", title: "", html: "", image: "", points: [] },
  pair: { items: [] },
  advantages: { title: "", points: [] },
  improvements: { title: "", text: "", items: [] },
  industries: { label: "", title: "", text: "", items: [] },
  reviews: { title: "" },
  coverage: { title: "", html: "", note: "", endHtml: "" },
  articles: { title: "", text: "" },
  start: { title: "", text: "", image: "" },
  compare: { label: "", title: "", text: "", before: "", beforeLabel: "Before", beforeText: "", image: "", afterLabel: "After", afterText: "", items: [] },
};

export const emptyService: Service = {
  id: "", slug: "", title: "", excerpt: "", category: "", parent: "", image: "", design: 1, sort: 100, status: "draft",
  seo_title: "", seo_description: "", focus_keyword: "", updated_at: "",
  content: {
    ...emptyExact,
    hero: { eyebrow: "", title: "", text: "", points: [], inputsLabel: "We work from what you have", inputs: [], image: "", before: "", beforeLabel: "Before", afterLabel: "After" },
    intro: { title: "", text: "", image: "" },
    offerings: { title: "What you receive", text: "", items: [] },
    banner: { title: "Have a project ready?", text: "Share your drawings, models, or sketches. We confirm the scope and send a detailed quote within 24 hours." },
    detail: { title: "", html: "" },
    audience: { title: "Who we work with", text: "", items: [] },
    process: { title: "Our process, step by step", text: "", image: "", steps: [] },
    benefits: { title: "Why teams choose us", text: "", image: "", items: [] },
    sectors: { title: "Industries we serve", text: "" },
    projects: { title: "Recent projects", text: "", items: [] },
    faqs: { title: "Frequently asked questions", items: [] },
    closing: { title: "Ready to start your project?", text: "Tell us what you need. Our team will reply with a clear scope, timeline, and quote." },
  },
};
