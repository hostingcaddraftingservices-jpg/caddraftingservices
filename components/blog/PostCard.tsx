import Link from "next/link";
import PostCover from "@/components/blog/PostCover";
import { formatDate } from "@/lib/format";
import type { PostSummary } from "@/lib/cms/types";
import { itemTitle } from "@/lib/ui";

/** Title and summary always reserve the same number of lines, so every card has the same height. */
export default function PostCard({ post, dark = false }: { post: PostSummary; dark?: boolean }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="group flex h-full flex-col">
      <div className="relative">
        <PostCover src={post.cover} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px" className="aspect-[1.91] rounded-xl" />
        {/* The slanted label repeats the shape of the picture at the top of the page. */}
        <span className="absolute bottom-0 left-0 max-w-[85%] truncate rounded-bl-xl bg-brand py-1 pr-6 pl-3.5 text-[.8rem] font-bold text-white [clip-path:polygon(0_0,calc(100%-16px)_0,100%_100%,0_100%)]">{post.category}</span>
      </div>
      <h3 className={`mt-4 line-clamp-3 min-h-[3.9em] lg:text-[1.1rem]! transition-colors duration-200 ${itemTitle} ${dark ? "text-white group-hover:text-[#ff7a85]" : "text-slate-900 group-hover:text-brand"}`}>{post.title}</h3>
      <p className={`mt-2 line-clamp-2 min-h-[3.1em] text-[.95rem] leading-[1.55] ${dark ? "text-slate-400" : "text-slate-600"}`}>{post.excerpt}</p>
      <p className={`mt-4 flex justify-between gap-4 text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>
        <time dateTime={post.published_at ?? undefined}>{formatDate(post.published_at)}</time>
        <span>{post.minutes} min read</span>
      </p>
    </Link>
  );
}
