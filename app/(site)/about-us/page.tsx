import type { Metadata } from "next";
import AboutView from "@/components/site/AboutView";
import { getContent, getSite } from "@/lib/cms";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/seo";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/about-us");

/** Everything on this page is edited in Admin > About page. */
export default async function AboutPage() {
  const [about, home, site] = await Promise.all([getContent("about"), getContent("home"), getSite()]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ label: "Home", href: "/" }, { label: "About Us", href: "/about-us" }]))} />
      <AboutView about={about} stats={about.showNumbers ? home.stats : []} phone={site.phone} />
    </>
  );
}
