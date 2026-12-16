import Link from "next/link";
import PostCard from "@/components/blog/PostCard";
import PostCover from "@/components/blog/PostCover";
import { getPosts } from "@/lib/cms";
import { btnQuiet, itemTitle, sectionPad, sectionTitle } from "@/lib/ui";

type Props = { layout: "feature" | "grid"; dark?: boolean };

/** "feature": one large article with a list beside it. "grid": three equal cards. */
export default async function LatestPosts({ layout, dark = false }: Props) {
  const posts = await getPosts();
  if (!posts.length) return null;
  const [first, ...rest] = posts;
  return (
    <section id="blog" className={`${sectionPad} ${dark ? "bg-night text-white" : "bg-cream text-slate-900"}`}>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={sectionTitle}>From our blog</h2>
          <Link
            href="/blogs"
            className={`${btnQuiet} ${dark ? "border-white/40 hover:bg-white hover:text-slate-900" : "border-slate-900 hover:bg-night hover:text-white"}`}
          >
            View all articles
          </Link>
        </div>

        {layout === "grid" ? (
          <ul className="mt-12 grid auto-rows-fr gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((p, i) => (
              <li key={p.slug} className={i === 2 ? "sm:max-lg:hidden" : ""}>
                <PostCard post={p} dark={dark} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <Link href={`/blogs/${first.slug}`} className="group relative isolate flex min-h-[440px] flex-col max-sm:min-h-[580px] justify-end overflow-hidden rounded-2xl p-8 text-white lg:p-10">
              <PostCover src={first.cover} sizes="(max-width: 1024px) 100vw, 620px" className="absolute! inset-0 -z-10" />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/80 via-55% to-transparent" />
              <p className="flex gap-5 text-sm font-semibold">
                {first.category}
                <span className="font-normal text-slate-300">{first.minutes} min read</span>
              </p>
              <h3 className="mt-3 text-[1.75rem] leading-[1.2] font-extrabold tracking-[-0.02em] decoration-2 underline-offset-4 group-hover:underline">{first.title}</h3>
              <p className="mt-3 max-w-[52ch] leading-[1.6] text-slate-200">{first.excerpt}</p>
            </Link>
            <ul className="grid auto-rows-fr divide-y divide-slate-200 border-y border-slate-200">
              {rest.slice(0, 4).map((p) => (
                <li key={p.slug}>
                  <Link href={`/blogs/${p.slug}`} className="group flex h-full items-center gap-5 py-4">
                    <PostCover src={p.cover} sizes="112px" className="size-20 shrink-0 rounded-lg sm:h-[84px] sm:w-28" />
                    <span>
                      <span className="text-sm font-semibold text-brand">{p.category}</span>
                      <span className={`line-clamp-2 decoration-brand decoration-2 underline-offset-4 group-hover:underline ${itemTitle} text-[1.05rem]!`}>{p.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
