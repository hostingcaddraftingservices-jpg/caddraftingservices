import type { Metadata } from "next";
import PageSeo from "@/components/PageSeo";
import ServiceView from "@/components/service/ServiceView";
import { getContent, getPageExtra, getService, getServices, redirectOrNotFound } from "@/lib/cms";
import { absolute, breadcrumbLd, seoMetadata, withAlts } from "@/lib/seo";

type Props = { params: Promise<{ slug: string; child: string }> };

export const generateStaticParams = async () => (await getServices()).filter((s) => s.parent).map((s) => ({ slug: s.parent, child: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, child } = await params;
  const [service, site] = await Promise.all([getService(child), getContent("site")]);
  if (service?.parent !== slug) return {};
  return seoMetadata({
    title: service.seo_title || `${service.title} | ${site.name}`,
    description: service.seo_description || service.excerpt,
    path: `/${slug}/${child}`,
    image: service.image,
  });
}

/** A service page under its main service, such as /mep-bim-services/mechanical-bim-services. */
export default async function ChildServicePage({ params }: Props) {
  const { slug, child } = await params;
  const path = `/${slug}/${child}`;
  const service = await getService(child);
  if (!service || service.parent !== slug) return redirectOrNotFound(path);
  const [site, { alts }, parent] = await Promise.all([getContent("site"), getPageExtra(path), getService(slug)]);
  const faqs = service.content.faqs?.items ?? [];
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.seo_description || service.excerpt,
      url: absolute(path),
      image: service.image ? absolute(service.image) : undefined,
      provider: { "@type": "Organization", name: site.name, url: absolute("/") },
    },
    breadcrumbLd([
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      ...(parent ? [{ label: parent.title, href: `/${slug}` }] : []),
      { label: service.title, href: path },
    ]),
    ...(faqs.length
      ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }]
      : []),
  ];
  return (
    <PageSeo path={path} schema={data}>
      <ServiceView service={withAlts(service, alts)} />
    </PageSeo>
  );
}
