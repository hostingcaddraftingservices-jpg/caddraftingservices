import BlogCta from "@/components/blog/BlogCta";
import PageSeo from "@/components/PageSeo";
import { getContent } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { lead, pageTitle } from "@/lib/ui";

export const generateMetadata = () => pageMetadata("/news-updates");

export default async function NewsPage() {
  const news = await getContent("news");
  return (
    <PageSeo path="/news-updates">
      <main className="bg-cream text-slate-900">
        <section className="bg-linear-120 from-cream via-blush to-[#f7d9da] py-16 lg:py-24">
          <div className="wrap">
            <h1 className={pageTitle}>{news.title}</h1>
            <p className={`mt-5 max-w-[56ch] text-slate-700 ${lead}`}>{news.text}</p>
          </div>
        </section>
          <ul className="wrap divide-y divide-slate-200 py-12">
            {news.items.map((n) => (
              <li key={n.title} className="grid gap-x-12 gap-y-3 py-9 md:grid-cols-[180px_1fr]">
                <p className="text-slate-500">
                  <span className="block font-semibold text-brand">{n.category}</span>
                  <time>{n.date}</time>
                </p>
                <div>
                  <h2 className="text-2xl leading-[1.25] font-black tracking-[-0.02em] text-balance">{n.title}</h2>
                  <p className={`mt-3 max-w-[64ch] text-slate-600 ${lead}`}>{n.text}</p>
                </div>
              </li>
            ))}
          </ul>
        <BlogCta />
      </main>
    </PageSeo>
  );
}
