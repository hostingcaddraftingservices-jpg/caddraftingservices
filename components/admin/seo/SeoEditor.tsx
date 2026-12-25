"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { api, message, useUnsavedWarning } from "@/components/admin/api";
import ImageField from "@/components/admin/ImageField";
import KeywordInput from "@/components/admin/seo/KeywordInput";
import { scanPage } from "@/components/admin/seo/scan";
import { Card, inputClass, Labeled, PageTitle, primaryBtn, quietBtn, Toggle, useNotice } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { changeFrequencies, DESCRIPTION, editHref, type PageSeo, type SeoPage, TITLE } from "@/lib/seo-rules";

const tabs = [
  { id: "meta", label: "Meta & robots" },
  { id: "og", label: "Open Graph" },
  { id: "schema", label: "Schema" },
  { id: "alt", label: "Image alt text" },
  { id: "sitemap", label: "Sitemap" },
] as const;

type Props = { page: SeoPage; next: string | null; siteUrl: string; siteName: string };

export default function SeoEditor({ page, next, siteUrl, siteName }: Props) {
  const router = useRouter();
  const notify = useNotice();
  const [seo, setSeo] = useState(page.seo);
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("meta");
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [images, setImages] = useState<{ src: string; alt: string }[] | null>(null);
  const [scanFailed, setScanFailed] = useState(false);
  const [brokenImage, setBrokenImage] = useState("");
  useUnsavedWarning(dirty);

  const change = (part: Partial<PageSeo>) => {
    setSeo((old) => ({ ...old, ...part }));
    setDirty(true);
  };

  const url = siteUrl + (page.url === "/" ? "" : page.url);
  const title = seo.title || page.defaults.title;
  const description = seo.description || page.defaults.description;
  const shareImage = seo.ogImage || page.defaults.image;
  const host = siteUrl.replace(/^https?:\/\//, "");
  const altOf = (src: string) => seo.alts.find((a) => a.src === src)?.alt ?? "";
  const withoutAlt = images?.filter((i) => !i.alt && !altOf(i.src)).length;

  // The list of images comes from the live page, so it is always complete.
  const { path, url: address, live } = page;
  useEffect(() => {
    if (!live) return;
    let stopped = false;
    void scanPage(address).then((scan) => {
      if (stopped) return;
      if (scan.ok) setImages(scan.images);
      else setScanFailed(true);
    });
    return () => {
      stopped = true;
    };
  }, [address, live]);

  const save = async (thenNext = false) => {
    if (busy) return;
    if (seo.schema.trim()) {
      try {
        JSON.parse(seo.schema);
      } catch {
        setTab("schema");
        notify({ type: "error", text: "The schema is not valid JSON. Check quotes, commas, and brackets." });
        return;
      }
    }
    setBusy(true);
    notify(null);
    try {
      if (dirty) await api("seo", { method: "POST", body: { path, ...seo } });
      setDirty(false);
      notify({ type: "success", text: dirty ? "Saved. The website is updated." : "Nothing to save." });
      if (thenNext && next) router.push(editHref(next));
      router.refresh();
    } catch (error) {
      notify({ type: "error", text: message(error) });
    }
    setBusy(false);
  };

  const latestSave = useRef(save);
  useEffect(() => {
    latestSave.current = save;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "s") return;
      e.preventDefault();
      void latestSave.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const templates = [
    { name: "Breadcrumb", data: { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl }, { "@type": "ListItem", position: 2, name: page.label, item: url }] } },
    { name: "Web page", data: { "@context": "https://schema.org", "@type": "WebPage", name: title, description, url, publisher: { "@type": "Organization", name: siteName } } },
    { name: "Questions (FAQ)", data: { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Write the question here", acceptedAnswer: { "@type": "Answer", text: "Write the answer here" } }] } },
  ];
  const counter = (length: number, { min, max }: { min: number; max: number }) => `${length}/${max}${length && (length < min || length > max) ? `, best ${min} to ${max}` : ""}`;

  return (
    <>
      <Link href="/admin/seo" className="mb-3 inline-flex items-center gap-2 font-bold text-slate-600 hover:text-brand"><Icon name="arrowLeft" size={16} /> Pages SEO</Link>
      <PageTitle title={page.label} note={address}>
        {live && <a href={address} target="_blank" className={quietBtn}><Icon name="external" size={15} /> View</a>}
        <button type="button" onClick={() => save()} disabled={busy || !dirty} className={next ? quietBtn : primaryBtn}>{busy ? "Saving..." : "Save"}</button>
        {next && <button type="button" onClick={() => save(true)} disabled={busy} className={primaryBtn}>Save &amp; next <Icon name="chevron" size={15} /></button>}
      </PageTitle>

      <div role="tablist" aria-label="SEO settings" className="mb-6 flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
        {tabs.map((t) => (
          <button key={t.id} id={`tab-${t.id}`} type="button" role="tab" aria-selected={tab === t.id} aria-controls="seo-panel" onClick={() => setTab(t.id)} className={`rounded-lg px-4 py-2 text-[15px] font-bold transition-colors ${tab === t.id ? "bg-brand text-white" : "text-slate-600 hover:text-slate-900"}`}>
            {t.label}
            {t.id === "alt" && withoutAlt ? <span className={`ml-2 rounded-full px-2 text-sm ${tab === "alt" ? "bg-white text-brand" : "bg-amber-100 text-amber-800"}`} title="Images without a description">{withoutAlt}</span> : null}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[1fr_340px]">
        <div id="seo-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="min-w-0 space-y-6">
          {tab === "meta" && (
            <>
              <Card>
                <Labeled label="Meta title" count={counter(title.length, TITLE)} help={`Empty uses: ${page.defaults.title}`}>
                  {(id) => <input id={id} value={seo.title} maxLength={200} onChange={(e) => change({ title: e.target.value })} className={inputClass} />}
                </Labeled>
                <Labeled label="Meta description" count={counter(description.length, DESCRIPTION)} help={page.defaults.description ? `Empty uses: ${page.defaults.description}` : "Say what visitors find on this page."}>
                  {(id) => <textarea id={id} rows={4} value={seo.description} maxLength={400} onChange={(e) => change({ description: e.target.value })} className={inputClass} />}
                </Labeled>
                <Labeled label="Canonical URL" help={`Empty uses this page's own address: ${url}. Set another one only when this page is a copy of that page.`}>
                  {(id) => <input id={id} value={seo.canonical} maxLength={1000} onChange={(e) => change({ canonical: e.target.value })} placeholder={url} className={inputClass} />}
                </Labeled>
              </Card>
              <Card title="SEO keywords" note="Words this page should be found for">
                <KeywordInput value={seo.keywords} onChange={(keywords) => change({ keywords })} />
              </Card>
              <Card title="Search engine indexing" note="Robots meta tag of this page">
                <Toggle label="Index: show in Google" help="Turn off for copies and pages that are not ready." checked={seo.index} onChange={(index) => change({ index })} />
                <Toggle label="Follow: Google follows the links" help="Usually keep this on." checked={seo.follow} onChange={(follow) => change({ follow })} />
                <code className="block rounded-xl bg-slate-100 px-4 py-3 text-sm">{`<meta name="robots" content="${seo.index ? "index" : "noindex"}, ${seo.follow ? "follow" : "nofollow"}">`}</code>
              </Card>
            </>
          )}

          {tab === "og" && (
            <Card title="Open Graph" note="How the page looks when someone shares it on WhatsApp, LinkedIn, Facebook, or X">
              <Labeled label="Sharing title" help="Empty uses the meta title.">
                {(id) => <input id={id} value={seo.ogTitle} maxLength={200} onChange={(e) => change({ ogTitle: e.target.value })} placeholder={title} className={inputClass} />}
              </Labeled>
              <Labeled label="Sharing description" help="Empty uses the meta description.">
                {(id) => <textarea id={id} rows={3} value={seo.ogDescription} maxLength={400} onChange={(e) => change({ ogDescription: e.target.value })} placeholder={description} className={inputClass} />}
              </Labeled>
              <div>
                <p className="mb-1.5 text-[15px] font-semibold text-slate-800">Sharing image</p>
                <ImageField label="Sharing image" value={seo.ogImage} onChange={(ogImage) => change({ ogImage })} />
                <p className="mt-1.5 text-sm text-slate-500">1200 x 630 works best. Empty uses the main image of the page.</p>
              </div>
            </Card>
          )}

          {tab === "schema" && (
            <Card title="Schema (structured data)" note="Helps search engines understand the page">
              <Toggle label="Automatic schema" help={page.section === "Services" ? "Service, breadcrumb, and questions, made from the page content." : page.section === "Blog" ? "Article and breadcrumb, made from the post." : path === "/" ? "Company details, made from the settings." : "This page has no automatic schema. Add your own below."} checked={seo.autoSchema} onChange={(autoSchema) => change({ autoSchema })} />
              <Labeled label="Your own schema (JSON-LD)" help="Only JSON, without the script tag. Describe only what visitors can see on the page.">
                {(id) => <textarea id={id} rows={14} spellCheck={false} value={seo.schema} maxLength={20000} onChange={(e) => change({ schema: e.target.value })} placeholder={'{\n  "@context": "https://schema.org",\n  "@type": "..."\n}'} className={`${inputClass} font-mono text-sm!`} />}
              </Labeled>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[15px] text-slate-600">Insert an example:</span>
                {templates.map((t) => (
                  <button key={t.name} type="button" onClick={() => (!seo.schema.trim() || window.confirm("Replace your schema with this example?")) && change({ schema: JSON.stringify(t.data, null, 2) })} className={`${quietBtn} px-3! py-1.5! text-sm!`}>{t.name}</button>
                ))}
              </div>
              <a href={`https://search.google.com/test/rich-results?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" className="inline-block font-bold text-brand underline underline-offset-4">Test the live page with Google</a>
            </Card>
          )}

          {tab === "alt" && (
            <Card title="Image alt text" note="Describe each image in a few words for Google and for people who cannot see it">
              {!live && <p className="text-slate-600">Publish the page first. Then its images are listed here.</p>}
              {live && !images && !scanFailed && <p className="text-slate-500">Reading the images of the page...</p>}
              {scanFailed && <p className="text-slate-600">The page could not be read. Open it with “View” to check that it works.</p>}
              {images?.length === 0 && <p className="text-slate-600">This page has no images.</p>}
              <ul className="space-y-4">
                {images?.map((i) => (
                  <li key={i.src} className="flex gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={i.src} alt="" loading="lazy" className="h-16 w-24 shrink-0 rounded-lg border border-slate-200 bg-white object-cover" />
                    <div className="min-w-0 grow">
                      <input
                        aria-label={`Alt text for ${i.src}`}
                        value={altOf(i.src)}
                        maxLength={300}
                        placeholder={i.alt && !page.seo.alts.some((a) => a.src === i.src) ? i.alt : "No description yet"}
                        onChange={(e) => change({ alts: [...seo.alts.filter((a) => a.src !== i.src), ...(e.target.value ? [{ src: i.src, alt: e.target.value }] : [])] })}
                        className={inputClass}
                      />
                      <p className="mt-1 truncate text-sm text-slate-500">{i.src.split("/").pop()}</p>
                    </div>
                  </li>
                ))}
              </ul>
              {Boolean(images?.length) && <p className="text-sm text-slate-500">Grey text is the description that the page already has. Pictures that only decorate can stay empty.</p>}
            </Card>
          )}

          {tab === "sitemap" && (
            <Card title="Sitemap" note="The list of pages that Google reads at /sitemap.xml">
              <Toggle label="Show in the sitemap" help={seo.index ? "Usually keep this on." : "Pages with noindex are always left out."} checked={seo.index && seo.inSitemap} onChange={(inSitemap) => change({ inSitemap })} />
              <div className="grid gap-5 sm:grid-cols-2">
                <Labeled label="Priority">
                  {(id) => (
                    <select id={id} value={seo.priority} onChange={(e) => change({ priority: Number(e.target.value) })} className={inputClass}>
                      <option value={0}>Not set</option>
                      {[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1].map((n) => <option key={n} value={n}>{n.toFixed(1)}</option>)}
                    </select>
                  )}
                </Labeled>
                <Labeled label="Changes">
                  {(id) => (
                    <select id={id} value={seo.changefreq} onChange={(e) => change({ changefreq: e.target.value as PageSeo["changefreq"] })} className={inputClass}>
                      {changeFrequencies.map((f) => <option key={f} value={f}>{f ? f[0].toUpperCase() + f.slice(1) : "Not set"}</option>)}
                    </select>
                  )}
                </Labeled>
              </div>
              <p className="text-sm text-slate-500">Google ignores priority and change frequency. Some other search engines may use them.</p>
              <a href="/sitemap.xml" target="_blank" className="inline-block font-bold text-brand underline underline-offset-4">Open the sitemap</a>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card title="Google preview">
            <div>
              <p className="truncate text-sm text-slate-600">{host}{path === "/" ? "" : address.replace(/\//g, " › ")}</p>
              <p className="mt-1 line-clamp-2 text-lg leading-[1.35] text-[#1a0dab]">{title}</p>
              <p className="mt-1 line-clamp-3 text-sm leading-[1.5] text-slate-600">{description || "Add a description."}</p>
              {!seo.index && <p className="mt-3 font-semibold text-brand">This page is hidden from Google.</p>}
            </div>
          </Card>
          <Card title="Share preview">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              {shareImage && brokenImage !== shareImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={shareImage} alt="" onError={() => setBrokenImage(shareImage)} className="aspect-[1.91/1] w-full object-cover" />
              ) : (
                <p className="flex aspect-[1.91/1] items-center justify-center bg-slate-100 p-4 text-center text-sm text-slate-600">{shareImage ? "This image cannot be loaded. Choose another one." : "No sharing image"}</p>
              )}
              <div className="p-4">
                <p className="text-sm text-slate-500">{host}</p>
                <p className="mt-0.5 line-clamp-2 font-bold">{seo.ogTitle || title}</p>
                <p className="mt-0.5 line-clamp-2 text-sm text-slate-600">{seo.ogDescription || description}</p>
              </div>
            </div>
          </Card>
          <div className="flex flex-wrap justify-between gap-3 text-[15px] font-bold">
            <Link href={page.editHref} className="text-slate-600 hover:text-brand">Edit page content</Link>
            {next && <Link href={editHref(next)} className="text-slate-600 hover:text-brand">Next page</Link>}
          </div>
          <p className="text-sm text-slate-500">Ctrl + S saves.</p>
        </div>
      </div>
    </>
  );
}
