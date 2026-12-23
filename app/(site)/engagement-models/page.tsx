import type { Metadata } from "next";
import Link from "next/link";
import PageSeo from "@/components/PageSeo";
import { getContent } from "@/lib/cms";
import { engagementIntro, engagementModels } from "@/lib/engagement-models";
import { breadcrumbLd, seoMetadata } from "@/lib/seo";
import { btnPrimary } from "@/lib/ui";

const path = "/engagement-models";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getContent("site");
  return seoMetadata({ title: `Engagement Models | ${site.name}`, description: engagementIntro, path, image: "" });
}

export default function EngagementModelsPage() {
  return (
    <PageSeo path={path} schema={[breadcrumbLd([{ label: "Home", href: "/" }, { label: "Engagement Models", href: path }])]}>
      <section className="mx-auto max-w-[1440px] px-5 pt-20 pb-20 lg:px-10 lg:pt-28">
        <h1 className="text-4xl leading-tight font-extrabold text-ink lg:text-5xl">Engagement Models</h1>
        <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-muted">{engagementIntro}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {engagementModels.map((m) => (
            <Link key={m.slug} href={`${path}/${m.slug}`} className="group block rounded-[20px] border border-line bg-white p-7 transition-colors hover:border-brand">
              <h2 className="text-2xl font-bold text-ink group-hover:text-brand">{m.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{m.excerpt}</p>
              <span className="mt-5 block font-semibold text-brand">View details</span>
            </Link>
          ))}
        </div>
        <Link href="/#contact" className={`${btnPrimary} mt-12 inline-block`}>Get a Quote</Link>
      </section>
    </PageSeo>
  );
}
