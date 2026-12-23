import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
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
    path: service.parent ? `/${service.parent}/${slug}` : `/${slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return redirectOrNotFound(`/${slug}`);
  // A child page lives under its main service, so its old one-level address moves there.
  if (service.parent) permanentRedirect(`/${service.parent}/${slug}`);
  const [site, { alts }] = await Promise.all([getContent("site"), getPageExtra(`/${slug}`)]);
  const faqs = service.content.faqs?.items ?? [];
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.seo_description || service.excerpt,
      url: absolute(`/${slug}`),
      image: service.image ? absolute(service.image) : undefined,
      provider: { "@type": "Organization", name: site.name, url: absolute("/") },
    },
    breadcrumbLd([{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title, href: `/${slug}` }]),
    ...(faqs.length
      ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }]
      : []),
  ];
  return (
    <PageSeo path={`/${slug}`} schema={data}>
      <ServiceView service={withAlts(service, alts)} />
    </PageSeo>
  );
}
