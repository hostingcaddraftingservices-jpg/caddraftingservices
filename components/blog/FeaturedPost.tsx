import Link from "next/link";
import PostCover from "@/components/blog/PostCover";
import { formatDate } from "@/lib/format";
import type { PostSummary } from "@/lib/cms/types";

/** Large image with the title on a white panel that overlaps its lower edge. */
export default function FeaturedPost({ post }: { post: PostSummary }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="group relative block">
      <PostCover src={post.cover} sizes="(max-width: 1200px) 100vw, 1160px" priority className="aspect-4/3 rounded-2xl shadow-[0_40px_80px_-40px_#0f172a99] sm:aspect-2/1" />
      <div className="relative -mt-14 mr-5 rounded-r-2xl border-l-[6px] border-brand bg-white pt-7 pr-6 pb-2 pl-6 sm:-mt-40 sm:mr-0 sm:w-[78%] sm:pt-10 sm:pr-12 sm:pl-10 lg:w-[66%]">
        <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
          <span className="font-bold text-brand">{post.category}</span>
          <time>{formatDate(post.published_at)}</time>
          <span>{post.minutes} min read</span>
        </p>
        <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.08] font-black tracking-[-0.035em] text-balance text-slate-900 transition-colors duration-300 group-hover:text-brand">
          {post.title}
        </h2>
        <p className="mt-4 max-w-[58ch] text-[1.1rem] leading-[1.65] text-slate-600">{post.excerpt}</p>
        <span className="mt-6 inline-block border-b-2 border-brand pb-1 font-bold text-slate-900 transition-colors group-hover:text-brand">
          Read the featured article
        </span>
      </div>
    </Link>
  );
}
