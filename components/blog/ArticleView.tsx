import Image from "@/components/SiteImage";
import Link from "next/link";
import BlogCta from "@/components/blog/BlogCta";
import ContentsNav from "@/components/blog/ContentsNav";
import PostCard from "@/components/blog/PostCard";
import Icon from "@/components/Icon";
import { getPosts } from "@/lib/cms";
import type { Post } from "@/lib/cms/types";
import { formatDate } from "@/lib/format";
import { sectionTitle } from "@/lib/ui";

/** Gives every main heading an id, for the "In this article" list. */
function withHeadingIds(content: string) {
  const headings: { id: string; title: string }[] = [];
  const html = content.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (_match, attributes: string, inner: string) => {
    const title = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").trim();
    const id = `section-${headings.length + 1}`;
    if (title) headings.push({ id, title });
    return `<h2${attributes}${title ? ` id="${id}"` : ""}>${inner}</h2>`;
  });
  return { html, headings };
}

export default async function ArticleView({ post }: { post: Post }) {
  const posts = await getPosts();
  const { html, headings } = withHeadingIds(post.content);
  const index = posts.findIndex((p) => p.slug === post.slug);
  const others = posts.filter((p) => p.slug !== post.slug);
  // Same topic first, skipping repeated covers.
  const covers = new Set([post.cover]);
  const related = [...others.filter((p) => p.topic === post.topic), ...others.filter((p) => p.topic !== post.topic)]
    .filter((p) => !covers.has(p.cover) && covers.add(p.cover))
    .slice(0, 3);
  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index >= 0 ? posts[index + 1] : undefined;

  return (
      <main className="bg-cream">
        <header className="relative overflow-hidden bg-linear-120 from-cream via-blush to-[#f5cfd1] pt-12 pb-44 text-slate-900 lg:pt-16 lg:pb-64">
          <div className="wrap">
            <Link href="/blogs" className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
              <Icon name="arrowLeft" size={17} /> All articles
            </Link>
            <h1 className="mt-7 max-w-[980px] text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.05] font-black tracking-[-0.035em] text-balance">{post.title}</h1>
            <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-600">
              <span className="rounded-md bg-brand px-3 py-1 text-sm font-bold text-white">{post.category}</span>
              <time dateTime={post.published_at ?? undefined}>{formatDate(post.published_at)}</time>
              <span>{post.minutes} min read</span>
            </p>
          </div>
        </header>

        <div className="wrap -mt-32 lg:-mt-48">
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-slate-200 shadow-[0_40px_80px_-40px_#0f172a99] sm:aspect-2/1">
            {post.cover && <Image src={post.cover} alt={post.cover_alt} fill priority sizes="(max-width: 1200px) 100vw, 1160px" className="object-cover" />}
          </div>
        </div>

        <div className="wrap grid gap-12 pt-14 pb-20 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20 lg:pt-20">
          <aside className="max-lg:hidden">
            <div className="sticky top-28">
              {headings.length > 0 && <ContentsNav items={headings} />}
              <div className="mt-8 rounded-xl bg-brand p-6 text-white">
                <p className="text-lg leading-[1.3] font-black">Need help with a project like this?</p>
                <Link href="/#contact" className="mt-4 inline-block rounded-lg bg-white px-4 py-2 font-bold text-brand transition-colors hover:bg-night hover:text-white">
                  Get a free quote
                </Link>
              </div>
            </div>
          </aside>

          <article className="max-w-[720px]">
            <p className="text-[clamp(1.25rem,2.2vw,1.6rem)] leading-[1.5] font-semibold tracking-[-0.015em] text-slate-900">{post.excerpt}</p>

            {post.takeaways.length > 0 && (
            <div className="mt-10 rounded-2xl bg-blush p-7 sm:p-9">
              <h2 className="text-xl font-black tracking-[-0.02em] text-slate-900">Key takeaways</h2>
              <ul className="mt-5 space-y-3.5">
                {post.takeaways.map((t) => (
                  <li key={t} className="flex gap-3.5 leading-[1.6] font-medium text-slate-700">
                    <Icon name="check" size={21} className="mt-0.5 shrink-0 text-brand" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            )}

            <div className="rich mt-12" dangerouslySetInnerHTML={{ __html: html }} />

            <nav aria-label="More articles" className="mt-16 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
              {[{ label: "Newer article", item: newer }, { label: "Older article", item: older }].map(({ label, item }) =>
                item ? (
                  <Link key={label} href={`/blogs/${item.slug}`} className="group">
                    <span className="text-sm text-slate-500">{label}</span>
                    <span className="mt-1 block leading-[1.4] font-extrabold text-slate-900 transition-colors group-hover:text-brand">{item.title}</span>
                  </Link>
                ) : (
                  <span key={label} className="max-sm:hidden" />
                ),
              )}
            </nav>
          </article>
        </div>

        <section className="bg-blush py-20">
          <div className="wrap">
            <h2 className={`${sectionTitle} text-slate-900`}>Keep reading</h2>
            <ul className="mt-10 grid auto-rows-fr gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
        <BlogCta />
      </main>
  );
}
