import Link from "next/link";
import PostCover from "@/components/blog/PostCover";
import { formatDate } from "@/lib/format";
import type { PostSummary } from "@/lib/cms/types";
import { itemTitle } from "@/lib/ui";

/** Title and summary always reserve three lines each, so every card has the same height. */
export default function PostCard({ post, dark = false }: { post: PostSummary; dark?: boolean }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="group flex h-full flex-col">
      <PostCover
        src={post.cover}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
        className="aspect-16/10 rounded-xl"
      />
      <div className="mt-5 flex items-baseline justify-between gap-4 text-sm">
        <span className={`truncate font-semibold ${dark ? "text-[#ff7a85]" : "text-brand"}`}>{post.category}</span>
        <span className={`shrink-0 ${dark ? "text-slate-400" : "text-slate-500"}`}>{post.minutes} min read</span>
      </div>
      <h3
        className={`mt-2 line-clamp-3 min-h-[3.9em] decoration-brand decoration-2 underline-offset-4 group-hover:underline ${itemTitle} ${dark ? "text-white" : "text-slate-900"}`}
      >
        {post.title}
      </h3>
      <p className={`mt-2 line-clamp-3 min-h-[4.8em] leading-[1.6] ${dark ? "text-slate-400" : "text-slate-600"}`}>{post.excerpt}</p>
      <time className={`mt-4 border-t pt-4 text-sm ${dark ? "border-white/15 text-slate-400" : "border-slate-200 text-slate-500"}`}>
        {formatDate(post.published_at)}
      </time>
    </Link>
  );
}
