"use client";

import { useRef, useState } from "react";
import CategoryPanel from "@/components/blog/CategoryPanel";
import PostCard from "@/components/blog/PostCard";
import Icon from "@/components/Icon";
import type { PostSummary } from "@/lib/cms/types";
import { blogWrap, sectionTitle } from "@/lib/ui";

const PAGE = 12;

/** Category filter in one line that stays below the header, then the articles, four in a row. */
export default function BlogExplorer({ posts }: { posts: PostSummary[] }) {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const section = useRef<HTMLElement>(null);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = posts.filter((p) => words.every((w) => `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(w)));
  const matches = topic === "All" ? found : found.filter((p) => p.topic === topic);
  const visible = matches.slice(0, limit);
  const topics = ["All", ...new Set(posts.map((p) => p.topic))].map((name) => ({ name, count: name === "All" ? found.length : found.filter((p) => p.topic === name).length }));

  const select = (name: string) => {
    setTopic(name);
    setLimit(PAGE);
    // The new list starts at its first article, also when the visitor was far down.
    if (section.current && section.current.getBoundingClientRect().top < 0) section.current.scrollIntoView();
  };
  const reset = () => {
    setQuery("");
    select("All");
  };

  return (
    <section ref={section} id="articles" className="bg-cream pb-16 lg:pb-20">
      <div className="sticky top-(--header-bottom,0px) z-[900] border-b border-slate-200 bg-white/95 backdrop-blur-[10px] transition-[top] duration-(--header-speed) ease-out">
        <div role="group" aria-label="Filter by category" className={blogWrap}>
          <CategoryPanel topics={topics} active={topic} onSelect={select} />
        </div>
      </div>

      <div className={`${blogWrap} pt-10 lg:pt-12`}>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <div className="flex items-baseline gap-4">
            <h2 className={`${sectionTitle} text-slate-900`}>{topic === "All" ? "Latest articles" : topic}</h2>
            <p role="status" className="text-slate-500">{matches.length} {matches.length === 1 ? "article" : "articles"}</p>
          </div>
          <label className="relative w-full sm:w-72">
            <span className="sr-only">Search articles</span>
            <Icon name="search" size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE);
              }}
              placeholder="Search articles"
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-11 focus:border-brand focus:shadow-[0_0_0_3px_#c904281a] focus:outline-none"
            />
          </label>
        </div>

        {matches.length ? (
          <ul key={topic} className="mt-8 grid animate-fade-in gap-x-6 gap-y-11 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((post) => (
              <li key={post.slug}><PostCard post={post} /></li>
            ))}
          </ul>
        ) : (
          <div className="mt-9 rounded-xl bg-blush p-10">
            <p className="font-semibold text-slate-900">No articles match this search.</p>
            <button type="button" onClick={reset} className="mt-2 font-semibold text-brand underline underline-offset-4">Show all articles</button>
          </div>
        )}

        {visible.length < matches.length && (
          <button
            type="button"
            onClick={() => setLimit(limit + PAGE)}
            className="mx-auto mt-14 block w-full max-w-[420px] rounded-lg border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-900 transition-colors hover:border-brand hover:bg-brand hover:text-white"
          >
            Load more articles
          </button>
        )}
      </div>
    </section>
  );
}
