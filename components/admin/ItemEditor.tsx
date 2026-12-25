"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, message, slugify, useUnsavedWarning } from "@/components/admin/api";
import { inputClass, Labeled, PageTitle, primaryBtn, quietBtn, useNotice } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import type { Status } from "@/lib/cms/types";

type Base = { id: string; slug: string; title: string; excerpt: string; status: Status; updated_at: string };

/** Slugs a service can't use, because a page already lives at that URL. */
const RESERVED_SLUGS = ["blogs", "engagement-models", "about-us", "contact-us", "services", "pricing", "privacy-policy", "news-updates", "search", "admin", "api", "fonts"];

/** Public URL of a published item. Services live at the root: /my-service */
export const publicPath = (table: "posts" | "services", slug: string) =>
  table === "posts" ? `/blogs/${slug}` : `/${slug}`;

/** Saving, deleting, and the top bar shared by the post and service editors. */
export function useItem<T extends Base>(table: "posts" | "services", initial: T) {
  const router = useRouter();
  const [item, setItem] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const setNotice = useNotice();
  // A new item takes its slug from the title until the slug is edited by hand.
  const [autoSlug, setAutoSlug] = useState(!initial.id);
  useUnsavedWarning(dirty);

  const change = (values: Partial<T>) => {
    setItem((old) => ({ ...old, ...values, ...(autoSlug && values.title !== undefined ? { slug: slugify(values.title) } : {}) }));
    setDirty(true);
  };

  const save = async (status: Status = item.status) => {
    if (table === "services" && RESERVED_SLUGS.includes(item.slug)) {
      setNotice({ type: "error", text: `"${item.slug}" is already used by another page. Pick a different URL slug.` });
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      const { id, ...rest } = { ...item, status };
      const saved = await api<T>(table, { method: "POST", body: id ? { id, ...rest } : rest });
      setItem(saved);
      setDirty(false);
      setAutoSlug(false);
      setNotice({ type: "success", text: status === "published" ? "Saved. The website is updated." : "Draft saved." });
      if (!id) window.history.replaceState(null, "", `/admin/${table}/${saved.id}`);
      router.refresh();
    } catch (error) {
      setNotice({ type: "error", text: message(error) });
    }
    setBusy(false);
  };

  const remove = async () => {
    if (!window.confirm(`Delete “${item.title}”? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await api(`${table}/${encodeURIComponent(item.id)}`, { method: "DELETE" });
      setDirty(false);
      router.push(`/admin/${table}`);
      router.refresh();
    } catch (error) {
      setNotice({ type: "error", text: message(error) });
      setBusy(false);
    }
  };

  return { item, change, save, remove, dirty, busy, stopAutoSlug: () => setAutoSlug(false) };
}

type Editor = Pick<ReturnType<typeof useItem<Base>>, "save" | "dirty" | "busy"> & { item: Base };

/** Right column of the editors. It stays below the admin header and the title bar, and has its own scroll bar when it is taller than the screen. */
export const stickyColumn = "xl:sticky xl:top-[164px] xl:max-h-[calc(100vh-180px)] xl:overflow-y-auto xl:overscroll-contain xl:pr-1.5 xl:[scrollbar-width:thin]";

/** Title and buttons. On large screens the bar stays below the admin header (72px high). */
export function EditorHeader({ table, editor, name }: { table: "posts" | "services"; editor: Editor; name: string }) {
  const { item, save, dirty, busy } = editor;
  const live = item.status === "published";
  const updated = item.updated_at ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(item.updated_at)) : "";
  return (
    <div className="mb-6 lg:sticky lg:top-[72px] lg:z-20 lg:-mx-8 lg:border-b lg:border-slate-200 lg:bg-cream lg:px-8 lg:py-3 lg:[&_h1]:text-[1.5rem]! [&>div]:mb-0! lg:[&>div]:items-center">
      <PageTitle
        title={item.id ? `Edit ${name}` : `New ${name}`}
        note={<span suppressHydrationWarning>{dirty ? "Unsaved changes" : updated ? `Last updated ${updated}` : "Not saved yet"}</span>}
      >
        <Link href={`/admin/${table}`} className={quietBtn}>Back</Link>
        {item.id && (
          <a href={live ? publicPath(table, item.slug) : `/admin/preview/${table}/${item.id}`} target="_blank" className={quietBtn}>
            <Icon name="external" size={15} /> {live ? "View" : "Preview"}
          </a>
        )}
        <button type="button" disabled={busy} onClick={() => save("draft")} className={quietBtn}>{live ? "Unpublish" : "Save draft"}</button>
        <button type="button" disabled={busy} onClick={() => save("published")} className={primaryBtn}>{busy ? "Saving..." : live ? "Update" : "Publish"}</button>
      </PageTitle>
    </div>
  );
}

type BasicsProps = { item: Base; base: string; change: (values: Partial<Base>) => void; stopAutoSlug: () => void };

export function Basics({ item, base, change, stopAutoSlug }: BasicsProps) {
  return (
    <>
      <Labeled label="Title">{(id) => <input id={id} value={item.title} maxLength={200} onChange={(e) => change({ title: e.target.value })} className={`${inputClass} font-bold`} />}</Labeled>
      <Labeled label="URL slug">
        {(id) => (
          <div className="flex rounded-xl border border-slate-200 bg-white focus-within:border-brand">
            <span className="border-r border-slate-200 px-4 py-2.5 text-[15px] text-slate-500">{base}</span>
            <input
              id={id}
              value={item.slug}
              maxLength={120}
              onChange={(e) => {
                stopAutoSlug();
                change({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-") });
              }}
              onBlur={() => change({ slug: slugify(item.slug) })}
              className="min-w-0 grow rounded-r-xl px-4 py-2.5 text-[15px] focus:outline-none"
            />
          </div>
        )}
      </Labeled>
      <Labeled label="Short description" count={`${item.excerpt.length}/300`}>
        {(id) => <textarea id={id} rows={3} maxLength={300} value={item.excerpt} onChange={(e) => change({ excerpt: e.target.value })} className={inputClass} />}
      </Labeled>
    </>
  );
}