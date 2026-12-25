import "server-only";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { defaultContent, defaultPosts, defaultServices, withSampleData } from "@/lib/cms/defaults";
import type { Enquiry, Post, Service } from "@/lib/cms/types";
import { adminClient, publicClient, supabaseReady } from "@/lib/supabase";

/**
 * Two places to keep content:
 * - Supabase, when its keys are set in .env.local
 * - the file .data/db.json on this computer, so the admin panel can be tried before Supabase is connected
 */
export type Table = "posts" | "services" | "enquiries";
type Rows = { posts: Post; services: Service; enquiries: Enquiry };

const order: Record<Table, { column: string; ascending: boolean }> = {
  posts: { column: "published_at", ascending: false },
  services: { column: "sort", ascending: true },
  enquiries: { column: "created_at", ascending: false },
};
const summaryColumns = {
  posts: "id,slug,title,excerpt,category,topic,cover,cover_alt,status,featured,published_at,minutes,seo_title,seo_description,focus_keyword,updated_at",
  services: "id,slug,title,excerpt,category,parent,image,design,sort,status,seo_title,seo_description,focus_keyword,updated_at",
  enquiries: "*",
};

/* ---------- local file ---------- */
type LocalDb = { posts: Post[]; services: Service[]; enquiries: Enquiry[]; content: Record<string, unknown> };
const file = path.join(process.cwd(), ".data", "db.json");

async function readLocal(): Promise<LocalDb> {
  try {
    return JSON.parse(await fs.readFile(file, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return structuredClone({ posts: defaultPosts, services: defaultServices, enquiries: [], content: {} });
  }
}

let queue: Promise<unknown> = Promise.resolve();
/** Runs edits one after another, so two saves never overwrite each other. */
function editLocal<T>(change: (db: LocalDb) => T): Promise<T> {
  const run = queue.then(async () => {
    const db = await readLocal();
    const result = change(db);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(`${file}.tmp`, JSON.stringify(db));
    await fs.rename(`${file}.tmp`, file);
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

/* ---------- shared API ---------- */
export class StoreError extends Error {
  constructor(
    message: string,
    public status = 500,
  ) {
    super(message);
  }
}
const fail = (error: { code?: string; message: string }): never => {
  if (error.code === "23505") throw new StoreError("This URL slug is already used. Choose another one.", 409);
  if (error.code === "42501" || error.code === "PGRST301") throw new StoreError("You do not have permission to do this.", 403);
  throw new StoreError(`Database error: ${error.message}`);
};

export type Access = "public" | "admin";
const client = (access: Access) => (access === "admin" ? adminClient() : Promise.resolve(publicClient()));

const visible = (row: Post | Service | Enquiry) =>
  !("slug" in row) || (row.status === "published" && (!("published_at" in row) || (row.published_at !== null && row.published_at <= new Date().toISOString())));

export async function listRows<T extends Table>(table: T, access: Access): Promise<Rows[T][]> {
  if (supabaseReady) {
    const { data, error } = await (await client(access))
      .from(table)
      .select(summaryColumns[table])
      .order(order[table].column, { ascending: order[table].ascending, nullsFirst: true })
      .limit(1000);
    if (error) fail(error);
    return data as unknown as Rows[T][];
  }
  const rows = (await readLocal())[table] as unknown as Rows[T][];
  const { column, ascending } = order[table];
  const value = (row: Rows[T]) => (row as Record<string, unknown>)[column] ?? "9999";
  return rows
    .filter((row) => access === "admin" || visible(row))
    .sort((a, b) => (value(a) < value(b) ? -1 : value(a) > value(b) ? 1 : 0) * (ascending ? 1 : -1));
}

export async function getRow<T extends "posts" | "services">(table: T, by: "id" | "slug", key: string, access: Access): Promise<Rows[T] | null> {
  if (supabaseReady) {
    const { data, error } = await (await client(access)).from(table).select("*").eq(by, key).maybeSingle();
    if (error) fail(error);
    return data as Rows[T] | null;
  }
  const rows = (await readLocal())[table] as unknown as Rows[T][];
  return rows.find((row) => row[by] === key && (access === "admin" || visible(row))) ?? null;
}

export async function saveRow<T extends Table>(table: T, row: Partial<Rows[T]> & { id?: string }): Promise<Rows[T]> {
  if (supabaseReady) {
    const db = await adminClient();
    const query = row.id ? db.from(table).update(row).eq("id", row.id) : db.from(table).insert(row);
    const { data, error } = await query.select("*").maybeSingle();
    if (error) fail(error);
    if (!data) throw new StoreError("This item no longer exists, or you do not have permission to change it.", 404);
    return data as Rows[T];
  }
  return editLocal((db) => {
    const rows = db[table] as unknown as Rows[T][];
    const slug = (row as { slug?: string }).slug;
    if (slug && rows.some((r) => "slug" in r && r.slug === slug && r.id !== row.id)) throw new StoreError("This URL slug is already used. Choose another one.", 409);
    const index = rows.findIndex((r) => r.id === row.id);
    if (row.id && index < 0) throw new StoreError("This item no longer exists.", 404);
    const saved = { ...(rows[index] ?? { id: randomUUID() }), ...row, updated_at: new Date().toISOString() } as Rows[T];
    if (!row.id) saved.id = randomUUID();
    if (index < 0) rows.push(saved);
    else rows[index] = saved;
    return saved;
  });
}

export async function deleteRow(table: Table, id: string) {
  if (supabaseReady) {
    const { error, count } = await (await adminClient()).from(table).delete({ count: "exact" }).eq("id", id);
    if (error) fail(error);
    if (!count) throw new StoreError("This item no longer exists, or you do not have permission to delete it.", 404);
    return;
  }
  await editLocal((db) => {
    const rows = db[table] as { id: string }[];
    const index = rows.findIndex((r) => r.id === id);
    if (index < 0) throw new StoreError("This item no longer exists.", 404);
    rows.splice(index, 1);
  });
}

export async function readContent(): Promise<Record<string, unknown>> {
  if (!supabaseReady) return (await readLocal()).content;
  const { data, error } = await publicClient().from("site_content").select("key,value");
  if (error) fail(error);
  return Object.fromEntries((data ?? []).map((r) => [r.key, r.value]));
}

export async function saveContent(key: string, value: unknown) {
  if (supabaseReady) {
    const { error } = await (await adminClient()).from("site_content").upsert({ key, value });
    if (error) fail(error);
    return;
  }
  await editLocal((db) => {
    db.content[key] = value;
  });
}

export async function addEnquiry(row: Omit<Enquiry, "id" | "status" | "created_at">) {
  if (supabaseReady) {
    const { source, ...lead } = row;
    const db = publicClient();
    let { error } = await db.from("enquiries").insert(source ? row : lead);
    // Without the new column (seo-tools-query.txt not run yet) the enquiry is saved without its source.
    if (source && (error?.code === "PGRST204" || error?.code === "42703")) ({ error } = await db.from("enquiries").insert(lead));
    if (error) fail(error);
    return;
  }
  await editLocal((db) => {
    db.enquiries.push({ ...row, id: randomUUID(), status: "new", created_at: new Date().toISOString() });
  });
}

/** Copies the starter posts, services, and settings into Supabase. Existing items are kept as they are. */
export async function importDefaults() {
  if (!supabaseReady) return;
  const db = await adminClient();
  /** Leaves out starter rows whose id or slug is already in the database. */
  const missing = async <T extends { id: string; slug: string }>(table: "posts" | "services", rows: T[]) => {
    const { data, error } = await db.from(table).select("id,slug").limit(5000);
    if (error) fail(error);
    const used = new Set((data ?? []).flatMap((r) => [r.id, r.slug]));
    return rows.filter((r) => !used.has(r.id) && !used.has(r.slug));
  };
  const [posts, services] = [await missing("posts", defaultPosts), await missing("services", defaultServices)];
  const results = [
    posts.length ? await db.from("posts").insert(posts) : null,
    services.length ? await db.from("services").insert(services) : null,
    await db.from("site_content").upsert(
      Object.entries(defaultContent).map(([key, value]) => ({ key, value })),
      { onConflict: "key", ignoreDuplicates: true },
    ),
  ];
  for (const result of results) if (result?.error) fail(result.error);
}

/** Adds dummy data to every empty section of the saved services. Returns how many services changed. */
export async function fillServices() {
  const ids = (await listRows("services", "admin")).map((s) => s.id);
  let changed = 0;
  const fillOne = async (id: string) => {
    const service = await getRow("services", "id", id, "admin");
    if (!service) return;
    const filled = withSampleData(service);
    const before = Object.fromEntries(Object.keys(filled).map((key) => [key, service[key as keyof Service]]));
    if (sameData(before, filled)) return;
    await saveRow("services", { id, ...filled });
    changed++;
  };
  // Ten at a time, so the database is not flooded
  for (let i = 0; i < ids.length; i += 10) await Promise.all(ids.slice(i, i + 10).map(fillOne));
  return changed;
}

/** Compares two values and ignores the order of keys, which Postgres does not keep. */
function sameData(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].every((key) => sameData((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key]));
}
