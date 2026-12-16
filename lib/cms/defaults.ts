import "server-only";
import { sampleArticles } from "@/lib/articles";
import * as content from "@/lib/cms/default-content";
import library from "@/lib/cms/service-library";
import type { Post, Service, SiteContent } from "@/lib/cms/types";
import { servicesMenu, type MenuItem } from "@/lib/menu";
import postData from "@/lib/posts.json";
import { serviceText } from "@/lib/service-text";

/* Starter content: shown before the database is connected, and copied into it by "Import starter content". */

const { home, menu, news, pricing, privacy, seo, site } = content;
export const defaultContent: SiteContent = { home, menu, news, pricing, privacy, seo, site, redirects: { items: [] } };

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const coverPool: Record<string, number[]> = {
  BIM: [2, 6, 10, 4, 8, 9, 7, 3],
  MEP: [10, 2, 8, 4],
  "Scan to BIM": [1, 7, 6, 8],
  "CAD drafting": [4, 7, 3, 8],
  "Façade": [5, 6, 3, 9],
  Rendering: [3, 7, 8, 6],
  "Shop drawings": [8, 4, 5, 10],
};
const recent: number[] = [];
const nextCover = (topic: string) => {
  const pick = [...coverPool[topic], 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].find((n) => !recent.includes(n)) ?? 1;
  recent.push(pick);
  if (recent.length > 5) recent.shift();
  return `/images/blog/dummy-${String(pick).padStart(2, "0")}.webp`;
};

export const defaultPosts: Post[] = postData.map((p, i) => {
  const article = sampleArticles[p.topic];
  const html = article.sections
    .map(
      (s, n) =>
        (n === 2 ? `<blockquote><p>${escape(article.quote)}</p></blockquote>` : "") +
        `<h2>${escape(s.title)}</h2>` +
        s.paragraphs.map((t) => `<p>${escape(t)}</p>`).join("") +
        (s.list ? `<ul>${s.list.map((t) => `<li><p>${escape(t)}</p></li>`).join("")}</ul>` : ""),
    )
    .join("");
  const date = new Date(`${p.date} 09:00 UTC`).toISOString();
  return {
    id: p.slug,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    content: html,
    takeaways: article.takeaways,
    category: p.category,
    topic: p.topic,
    cover: nextCover(p.topic),
    cover_alt: "",
    status: "published",
    featured: i === 0,
    published_at: date,
    minutes: p.minutes,
    seo_title: "",
    seo_description: "",
    focus_keyword: "",
    updated_at: date,
  };
});

const steps = home.processSteps.map(({ title, text }) => ({ title, text }));
const isMep = (slug: string) => slug.startsWith("mep");

/** Starting design per category; every service can be switched in the admin panel. */
const designFor = (category: string, slug: string) =>
  isMep(slug)
    ? 2
    : ({ "bim-services": 1, "scan-to-bim-services": 3, "cad-services": 4, "3d-rendering-services": 1, "facade-bim-services": 2, "shop-drawings-details": 3 }[category] ?? 1);

function buildService(item: MenuItem, category: MenuItem, parent: string, sort: number): Service {
  const lib = library[category.slug];
  const excerpt = serviceText[item.slug] ?? home.services.find((s) => s.href === item.href)?.description ?? "";
  const toItem = ([icon, title, text]: [string, string, string]) => ({ icon, title, text });
  const isScan = item.slug === "scan-to-bim-services";
  const name = item.label;
  const isGroup = item.children.length >= 2;
  return {
    id: item.slug,
    slug: item.slug,
    title: name,
    excerpt,
    category: category.label,
    parent,
    image: lib.image,
    design: designFor(category.slug, item.slug),
    sort,
    status: "published",
    seo_title: "",
    seo_description: "",
    focus_keyword: "",
    updated_at: "2026-12-15T00:00:00.000Z",
    content: {
      hero: {
        eyebrow: parent ? category.label : "Our services",
        title: isScan ? "Get top-tier Scan-to-BIM services" : name,
        text: isScan
          ? "We deliver precise as-built Revit models up to 10k sq. ft. in just one day. Whether it's arched ceilings or intricate MEP, we transform point clouds into construction-ready Revit models for restoration, retrofit, renovation, coordination, and prefabrication."
          : excerpt,
        points: lib.points,
        inputsLabel: "We work from what you have",
        inputs: lib.inputs,
        image: isScan ? "/images/services/bim.webp" : lib.image,
        before: isScan ? "/images/services/point-cloud.webp" : "",
        beforeLabel: isScan ? "Point cloud" : "Before",
        afterLabel: isScan ? "Revit model" : "After",
      },
      intro: {
        title: `What ${/services$/i.test(name) ? "our " + name + " cover" : name + " covers"}`,
        text: `${excerpt}\n\nWe agree on the scope, the level of detail, and the delivery format before we start, so you know what you will receive and when. You can send a full project or a single task.`,
        image: lib.image,
      },
      offerings: {
        title: isGroup ? "Choose the service you need" : "What you receive",
        text: isGroup ? "Each service can be ordered alone or as part of a larger package." : "Deliverables are agreed in advance and checked before they reach you.",
        items: isGroup
          ? item.children.map((c, i) => ({ icon: lib.deliverables[i % 6][0], title: c.label, text: serviceText[c.slug] ?? "", href: c.href, image: lib.image }))
          : lib.deliverables.map((d) => ({ ...toItem(d), href: "", image: lib.image })),
      },
      banner: {
        title: "Have a project ready?",
        text: "Share your drawings, models, or sketches. We confirm the scope and send a detailed quote within 24 hours.",
      },
      detail: { title: "How we approach the work", html: lib.detail },
      audience: { title: "Who we work with", text: "Teams use us for a single task, a busy period, or a whole project.", items: lib.audience.map(toItem) },
      process: { title: "Our process, step by step", text: "A clear workflow, so you always know what happens next.", image: "/images/blog/dummy-08.webp", steps },
      benefits: {
        title: "Why teams choose us",
        text: "Good input, regular checks, and clear communication make the difference.",
        image: "/images/services/3d-rendering.webp",
        items: lib.benefits.map(([title, text]) => ({ title, text })),
      },
      sectors: { title: "Industries we serve", text: "We support projects across diverse construction sectors." },
      projects: { title: "Recent projects", text: "", items: [] },
      faqs: { title: "Frequently asked questions", items: lib.faqs.map(([question, answer]) => ({ question, answer })) },
      closing: { title: "Ready to start your project?", text: "Tell us what you need. Our team will reply with a clear scope, timeline, and quote." },
    },
  };
}

export const defaultServices: Service[] = [];
const visit = (items: MenuItem[], category: MenuItem | null, parent: string) => {
  for (const item of items) {
    const top = category ?? item;
    defaultServices.push(buildService(item, top, parent, defaultServices.length));
    visit(item.children, top, item.slug);
  }
};
visit(servicesMenu, null, "");
