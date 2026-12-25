import PageSeo from "@/components/PageSeo";
import EngagementView from "@/components/site/EngagementView";
import { getContent, getSite } from "@/lib/cms";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/engagement-models");

/** Texts: Admin > Engagement Models. Design: components/site/EngagementView.tsx. */
export default async function EngagementModelsPage() {
  const [content, site] = await Promise.all([getContent("engagement"), getSite()]);
  return (
    <PageSeo path="/engagement-models">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ label: "Home", href: "/" }, { label: "Engagement Models", href: "/engagement-models" }]))} />
      <main><EngagementView content={content} phone={site.phone} email={site.email} /></main>
    </PageSeo>
  );
}
