import ContactSection from "@/components/home/ContactSection";
import PageSeo from "@/components/PageSeo";
import { getContent } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { btnPrimary, btnQuiet, lead, pageTitle } from "@/lib/ui";

export const generateMetadata = () => pageMetadata("/pricing");

export default async function PricingPage() {
  const pricing = await getContent("pricing");
  return (
    <PageSeo path="/pricing">
      <main className="bg-cream text-slate-900">
        <section className="bg-linear-120 from-cream via-blush to-[#f7d9da] py-16 lg:py-24">
          <div className="wrap">
            <h1 className={pageTitle}>{pricing.title}</h1>
            <p className={`mt-5 max-w-[56ch] text-slate-700 ${lead}`}>{pricing.text}</p>
          </div>
        </section>
          <ul className="wrap mt-14 grid gap-6 pb-20 lg:grid-cols-3">
            {pricing.plans.map((p) => (
              <li key={p.name} className={`flex flex-col rounded-2xl border bg-white p-8 ${p.recommended ? "border-2 border-brand" : "border-slate-200"}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-2xl font-black tracking-[-0.02em]">{p.name}</h2>
                  {p.recommended && <span className="rounded-md bg-brand px-2.5 py-1 text-sm font-bold text-white">Recommended</span>}
                </div>
                <p className="mt-4 leading-[1.6] text-slate-600 lg:min-h-[6.4em]">{p.text}</p>
                <dl className="mt-6 mb-8 divide-y divide-slate-200 border-y border-slate-200">
                  {p.facts.map(({ label, value }) => (
                    <div key={label} className="grid grid-cols-[90px_1fr] gap-4 py-3">
                      <dt className="text-slate-500">{label}</dt>
                      <dd className="font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="#contact" className={`mt-auto text-center ${p.recommended ? btnPrimary : `${btnQuiet} border-slate-900 hover:bg-night hover:text-white`}`}>Contact us</a>
              </li>
            ))}
          </ul>
        <ContactSection tone="red" />
      </main>
    </PageSeo>
  );
}
