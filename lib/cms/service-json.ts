import { contentIcons } from "@/components/Icon";
import { documentFields, fieldsForDesign, fieldsForPage, type Field } from "@/lib/cms/schemas";
import { type DocumentContent, fillDocument, isDocument, syncDocument } from "@/lib/cms/service-page";
import type { Service } from "@/lib/cms/types";

/* Fills a service from a JSON file, and writes one. Used by the buttons in the service editor. */

type Values = Record<string, unknown>;
const isObject = (v: unknown): v is Values => Boolean(v) && typeof v === "object" && !Array.isArray(v);

export type ImportReport = {
  /** Sections that received text from the file */
  filled: string[];
  /** Fields of this design that the file does not mention. They keep their old text. */
  kept: string[];
  /** Entries in the file that this design cannot show */
  unused: string[];
  /** Notes from the file about content that still needs a decision */
  pending: string[];
};

const texts = { title: 200, excerpt: 300, category: 80, seo_title: 200, seo_description: 400, focus_keyword: 100 } as const;
const isEmpty = (v: unknown) => v === undefined || v === "" || (Array.isArray(v) && !v.length);

function fill(fields: Field[], file: Values, old: Values, path: string, report: ImportReport): Values {
  const next: Values = { ...old };
  const where = (name: string) => (path ? `${path} › ${name}` : name);
  for (const key of Object.keys(file)) if (!fields.some((f) => f.name === key)) report.unused.push(where(key));

  for (const field of fields) {
    const value = file[field.name];
    const before = old[field.name];
    const label = where(field.label);
    if (value === undefined) {
      report.kept.push(label);
      continue;
    }
    switch (field.type) {
      case "group":
        if (!isObject(value)) throw new Error(`“${label}” must be a group { }.`);
        next[field.name] = fill(field.fields ?? [], value, isObject(before) ? before : {}, label, report);
        if (Object.values(value).some((v) => !isEmpty(v) && typeof v !== "boolean")) report.filled.push(label);
        break;
      case "list": {
        if (!Array.isArray(value) || !value.every(isObject)) throw new Error(`“${label}” must be a list of groups [{ }].`);
        const oldItems = Array.isArray(before) ? (before as Values[]) : [];
        const key = field.titleField ?? "title";
        next[field.name] = value.map((item, i) => {
          const blank = Object.fromEntries((field.fields ?? []).map((f) => [f.name, f.type === "list" || f.type === "lines" ? [] : f.type === "toggle" ? false : f.type === "icon" ? "check" : ""]));
          // A picture chosen earlier stays with the item of the same name.
          const same = oldItems.find((o) => o[key] === item[key]);
          const missing: ImportReport = { filled: [], kept: [], unused: [], pending: [] };
          const result = fill(field.fields ?? [], item, { ...blank, ...same }, `${label} ${i + 1}`, missing);
          report.unused.push(...missing.unused);
          return result;
        });
        break;
      }
      case "lines":
        if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) throw new Error(`“${label}” must be a list of texts [" "].`);
        next[field.name] = value.map((v) => v.trim()).filter(Boolean);
        break;
      case "toggle":
        if (typeof value !== "boolean") throw new Error(`“${label}” must be true or false.`);
        next[field.name] = value;
        break;
      default:
        if (typeof value !== "string") throw new Error(`“${label}” must be a text.`);
        // An empty picture in the file never removes the one that is there.
        if (field.type === "image" && !value.trim()) {
          if (!before) report.kept.push(`${label} (no picture yet)`);
          else report.kept.push(label);
        } else next[field.name] = field.type === "icon" && !(contentIcons as string[]).includes(value) ? "check" : value.trim();
    }
  }
  return next;
}

/** The sections that an older file really has, with only the fields of the form. */
const pickKnown = (fields: Field[], full: Values, file: Values): Values =>
  Object.fromEntries(
    fields
      .filter((f) => isObject(file[f.name]) && isObject(full[f.name]))
      .map((f) => {
        const section = full[f.name] as Values;
        return [f.name, Object.fromEntries((f.fields ?? []).filter((x) => section[x.name] !== undefined).map((x) => [x.name, x.type === "list" ? (section[x.name] as Values[]).map((item) => Object.fromEntries((x.fields ?? []).filter((y) => item[y.name] !== undefined).map((y) => [y.name, item[y.name]]))) : section[x.name]]))];
      }),
  );

/** Reads the file. Nothing is saved here: the editor shows the result first. Address and status never change. */
export function importService(source: string, service: Service): { values: Partial<Service>; report: ImportReport } {
  let file: unknown;
  try {
    file = JSON.parse(source.replace(/^﻿/, ""));
  } catch (error) {
    throw new Error(`This file is not valid JSON. ${error instanceof Error ? error.message : ""}`);
  }
  if (!isObject(file) || !isObject(file.content)) throw new Error("This file has no “content” group. Use “Download JSON” to see the right format.");
  if (typeof file.slug === "string" && file.slug && service.slug && file.slug !== service.slug) throw new Error(`This file belongs to “${file.slug}”. Open that service and import it there.`);

  const report: ImportReport = { filled: [], kept: [], unused: [], pending: Array.isArray(file.pending) ? file.pending.map(String) : [] };
  const values: Values = {};
  for (const [name, max] of Object.entries(texts)) {
    const value = file[name];
    if (value === undefined) continue;
    if (typeof value !== "string") throw new Error(`“${name}” must be a text.`);
    if (value.length > max) throw new Error(`“${name}” is too long: ${value.length} characters, ${max} are allowed.`);
    values[name] = value.trim();
  }
  const design = Number.isInteger(file.design) && Number(file.design) >= 1 && Number(file.design) <= 19 ? Number(file.design) : service.design;
  values.design = design;
  if (design === 5 && isDocument(file.content)) {
    // Files made before the document layout had its own fields are brought into the new form first.
    const { layout, ...content } = file.content;
    const source = layout === "document" ? content : pickKnown(documentFields, fillDocument(content, String(values.title ?? service.title)) as unknown as Values, content);
    values.content = syncDocument({ ...fill(documentFields, source, fillDocument(service.content, service.title) as unknown as Values, "", report), layout: "document" } as unknown as DocumentContent) as unknown as Values;
  } else values.content = fill(fieldsForDesign(design), file.content, service.content as unknown as Values, "", report);
  return { values: values as Partial<Service>, report };
}

/** The service as a file: a backup, and a template for new content. */
export function exportService(service: Service): string {
  const pick = (fields: Field[], values: Values): Values =>
    Object.fromEntries(
      fields.map((f) => {
        const value = values[f.name];
        if (f.type === "group") return [f.name, pick(f.fields ?? [], isObject(value) ? value : {})];
        if (f.type === "list") return [f.name, (Array.isArray(value) ? (value as Values[]) : []).map((item) => pick(f.fields ?? [], item))];
        return [f.name, value ?? (f.type === "lines" ? [] : f.type === "toggle" ? false : "")];
      }),
    );
  const { slug, title, excerpt, category, design, seo_title, seo_description, focus_keyword } = service;
  return JSON.stringify({ slug, title, excerpt, category, design, seo_title, seo_description, focus_keyword, content: { ...(design === 5 && isDocument(service.content) ? { layout: "document" } : {}), ...pick(fieldsForPage(design, service.content), service.content as unknown as Values) } }, null, 2);
}