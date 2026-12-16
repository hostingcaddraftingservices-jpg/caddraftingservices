import type { Metadata } from "next";
import PageSeo from "@/components/PageSeo";
import ServiceView from "@/components/service/ServiceView";
import { getContent, getPageExtra, getService, getServices, redirectOrNotFound } from "@/lib/cms";
import { absolute, breadcrumbLd, seoMetadata, withAlts } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await getServices()).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [service, site] = await Promise.all([getService(slug), getContent("site")]);
  if (!service) return {};
  return seoMetadata({
    title: service.seo_title || `${service.title} | ${site.name}`,
    description: service.seo_description || service.excerpt,
    path: `/services/${slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return redirectOrNotFound(`/services/${slug}`);
  const [site, { alts }] = await Promise.all([getContent("site"), getPageExtra(`/services/${slug}`)]);
  const faqs = service.content.faqs?.items ?? [];
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.seo_description || service.excerpt,
      url: absolute(`/services/${slug}`),
      image: service.image ? absolute(service.image) : undefined,
      provider: { "@type": "Organization", name: site.name, url: absolute("/") },
    },
    breadcrumbLd([{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title, href: `/services/${slug}` }]),
    ...(faqs.length
      ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }]
      : []),
  ];
  return (
    <PageSeo path={`/services/${slug}`} schema={data}>
      <ServiceView service={withAlts(service, alts)} />
    </PageSeo>
  );
}
