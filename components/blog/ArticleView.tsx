import Link from "next/link";
import BlogCta from "@/components/blog/BlogCta";
import BlogHero from "@/components/blog/BlogHero";
import ContentsNav from "@/components/blog/ContentsNav";
import PostCard from "@/components/blog/PostCard";
import Icon from "@/components/Icon";
import { getPosts } from "@/lib/cms";
import type { Post } from "@/lib/cms/types";
import { formatDate } from "@/lib/format";
import { blogWrap, sectionTitle } from "@/lib/ui";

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
    .slice(0, 4);
  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index >= 0 ? posts[index + 1] : undefined;

  return (
      <main className="bg-cream">
        <BlogHero image={post.cover} alt={post.cover_alt} whole>
          <Link href="/blogs" className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
            <Icon name="arrowLeft" size={17} /> All articles
          </Link>
          <h1 className="mt-5 text-[clamp(2.1rem,3.9vw,3.2rem)] leading-[1.08] font-black tracking-[-0.035em] text-balance">{post.title}</h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-600">
            <span className="font-bold text-brand">{post.category}</span>
            <time dateTime={post.published_at ?? undefined}>{formatDate(post.published_at)}</time>
            <span>{post.minutes} min read</span>
          </p>
        </BlogHero>

        {headings.length > 0 && <ContentsNav items={headings} />}

        <div id="article-text" className={`${blogWrap} py-10 lg:py-14`}>
          <article>
            <p className="text-[clamp(1.25rem,2.2vw,1.6rem)] leading-[1.5] font-semibold tracking-[-0.015em] text-slate-900">{post.excerpt}</p>

            {post.takeaways.length > 0 && (
              <section aria-label="Key takeaways" className="mt-10 border-l-[6px] border-brand bg-blush p-7 sm:p-9">
                <h2 className="text-xl font-black tracking-[-0.02em] text-slate-900">Key takeaways</h2>
                <ul className="mt-5 grid gap-x-10 gap-y-3.5 lg:grid-cols-3">
                  {post.takeaways.map((t) => (
                    <li key={t} className="flex gap-3.5 leading-[1.6] font-medium text-slate-700">
                      <Icon name="check" size={21} className="mt-0.5 shrink-0 text-brand" />
                      {t}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="rich mt-12" dangerouslySetInnerHTML={{ __html: html }} />

            <div className="relative mt-16 overflow-hidden rounded-2xl bg-night p-7 text-white sm:p-9">
              <span aria-hidden className="absolute inset-y-0 right-0 w-2/5 bg-brand [clip-path:polygon(32%_0,100%_0,100%_100%,0_100%)] max-sm:hidden" />
              <div className="relative flex flex-wrap items-center justify-between gap-6">
                <p className="text-[1.4rem] leading-[1.3] font-black">Need help with a project like this?</p>
                <Link href="/#contact" className="rounded-lg bg-white px-5 py-3 font-bold text-brand transition-colors hover:bg-slate-900 hover:text-white">Get a free quote</Link>
              </div>
            </div>

            <nav aria-label="More articles" className="mt-12 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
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
          <div className={blogWrap}>
            <h2 className={`${sectionTitle} text-slate-900`}>Keep reading</h2>
            <ul className="mt-10 grid gap-x-6 gap-y-11 sm:grid-cols-2 lg:grid-cols-4">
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
