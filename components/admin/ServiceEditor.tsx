"use client";

import { useEffect, useRef, useState } from "react";
import ImageField from "@/components/admin/ImageField";
import { Basics, EditorHeader, stickyColumn, useItem } from "@/components/admin/ItemEditor";
import JsonTransfer from "@/components/admin/JsonTransfer";
import { useIsMaster } from "@/components/admin/role";
import SchemaForm from "@/components/admin/SchemaForm";
import SeoBox from "@/components/admin/SeoBox";
import { Card, inputClass, Labeled, primaryBtn, quietBtn } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { fieldsForPage } from "@/lib/cms/schemas";
import { type DocumentContent, fillDocument, syncDocument } from "@/lib/cms/service-page";
import type { Service } from "@/lib/cms/types";

const designs = [
  { id: 1, name: "Studio", note: "Service cards, dark reasons section, five steps" },
  { id: 2, name: "Workspace", note: "Red numbers band, service tabs, review wall" },
  { id: 3, name: "Coordination", note: "Red hero side, who-we-help cards" },
  { id: 4, name: "Conversion", note: "Centered sections, accordion, workflow cards" },
  { id: 5, name: "Architectural BIM", note: "Dark hero, icon cards, steps, dark detailing section" },
  { id: 6, name: "3D Modeling", note: "Framed image, red numbers, dark service tabs, photo ending" },
  { id: 7, name: "Structural BIM", note: "Icon cards with a call to action, benefits with image" },
  { id: 8, name: "Tekla BIM", note: "LOD levels, service cards with pictures, numbered reasons" },
  { id: 9, name: "MEP BIM", note: "Two text columns, dark service tabs, five process cards" },
  { id: 10, name: "Revit Drafting", note: "Light hero, picture cards, numbered reasons, light process" },
  { id: 11, name: "Shop Drawings", note: "Short page: icon cards, dark reasons section, projects" },
  { id: 12, name: "BIM Coordination", note: "Who-we-help cards, six steps, dark reasons section" },
  { id: 13, name: "Clash Detection", note: "Before and after pictures, report section, text boxes" },
  { id: 14, name: "BIM Consulting", note: "Numbered reasons, dark benefit cards, three text boxes" },
  { id: 15, name: "4D Simulation", note: "Four icon cards, dark benefits with picture, projects" },
  { id: 16, name: "CAD to BIM", note: "Services that open, who benefits, step cards" },
  { id: 17, name: "Scan to BIM", note: "Many icon cards, benefits with picture, reviews" },
  { id: 18, name: "Revit Families", note: "Nine icon cards, reasons, dark section" },
  { id: 19, name: "3D Rendering", note: "Two text columns, picture tabs, dark process" },
];

const Thumb = ({ id, className }: { id: number; className: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/images/admin/service-${id}.webp`} alt="" loading="lazy" className={`${className} rounded-lg border border-slate-200 object-cover object-top`} />
);

/** Popup with all designs. Nothing changes until "Use this design" is clicked. */
function DesignPopup({ value, onPick, onClose }: { value: number; onPick: (design: number) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [chosen, setChosen] = useState(value);
  useEffect(() => {
    const box = dialog.current;
    box?.showModal();
    box?.querySelector<HTMLInputElement>("input:checked")?.focus();
    // The page behind the popup does not scroll.
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      box?.close();
    };
  }, []);
  const name = designs.find((d) => d.id === chosen)?.name;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="design-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="m-auto w-[min(1180px,calc(100vw-24px))] max-w-none overflow-hidden rounded-3xl bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-900/60"
    >
      <div className="flex max-h-[calc(100dvh-32px)] flex-col">
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 lg:px-7">
          <div>
            <h2 id="design-title" className="text-xl font-black">Choose a page design</h2>
            <p className="text-sm text-slate-500">Your text stays saved. The form shows only the sections of the chosen design.</p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 hover:border-slate-400">
            <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
        </header>
        <div className="min-h-0 grow overflow-y-auto overscroll-contain bg-slate-100 p-5 lg:p-7"><fieldset className="min-w-0">
          <legend className="sr-only">Page design</legend>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4 xl:grid-cols-5">
            {designs.map((d) => (
              <label key={d.id} className={`relative cursor-pointer rounded-2xl border-2 bg-white p-2.5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand ${chosen === d.id ? "border-brand" : "border-transparent hover:border-slate-400"}`}>
                <input type="radio" name="design" checked={chosen === d.id} onChange={() => setChosen(d.id)} className="sr-only" />
                <Thumb id={d.id} className="aspect-4/3 w-full" />
                {value === d.id && <span className="absolute top-4 left-4 rounded-md bg-brand px-2 py-0.5 text-sm font-bold text-white">In use</span>}
                <span className="mt-2 block text-[15px] font-extrabold">{d.id}. {d.name}</span>
                <span className="block text-sm leading-[1.4] text-slate-500">{d.note}</span>
              </label>
            ))}
          </div>
        </fieldset></div>
        <footer className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-slate-200 px-5 py-4 lg:px-7">
          <p className="mr-auto font-bold">{chosen}. {name}</p>
          <button type="button" onClick={onClose} className={quietBtn}>Cancel</button>
          <button type="button" disabled={chosen === value} onClick={() => { onPick(chosen); onClose(); }} className={primaryBtn}>Use this design</button>
        </footer>
      </div>
    </dialog>
  );
}

/** One line with the chosen design. "Change design" opens the popup. */
function DesignPicker({ value, onChange }: { value: number; onChange: (design: number) => void }) {
  const [open, setOpen] = useState(false);
  const current = designs.find((d) => d.id === value) ?? designs[0];
  return (
    <section className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-[#fdfcfa] p-4">
      <Thumb id={current.id} className="h-14 w-[76px] shrink-0" />
      <div className="min-w-0 grow basis-[200px]">
        <h2 className="text-sm text-slate-500">Page design</h2>
        <p className="font-extrabold">{current.id}. {current.name}</p>
      </div>
      <button type="button" onClick={() => setOpen(true)} className={quietBtn}>Change design</button>
      {open && <DesignPopup value={value} onPick={onChange} onClose={() => setOpen(false)} />}
    </section>
  );
}

/** All text in the content, for the SEO checks. */
const plainText = (value: unknown): string =>
  typeof value === "string" ? (/^(\/|https?:)/.test(value) ? "" : value.replace(/<[^>]+>/g, " ")) : value && typeof value === "object" ? Object.values(value).map(plainText).join(" ") : "";

const toDocument = (service: Service) => fillDocument(service.content, service.title) as unknown as Service["content"];

type Props = { service: Service; parents: { slug: string; title: string }[]; categories: string[]; siteUrl: string; siteName: string };

export default function ServiceEditor({ service, parents, categories, siteUrl, siteName }: Props) {
  // The form starts with everything that the page shows now, also texts and photos that were never saved.
  const [start] = useState(() => (service.design === 5 ? { ...service, content: toDocument(service) } : service));
  const editor = useItem("services", start);
  const { item, change } = editor;
  const isMaster = useIsMaster();
  const [copied, setCopied] = useState(false);
  // A new number draws the form again after an import.
  const [imported, setImported] = useState(0);
  const menuLink = `/${item.slug}`;
  // Design 5 has a form with every section.
  const isDocumentPage = item.design === 5;

  return (
    <>
      <EditorHeader table="services" name="service" editor={editor as never} />
      <div className="grid items-start gap-6 xl:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-6">
          <DesignPicker value={item.design} onChange={(design) => change({ design })} />
          <Card><Basics item={item} base="/" change={change} stopAutoSlug={editor.stopAutoSlug} /></Card>
          <div className="space-y-3">
            <h2 className="text-xl font-black">Page content</h2>
            {isDocumentPage && <p className="text-slate-500">Every section in the order of the page. Click a section to edit it.</p>}
            <SchemaForm
              key={`${item.design}-${imported}`}
              fields={fieldsForPage(item.design)}
              value={(isDocumentPage ? toDocument(item) : item.content) as unknown as Record<string, unknown>}
              onChange={(content) => change({ content: (isDocumentPage ? syncDocument(content as unknown as DocumentContent) : content) as unknown as Service["content"] })}
            />
          </div>
          <SeoBox value={item} onChange={change} title={item.title} excerpt={item.excerpt} path={menuLink} siteUrl={siteUrl} siteName={siteName} hasImage={Boolean(item.image)} text={plainText(item.content)} minWords={300} saved={Boolean(item.id) && item.slug === service.slug} />
        </div>

        <div className={`space-y-6 ${stickyColumn}`}>
          <JsonTransfer
            service={isDocumentPage ? { ...item, content: toDocument(item) } : item}
            onImport={(values) => {
              change(values);
              setImported(imported + 1);
            }}
          />
          <Card title="Organization">
            <p className="flex items-center justify-between">Status <strong className={item.status === "published" ? "text-green-700" : "text-slate-600"}>{item.status === "published" ? "Published" : "Draft"}</strong></p>
            <Labeled label="Category">
              {(id) => (
                <>
                  <input id={id} list="service-categories" value={item.category} maxLength={80} onChange={(e) => change({ category: e.target.value })} className={inputClass} />
                  <datalist id="service-categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
                </>
              )}
            </Labeled>
            <Labeled label="Belongs under" help="Used for the breadcrumb and the list of all services.">
              {(id) => (
                <select id={id} value={item.parent} onChange={(e) => change({ parent: e.target.value })} className={inputClass}>
                  <option value="">Top level</option>
                  {parents.filter((p) => p.slug !== item.slug).map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
                </select>
              )}
            </Labeled>
            <Labeled label="Order" help="Lower numbers come first.">
              {(id) => <input id={id} type="number" min={0} max={9999} value={item.sort} onChange={(e) => change({ sort: Math.min(9999, Math.max(0, Math.trunc(Number(e.target.value)) || 0)) })} className={inputClass} />}
            </Labeled>
          </Card>
          <Card title="Sharing image" note="Shown when the page is shared">
            <ImageField label="Sharing image" value={item.image} onChange={(image) => change({ image })} />
          </Card>
          <Card title="Add to the mega menu">
            <p className="text-[15px] text-slate-600">Copy this link, then paste it under Settings &gt; Mega menu.</p>
            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(menuLink).then(() => setCopied(true))}
              className={`${quietBtn} w-full`}
            >
              {copied ? "Copied" : "Copy link"}
            </button>
          </Card>
          {isMaster && item.id && <button type="button" onClick={editor.remove} disabled={editor.busy} className={`${quietBtn} w-full text-brand!`}><Icon name="trash" size={16} /> Delete service</button>}
        </div>
      </div>
    </>
  );
}