import { notFound } from "next/navigation";
import PageSeo from "@/components/PageSeo";
import EngagementView from "@/components/site/EngagementView";
import { getContent, getSite } from "@/lib/cms";
import { engagementPages, engagementUrl } from "@/lib/engagement-pages";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => engagementPages.find((p) => p.slug === slug) ?? notFound();

export const generateStaticParams = () => engagementPages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  return pageMetadata(engagementUrl(find((await params).slug).slug));
}

/** Texts: Admin > Engagement Models. Design: components/site/EngagementView.tsx. */
export default async function EngagementModelPage({ params }: Props) {
  const { key, slug } = find((await params).slug);
  const [content, site] = await Promise.all([getContent("engagement"), getSite()]);
  return (
    <PageSeo path={engagementUrl(slug)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ label: "Home", href: "/" }, { label: "Engagement Models", href: "/engagement-models" }, { label: content[key].title, href: engagementUrl(slug) }]))} />
      <main><EngagementView content={content} current={key} phone={site.phone} email={site.email} /></main>
    </PageSeo>
  );
}
