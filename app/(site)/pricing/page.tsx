import PageSeo from "@/components/PageSeo";
import PricingView from "@/components/site/PricingView";
import { getContent, getHome, getSite } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/pricing");

/** Everything is edited in Admin > Pricing page. Phone and email: Admin > Company details. */
export default async function PricingPage() {
  const [pricing, { faqs }, site] = await Promise.all([getContent("pricing"), getHome(), getSite()]);
  return (
    <PageSeo path="/pricing">
      <main>
        <PricingView pricing={pricing} faqs={faqs} phone={site.phone} email={site.email} />
      </main>
    </PageSeo>
  );
}
