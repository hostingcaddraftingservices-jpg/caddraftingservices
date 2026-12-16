import Design1 from "@/components/service/Design1";
import Design10 from "@/components/service/Design10";
import Design11 from "@/components/service/Design11";
import Design12 from "@/components/service/Design12";
import Design13 from "@/components/service/Design13";
import Design14 from "@/components/service/Design14";
import Design15 from "@/components/service/Design15";
import Design16 from "@/components/service/Design16";
import Design17 from "@/components/service/Design17";
import Design18 from "@/components/service/Design18";
import Design19 from "@/components/service/Design19";
import Design2 from "@/components/service/Design2";
import Design3 from "@/components/service/Design3";
import Design4 from "@/components/service/Design4";
import Design5 from "@/components/service/Design5";
import Design6 from "@/components/service/Design6";
import Design7 from "@/components/service/Design7";
import Design8 from "@/components/service/Design8";
import Design9 from "@/components/service/Design9";
import { deadServiceLink, getHome, getPosts, getServices, getSite } from "@/lib/cms";
import { emptyService } from "@/lib/cms/empty";
import type { Service, ServiceContent } from "@/lib/cms/types";

const designs = { 1: Design1, 2: Design2, 3: Design3, 4: Design4, 5: Design5, 6: Design6, 7: Design7, 8: Design8, 9: Design9, 10: Design10, 11: Design11, 12: Design12, 13: Design13, 14: Design14, 15: Design15, 16: Design16, 17: Design17, 18: Design18, 19: Design19 };

const topicFor: Record<string, string> = {
  "BIM Services": "BIM",
  "Drafting Services": "CAD drafting",
  "Coordination Services": "MEP",
  "Scan to BIM Services": "Scan to BIM",
  "CAD Services": "CAD drafting",
  "3D Rendering Services": "Rendering",
  "Façade BIM Services": "Façade",
  "Shop Drawings & Details": "Shop drawings",
};

/** Fills in anything missing, so a half-finished service never breaks the page. */
const complete = (saved: Partial<ServiceContent>): ServiceContent => {
  const base = emptyService.content;
  return Object.fromEntries(Object.entries(base).map(([key, value]) => [key, { ...value, ...saved[key as keyof ServiceContent] }])) as ServiceContent;
};

/** Turns links to missing services into normal text, also inside rich text. */
const withoutDeadLinks = (value: unknown, isDead: (href: string) => boolean): unknown => {
  if (typeof value === "string") return value.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (link, href, text) => (isDead(href) ? text : link));
  if (Array.isArray(value)) return value.map((v) => withoutDeadLinks(v, isDead));
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === "href" && isDead(String(v ?? "")) ? "" : withoutDeadLinks(v, isDead)]));
  return value;
};

/** Shows a service with the design chosen in the admin panel. */
export default async function ServiceView({ service }: { service: Service }) {
  const [home, site, posts, services, isDead] = await Promise.all([getHome(), getSite(), getPosts(), getServices(), deadServiceLink()]);
  const content = withoutDeadLinks(complete(service.content), isDead) as ServiceContent;
  const trail = [{ label: "Services", href: "/services" }];
  for (let slug = service.parent, i = 0; slug && i < 4; i++) {
    const parent = services.find((s) => s.slug === slug);
    if (!parent) break;
    trail.splice(1, 0, { label: parent.title, href: `/services/${parent.slug}` });
    slug = parent.parent;
  }
  const topic = /^(mep|mechanical|electrical|plumbing)/.test(service.slug) ? "MEP" : /^scan-/.test(service.slug) ? "Scan to BIM" : /render/.test(service.slug) ? "Rendering" : topicFor[service.category];
  // Same topic first, skipping repeated covers.
  const covers = new Set<string>();
  const related = [...posts.filter((p) => p.topic === topic), ...posts.filter((p) => p.topic !== topic)]
    .filter((p) => !covers.has(p.cover) && covers.add(p.cover))
    .slice(0, 4);
  const Design = designs[service.design as keyof typeof designs] ?? Design1;
  return (
    <main className="bg-cream text-slate-900">
      <Design service={service} c={content} home={home} site={site} trail={trail} posts={related} />
    </main>
  );
}
