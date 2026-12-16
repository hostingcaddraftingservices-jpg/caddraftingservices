import HomeBlueprint from "@/components/homes/HomeBlueprint";
import HomeBright from "@/components/homes/HomeBright";
import HomeDark from "@/components/homes/HomeDark";
import HomeOriginal from "@/components/homes/HomeOriginal";
import { getHome, getSite } from "@/lib/cms";
import { absolute, jsonLd, pageMetadata, SITE_URL } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/");

const designs = [HomeOriginal, HomeBright, HomeBlueprint, HomeDark];

/** Shows the home design chosen under Admin > Home page. */
export default async function HomePage() {
  const [home, site] = await Promise.all([getHome(), getSite()]);
  const Design = designs[home.design - 1] ?? HomeOriginal;
  const organization = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: SITE_URL,
    logo: absolute(site.logo),
    image: absolute(site.logo),
    email: site.email,
    telephone: site.phone,
    description: site.footerText,
    sameAs: site.socials.map((s) => s.href),
    areaServed: home.countries.map((c) => ({ "@type": "Country", name: c.name })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organization)} />
      <Design />
    </>
  );
}
