"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import PostCard from "@/components/blog/PostCard";
import type { PostSummary } from "@/lib/cms/types";
import { sectionTitle } from "@/lib/ui";

const PAGE = 12;

export default function BlogExplorer({ posts, topics }: { posts: PostSummary[]; topics: string[] }) {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = posts.filter(
    (p) =>
      (topic === "All" || p.topic === topic) &&
      words.every((w) => `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(w)),
  );
  const visible = matches.slice(0, limit);

  const reset = () => {
    setTopic("All");
    setQuery("");
    setLimit(PAGE);
  };

  return (
    <section id="articles" className="bg-cream py-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${sectionTitle} text-slate-900`}>Latest publications</h2>
          <label className="relative w-full sm:w-80">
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
              className="w-full rounded-lg border border-slate-300 py-3 pr-4 pl-11 focus:border-brand focus:shadow-[0_0_0_3px_#c904281a] focus:outline-none"
            />
          </label>
        </div>

        <div role="group" aria-label="Filter by topic" className="mt-8 flex flex-wrap gap-x-7 gap-y-2 border-b border-slate-200">
          {["All", ...topics].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => {
                setTopic(t);
                setLimit(PAGE);
              }}
              className={`-mb-px border-b-[3px] pt-2 pb-3 font-semibold transition-colors ${
                topic === t ? "border-brand text-brand" : "border-transparent text-slate-500 hover:text-slate-900"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <p role="status" className="mt-6 text-sm text-slate-500">
          Showing {visible.length} of {matches.length} articles
        </p>

        {matches.length ? (
          <ul className="mt-6 grid auto-rows-fr gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 rounded-xl bg-blush p-10">
            <p className="font-semibold text-slate-900">No articles match this search.</p>
            <button type="button" onClick={reset} className="mt-2 font-semibold text-brand underline underline-offset-4">
              Show all articles
            </button>
          </div>
        )}

        {visible.length < matches.length && (
          <button
            type="button"
            onClick={() => setLimit(limit + PAGE)}
            className="mt-14 rounded-lg border border-slate-900 px-6 py-3 font-semibold text-slate-900 transition-colors hover:bg-night hover:text-white"
          >
            Load more articles
          </button>
        )}
      </div>
    </section>
  );
}
