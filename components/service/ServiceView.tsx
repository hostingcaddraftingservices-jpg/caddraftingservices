import Design1 from "@/components/service/Design1";
import Design2 from "@/components/service/Design2";
import Design3 from "@/components/service/Design3";
import Design4 from "@/components/service/Design4";
import { getHome, getPosts, getServices, getSite } from "@/lib/cms";
import { emptyService } from "@/lib/cms/empty";
import type { Service, ServiceContent } from "@/lib/cms/types";

const designs = { 1: Design1, 2: Design2, 3: Design3, 4: Design4 };

const topicFor: Record<string, string> = {
  "BIM Services": "BIM",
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

/** Shows a service with the design chosen in the admin panel. */
export default async function ServiceView({ service }: { service: Service }) {
  const [home, site, posts, services] = await Promise.all([getHome(), getSite(), getPosts(), getServices()]);
  const trail = [{ label: "Services", href: "/services" }];
  for (let slug = service.parent, i = 0; slug && i < 4; i++) {
    const parent = services.find((s) => s.slug === slug);
    if (!parent) break;
    trail.splice(1, 0, { label: parent.title, href: `/services/${parent.slug}` });
    slug = parent.parent;
  }
  const topic = service.slug.startsWith("mep") ? "MEP" : topicFor[service.category];
  // Same topic first, skipping repeated covers.
  const covers = new Set<string>();
  const related = [...posts.filter((p) => p.topic === topic), ...posts.filter((p) => p.topic !== topic)]
    .filter((p) => !covers.has(p.cover) && covers.add(p.cover))
    .slice(0, 4);
  const Design = designs[service.design as keyof typeof designs] ?? Design1;
  return (
    <main className="bg-cream text-slate-900">
      <Design service={service} c={complete(service.content)} home={home} site={site} trail={trail} posts={related} />
    </main>
  );
}
