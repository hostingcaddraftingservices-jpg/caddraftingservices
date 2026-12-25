"use client";

import { useState } from "react";
import ImageField from "@/components/admin/ImageField";
import RichEditor from "@/components/admin/RichEditor";
import { inputClass, Labeled, quietBtn, Toggle } from "@/components/admin/ui";
import Icon, { contentIcons } from "@/components/Icon";
import type { Field } from "@/lib/cms/schemas";

type Values = Record<string, unknown>;

const blank = (fields: Field[]): Values =>
  Object.fromEntries(
    fields.map((f) => [
      f.name,
      f.type === "list" || f.type === "lines" ? [] : f.type === "toggle" ? false : f.type === "group" ? blank(f.fields ?? []) : f.type === "icon" ? "check" : "",
    ]),
  );

const homeDesigns = [
  { id: 1, name: "Original", note: "Red hero with slides, like the current live site" },
  { id: 2, name: "Bright", note: "Light page with the scan to render viewer" },
  { id: 3, name: "Red blueprint", note: "Red drawing sheet with a building that draws itself" },
  { id: 4, name: "CAD workspace", note: "Dark drawing canvas with a moving crosshair" },
];

/** Draws a form from a list of fields. Lists and groups can be nested. */
export default function SchemaForm({ fields, value, onChange }: { fields: Field[]; value: Values; onChange: (value: Values) => void }) {
  return (
    <>
      {fields.map((field) => (
        <FieldInput key={field.name} field={field} value={value[field.name]} onChange={(v) => onChange({ ...value, [field.name]: v })} />
      ))}
    </>
  );
}

function FieldInput({ field, value, onChange }: { field: Field; value: unknown; onChange: (value: unknown) => void }) {
  const { label, help } = field;
  switch (field.type) {
    case "group":
      return (
        <details className="group/section rounded-2xl border border-slate-200 bg-[#fdfcfa]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="block font-extrabold text-slate-900">
                {label}
                {Boolean((value as Values | undefined)?.hide) && <span className="ml-2.5 rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-bold text-slate-600">Hidden</span>}
              </span>
              {help && <span className="block text-sm text-slate-500">{help}</span>}
            </span>
            <Icon name="chevronDown" size={18} className="shrink-0 text-slate-500 transition-transform group-open/section:rotate-180" />
          </summary>
          <div className="space-y-5 border-t border-slate-200 p-6">
            <SchemaForm fields={field.fields ?? []} value={(value as Values) ?? {}} onChange={onChange} />
          </div>
        </details>
      );
    case "list":
      return <ListInput field={field} value={Array.isArray(value) ? (value as Values[]) : []} onChange={onChange} />;
    case "toggle":
      return <Toggle label={label} help={help} checked={Boolean(value)} onChange={onChange} />;
    case "homeDesign":
      return (
        <fieldset>
          <legend className="mb-2 text-[15px] font-semibold text-slate-800">{label}</legend>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {homeDesigns.map((d) => (
              <label key={d.id} className={`cursor-pointer rounded-2xl border-2 bg-white p-4 has-focus-visible:outline-2 has-focus-visible:outline-brand ${value === d.id ? "border-brand" : "border-slate-200 hover:border-slate-400"}`}>
                <input type="radio" name="home-design" checked={value === d.id} onChange={() => onChange(d.id)} className="sr-only" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/admin/home-${d.id}.webp`} alt="" className="aspect-4/3 w-full rounded-lg border border-slate-200 object-cover object-top" />
                <span className="mt-3 block font-extrabold">{d.name}</span>
                <span className="block text-sm text-slate-500">{d.note}</span>
              </label>
            ))}
          </div>
        </fieldset>
      );
    case "image":
      return <Labeled label={label} help={help}>{() => <ImageField label={label} value={String(value ?? "")} onChange={onChange} />}</Labeled>;
    case "html":
      return <Labeled label={label} help={help}>{() => <RichEditor label={label} value={String(value ?? "")} onChange={onChange} />}</Labeled>;
    case "lines": {
      const items = Array.isArray(value) ? (value as string[]) : [];
      return (
        <Labeled label={label} help={help}>
          {(id) => (
            <textarea
              id={id}
              rows={Math.min(Math.max(items.length + 1, 3), 14)}
              value={items.join("\n")}
              onChange={(e) => onChange(e.target.value.split("\n"))}
              onBlur={() => onChange(items.map((i) => i.trim()).filter(Boolean))}
              className={inputClass}
            />
          )}
        </Labeled>
      );
    }
    case "icon":
      return (
        <Labeled label={label} help={help}>
          {(id) => (
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blush text-brand"><Icon name={String(value)} size={20} strokeWidth={2} /></span>
              <select id={id} value={String(value ?? "check")} onChange={(e) => onChange(e.target.value)} className={inputClass}>
                {contentIcons.map((name) => <option key={name}>{name}</option>)}
              </select>
            </div>
          )}
        </Labeled>
      );
    case "textarea":
      return <Labeled label={label} help={help}>{(id) => <textarea id={id} rows={3} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className={inputClass} />}</Labeled>;
    default:
      return (
        <Labeled label={label} help={help}>
          {(id) => (
            <input
              id={id}
              value={String(value ?? "")}
              // Keep numbers as numbers, for example the star rating
              onChange={(e) => onChange(typeof value === "number" && e.target.value.trim() !== "" && !Number.isNaN(Number(e.target.value)) ? Number(e.target.value) : e.target.value)}
              className={inputClass}
            />
          )}
        </Labeled>
      );
  }
}

function ListInput({ field, value, onChange }: { field: Field; value: Values[]; onChange: (value: Values[]) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const { label, help, fields = [], itemName = "item", titleField = "title" } = field;

  const move = (from: number, to: number) => {
    const next = [...value];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange(next);
    setOpen(open === from ? to : null);
  };
  const iconBtn = "flex size-8 items-center justify-center rounded-lg text-slate-500 hover:bg-blush hover:text-brand disabled:opacity-25";

  return (
    <div>
      <p className="text-[15px] font-semibold text-slate-800">{label} <span className="font-normal text-slate-500">({value.length})</span></p>
      {help && <p className="text-sm text-slate-500">{help}</p>}
      <ul className="mt-2.5 space-y-2">
        {value.map((item, i) => {
          const title = String(item[titleField] || `New ${itemName}`);
          return (
            <li key={i} className={`rounded-xl border bg-white ${open === i ? "border-brand/50" : "border-slate-200"}`}>
              <div className="flex items-center gap-1 py-1.5 pr-2 pl-4">
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="min-w-0 grow truncate py-1.5 text-left font-semibold text-slate-800 hover:text-brand">{title}</button>
                <button type="button" aria-label={`Move ${title} up`} disabled={i === 0} onClick={() => move(i, i - 1)} className={iconBtn}><Icon name="chevronDown" size={16} className="rotate-180" /></button>
                <button type="button" aria-label={`Move ${title} down`} disabled={i === value.length - 1} onClick={() => move(i, i + 1)} className={iconBtn}><Icon name="chevronDown" size={16} /></button>
                <button
                  type="button"
                  aria-label={`Delete ${title}`}
                  onClick={() => {
                    if (!window.confirm(`Delete “${title}”?`)) return;
                    onChange(value.filter((_, n) => n !== i));
                    setOpen(null);
                  }}
                  className={iconBtn}
                >
                  <Icon name="trash" size={16} />
                </button>
              </div>
              {open === i && (
                <div className="space-y-5 border-t border-slate-200 p-4">
                  <SchemaForm fields={fields} value={item} onChange={(v) => onChange(value.map((old, n) => (n === i ? v : old)))} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => {
          onChange([...value, blank(fields)]);
          setOpen(value.length);
        }}
        className={`${quietBtn} mt-2.5 py-2!`}
      >
        <Icon name="plus" size={15} /> Add {itemName}
      </button>
    </div>
  );
}
