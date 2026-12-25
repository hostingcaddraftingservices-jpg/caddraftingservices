"use client";

import { useState } from "react";
import ImageField from "@/components/admin/ImageField";
import { Basics, EditorHeader, useItem } from "@/components/admin/ItemEditor";
import JsonTransfer from "@/components/admin/JsonTransfer";
import SchemaForm from "@/components/admin/SchemaForm";
import SeoBox from "@/components/admin/SeoBox";
import { Card, inputClass, Labeled, quietBtn } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { fieldsForPage } from "@/lib/cms/schemas";
import { type DocumentContent, fillDocument, isDocument, syncDocument } from "@/lib/cms/service-page";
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

/** All text in the content, for the SEO checks. */
const plainText = (value: unknown): string =>
  typeof value === "string" ? (/^(\/|https?:)/.test(value) ? "" : value.replace(/<[^>]+>/g, " ")) : value && typeof value === "object" ? Object.values(value).map(plainText).join(" ") : "";

const toDocument = (service: Service) => fillDocument(service.content, service.title) as unknown as Service["content"];

type Props = { service: Service; parents: { slug: string; title: string }[]; categories: string[]; siteUrl: string; siteName: string };

export default function ServiceEditor({ service, parents, categories, siteUrl, siteName }: Props) {
  // The form starts with everything that the page shows now, also texts and photos that were never saved.
  const [start] = useState(() => (service.design === 5 && isDocument(service.content) ? { ...service, content: toDocument(service) } : service));
  const editor = useItem("services", start);
  const { item, change } = editor;
  const [copied, setCopied] = useState(false);
  // A new number draws the form again after an import.
  const [imported, setImported] = useState(0);
  const menuLink = `/${item.slug}`;
  // Pages that follow a content document have a form with every section.
  const isDocumentPage = item.design === 5 && isDocument(item.content);

  return (
    <>
      <EditorHeader table="services" name="service" editor={editor as never} />
      <div className="grid items-start gap-6 xl:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-6">
          <Card title="Page design" note="Change it any time. Your text stays saved. The form below shows only the sections of the chosen design.">
            <fieldset>
              <legend className="sr-only">Page design</legend>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {designs.map((d) => (
                  <label key={d.id} className={`cursor-pointer rounded-2xl border-2 bg-white p-3 has-focus-visible:outline-2 has-focus-visible:outline-brand ${item.design === d.id ? "border-brand" : "border-slate-200 hover:border-slate-400"}`}>
                    <input type="radio" name="design" checked={item.design === d.id} onChange={() => change({ design: d.id })} className="sr-only" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/images/admin/service-${d.id}.webp`} alt="" className="aspect-4/3 w-full rounded-lg border border-slate-200 object-cover object-top" />
                    <span className="mt-2.5 block font-extrabold">{d.id}. {d.name}</span>
                    <span className="block text-sm leading-[1.4] text-slate-500">{d.note}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </Card>
          <Card><Basics item={item} base="/services/" change={change} stopAutoSlug={editor.stopAutoSlug} /></Card>
          <div className="space-y-3">
            <h2 className="text-xl font-black">Page content</h2>
            {isDocumentPage && <p className="text-slate-500">Every section in the order of the page. Click a section to edit it.</p>}
            {item.design === 5 && !isDocumentPage && (
              <button
                type="button"
                onClick={() => {
                  change({ content: toDocument(item) });
                  setImported(imported + 1);
                }}
                className={quietBtn}
              >
                Use the new layout with tiles, cards and call to action
              </button>
            )}
            <SchemaForm
              key={`${item.design}-${isDocumentPage}-${imported}`}
              fields={fieldsForPage(item.design, item.content)}
              value={(isDocumentPage ? toDocument(item) : item.content) as unknown as Record<string, unknown>}
              onChange={(content) => change({ content: (isDocumentPage ? syncDocument(content as unknown as DocumentContent) : content) as unknown as Service["content"] })}
            />
          </div>
          <SeoBox value={item} onChange={change} title={item.title} excerpt={item.excerpt} path={menuLink} siteUrl={siteUrl} siteName={siteName} hasImage={Boolean(item.image)} text={plainText(item.content)} minWords={300} saved={Boolean(item.id) && item.slug === service.slug} />
        </div>

        <div className="space-y-6">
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
          {item.id && <button type="button" onClick={editor.remove} disabled={editor.busy} className={`${quietBtn} w-full text-brand!`}><Icon name="trash" size={16} /> Delete service</button>}
        </div>
      </div>
    </>
  );
}
