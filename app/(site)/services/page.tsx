import Link from "next/link";
import ContactSection from "@/components/home/ContactSection";
import PageSeo from "@/components/PageSeo";
import { getServices } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { itemTitle, lead, pageTitle, sectionTitle } from "@/lib/ui";

export const generateMetadata = () => pageMetadata("/services");

export default async function ServicesPage() {
  const services = await getServices();
  const slugs = new Set(services.map((s) => s.slug));
  const groups = services.filter((s) => !s.parent || !slugs.has(s.parent));
  /** Everything below a service, in menu order. */
  const below = (slug: string): typeof services => services.filter((s) => s.parent === slug).flatMap((s) => [s, ...below(s.slug)]);

  return (
    <PageSeo path="/services">
      <main className="bg-cream text-slate-900">
        <section className="bg-linear-120 from-cream via-blush to-[#f7d9da] py-16 lg:py-24">
          <div className="wrap">
            <h1 className={pageTitle}>All services</h1>
            <p className={`mt-5 max-w-[56ch] text-slate-700 ${lead}`}>Comprehensive CAD and BIM solutions tailored for the global AEC industry.</p>
          </div>
        </section>
        <div className="wrap py-10">
          {groups.map((group) => (
            <section key={group.slug} className="border-b border-line py-12 last:border-0">
              <h2 className={sectionTitle}><Link href={`/services/${group.slug}`} className="hover:text-brand">{group.title}</Link></h2>
              <p className={`mt-3 max-w-[64ch] text-slate-600 ${lead}`}>{group.excerpt}</p>
              <ul className="mt-9 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {below(group.slug).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="group block h-full rounded-2xl border border-line bg-white p-6 transition-colors hover:border-brand/50">
                      <h3 className={`transition-colors group-hover:text-brand ${itemTitle} text-[1.12rem]!`}>{s.title}</h3>
                      <p className="mt-2 leading-[1.6] text-slate-600">{s.excerpt}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <ContactSection tone="light" />
      </main>
    </PageSeo>
  );
}
