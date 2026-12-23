import type { Metadata } from "next";
import Link from "next/link";
import PageSeo from "@/components/PageSeo";
import { getContent, redirectOrNotFound } from "@/lib/cms";
import { engagementModels } from "@/lib/engagement-models";
import { breadcrumbLd, seoMetadata } from "@/lib/seo";
import { btnPrimary } from "@/lib/ui";

type Props = { params: Promise<{ model: string }> };

const find = (slug: string) => engagementModels.find((m) => m.slug === slug);

export const generateStaticParams = () => engagementModels.map((m) => ({ model: m.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { model } = await params;
  const [m, site] = [find(model), await getContent("site")];
  if (!m) return {};
  return seoMetadata({ title: `${m.title} | ${site.name}`, description: m.excerpt, path: `/engagement-models/${model}`, image: "" });
}

export default async function EngagementModelPage({ params }: Props) {
  const { model } = await params;
  const path = `/engagement-models/${model}`;
  const m = find(model);
  if (!m) return redirectOrNotFound(path);
  const schema = [breadcrumbLd([{ label: "Home", href: "/" }, { label: "Engagement Models", href: "/engagement-models" }, { label: m.title, href: path }])];
  return (
    <PageSeo path={path} schema={schema}>
      <section className="mx-auto max-w-[1440px] px-5 pt-20 pb-20 lg:px-10 lg:pt-28">
        <Link href="/engagement-models" className="font-semibold text-brand hover:underline">Engagement Models</Link>
        <h1 className="mt-3 text-4xl leading-tight font-extrabold text-ink lg:text-5xl">{m.title}</h1>
        <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-muted">{m.intro}</p>
        <Link href="/#contact" className={`${btnPrimary} mt-8 inline-block`}>Get a Quote</Link>

        <h2 className="mt-16 text-3xl font-bold text-ink">When it fits</h2>
        <ul className="mt-5 max-w-[720px] list-disc space-y-2 pl-5 text-lg text-muted marker:text-brand">
          {m.goodFor.map((g) => <li key={g}>{g}</li>)}
        </ul>

        <h2 className="mt-16 text-3xl font-bold text-ink">How it works</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {m.steps.map((s, i) => (
            <li key={s.title} className="rounded-[20px] border border-line bg-white p-6">
              <span className="text-xl font-extrabold text-brand">{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </PageSeo>
  );
}
