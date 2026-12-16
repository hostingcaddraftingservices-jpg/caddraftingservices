import { adminRoute } from "@/lib/api";
import { getContent } from "@/lib/cms";
import { movePageSeo } from "@/lib/cms/page-seo";
import { getRow, listRows, saveContent, saveRow, StoreError, type Table } from "@/lib/cms/store";
import { rowSchemas } from "@/lib/cms/validate";

const asTable = (name: string): Table => {
  if (name === "posts" || name === "services" || name === "enquiries") return name;
  throw new StoreError("Not found.", 404);
};

export const GET = adminRoute<{ table: string }>(async (_request, { table }) => listRows(asTable(table), "admin"));

/** Creates a row, or updates it when the body has an id. */
export const POST = adminRoute<{ table: string }>(async (request, params) => {
  const table = asTable(params.table);
  const row = rowSchemas[table].parse(await request.json());
  if (table === "enquiries") return saveRow(table, row as never);

  const before = row.id ? await getRow(table, "id", row.id, "admin") : null;
  const saved = (await saveRow(table, row as never)) as { slug: string };

  const base = table === "posts" ? "/blogs" : "/services";
  if (before && before.slug !== saved.slug) await movePageSeo(`${base}/${before.slug}`, `${base}/${saved.slug}`);

  // When the address of a live page changes, keep the old address working.
  if (before?.status === "published" && before.slug !== saved.slug) {
    const [from, to] = [`${base}/${before.slug}`, `${base}/${saved.slug}`];
    const { items } = await getContent("redirects");
    const kept = items.filter((r) => r.from !== from && r.from !== to).map((r) => (r.to === from ? { ...r, to } : r));
    await saveContent("redirects", { items: [...kept, { from, to }] });
  }
  return saved;
});
