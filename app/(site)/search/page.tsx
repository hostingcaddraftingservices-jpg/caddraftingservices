import type { Metadata } from "next";
import Link from "next/link";
import { getPosts, getServices } from "@/lib/cms";
import { btnPrimary, itemTitle, pageTitle } from "@/lib/ui";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

type Props = { searchParams: Promise<{ q?: string | string[] }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : (q ?? "")).trim().slice(0, 100);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (text: string) => words.length > 0 && words.every((w) => text.toLowerCase().includes(w));
  const [services, posts] = await Promise.all([getServices(), getPosts()]);
  const groups = [
    { title: "Services", items: services.filter((s) => matches(`${s.title} ${s.excerpt} ${s.category}`)).map((s) => ({ ...s, href: `/services/${s.slug}` })) },
    { title: "Articles", items: posts.filter((p) => matches(`${p.title} ${p.excerpt} ${p.category}`)).map((p) => ({ ...p, href: `/blogs/${p.slug}` })) },
  ].filter((g) => g.items.length);

  return (
    <main className="wrap min-h-[60vh] py-16 text-slate-900 lg:py-20">
      <h1 className={pageTitle}>Search</h1>
      <form action="/search" className="mt-8 flex max-w-[640px] gap-3">
        <input
          type="search"
          name="q"
          defaultValue={query}
          autoFocus
          aria-label="Search services and articles"
          placeholder="Try “clash detection”"
          className="min-w-0 grow rounded-lg border border-slate-300 bg-white px-5 py-3 text-lg focus:border-brand focus:shadow-[0_0_0_3px_#c904281a] focus:outline-none"
        />
        <button type="submit" className={btnPrimary}>Search</button>
      </form>
      {query && !groups.length && (
        <p className="mt-10 text-lg text-slate-600">
          Nothing found for “{query}”. Try a shorter word, or see <Link href="/services" className="font-bold text-brand underline">all services</Link>.
        </p>
      )}
      {groups.map((g) => (
        <section key={g.title} className="mt-12">
          <h2 className="text-2xl font-black tracking-[-0.02em]">{g.title} ({g.items.length})</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {g.items.slice(0, 20).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group block py-5">
                  <span className={`block group-hover:text-brand ${itemTitle}`}>{item.title}</span>
                  <span className="mt-1 block max-w-[80ch] text-slate-600">{item.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
