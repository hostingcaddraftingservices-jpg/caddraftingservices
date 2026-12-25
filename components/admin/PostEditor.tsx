"use client";

import { useState } from "react";
import ImageField from "@/components/admin/ImageField";
import { Basics, EditorHeader, stickyColumn, useItem } from "@/components/admin/ItemEditor";
import RichEditor from "@/components/admin/RichEditor";
import { useIsMaster } from "@/components/admin/role";
import SeoBox from "@/components/admin/SeoBox";
import { Card, inputClass, Labeled, quietBtn, Toggle } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import type { Post } from "@/lib/cms/types";

/** "2026-12-15T14:30" in the visitor's own time zone, for the date input. */
const toLocal = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

type Props = { post: Post; topics: string[]; categories: string[]; siteUrl: string; siteName: string };

export default function PostEditor({ post, topics, categories, siteUrl, siteName }: Props) {
  const editor = useItem("posts", post);
  const { item, change } = editor;
  const isMaster = useIsMaster();
  const [now] = useState(() => Date.now());
  const text = item.content.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  const scheduled = item.status === "published" && item.published_at && new Date(item.published_at).getTime() > now;

  return (
    <>
      <EditorHeader table="posts" name="post" editor={editor as never} />
      <div className="grid items-start gap-6 xl:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-6">
          <Card><Basics item={item} base="/blogs/" change={change} stopAutoSlug={editor.stopAutoSlug} /></Card>
          <Card title="Content" note="Paste from Word or Google Docs, or drop images into the text" action={<span className="text-sm text-slate-500">{words} words, {Math.max(1, Math.round(words / 200))} min read</span>}>
            <RichEditor label="Content" tall value={item.content} onChange={(content) => change({ content })} />
          </Card>
          <Card title="Key takeaways" note="Shown in a box at the start of the article">
            <Labeled label="Points" help="One per line. Leave empty to hide the box.">
              {(id) => (
                <textarea
                  id={id}
                  rows={4}
                  value={item.takeaways.join("\n")}
                  onChange={(e) => change({ takeaways: e.target.value.split("\n") })}
                  onBlur={() => change({ takeaways: item.takeaways.map((t) => t.trim()).filter(Boolean) })}
                  className={inputClass}
                />
              )}
            </Labeled>
          </Card>
          <SeoBox value={item} onChange={change} title={item.title} excerpt={item.excerpt} path={`/blogs/${item.slug}`} siteUrl={siteUrl} siteName={siteName} hasImage={Boolean(item.cover)} text={text} minWords={300} saved={Boolean(item.id) && item.slug === post.slug} />
        </div>

        <div className={`space-y-6 ${stickyColumn}`}>
          <Card title="Visibility">
            <p className="flex items-center justify-between">
              Status
              <strong className={scheduled ? "text-amber-700" : item.status === "published" ? "text-green-700" : "text-slate-600"}>{scheduled ? "Scheduled" : item.status === "published" ? "Published" : "Draft"}</strong>
            </p>
            <Labeled label="Publish date and time" help="Empty means now. Choose a later time to schedule the post.">
              {(id) => (
                <input
                  id={id}
                  type="datetime-local"
                  suppressHydrationWarning
                  value={toLocal(item.published_at)}
                  onChange={(e) => change({ published_at: e.target.value ? new Date(e.target.value).toISOString() : null })}
                  className={inputClass}
                />
              )}
            </Labeled>
            <Toggle label="Featured post" help="Shown first in the list of articles" checked={item.featured} onChange={(featured) => change({ featured })} />
          </Card>
          <Card title="Cover image">
            <ImageField label="Cover image" value={item.cover} onChange={(cover) => change({ cover })} />
            <Labeled label="Image description" help="For search engines and screen readers.">{(id) => <input id={id} value={item.cover_alt} maxLength={200} onChange={(e) => change({ cover_alt: e.target.value })} className={inputClass} />}</Labeled>
          </Card>
          <Card title="Category">
            <Labeled label="Category" help="Choose one or type a new one.">
              {(id) => (
                <>
                  <input id={id} list="categories" value={item.category} maxLength={80} onChange={(e) => change({ category: e.target.value })} className={inputClass} />
                  <datalist id="categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
                </>
              )}
            </Labeled>
            <Labeled label="Blog filter" help="The filter button under which the post appears.">
              {(id) => (
                <>
                  <input id={id} list="topics" value={item.topic} maxLength={60} onChange={(e) => change({ topic: e.target.value })} className={inputClass} />
                  <datalist id="topics">{topics.map((t) => <option key={t} value={t} />)}</datalist>
                </>
              )}
            </Labeled>
          </Card>
          {isMaster && item.id && <button type="button" onClick={editor.remove} disabled={editor.busy} className={`${quietBtn} w-full text-brand!`}><Icon name="trash" size={16} /> Delete post</button>}
        </div>
      </div>
    </>
  );
}
