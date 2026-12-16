import { adminRoute } from "@/lib/api";
import { deleteRow, getRow, StoreError } from "@/lib/cms/store";

type Params = { table: string; id: string };

export const GET = adminRoute<Params>(async (_request, { table, id }) => {
  if (table !== "posts" && table !== "services") throw new StoreError("Not found.", 404);
  const row = await getRow(table, "id", id, "admin");
  if (!row) throw new StoreError("Not found.", 404);
  return row;
});

export const DELETE = adminRoute<Params>(async (_request, { table, id }) => {
  if (table !== "posts" && table !== "services" && table !== "enquiries") throw new StoreError("Not found.", 404);
  await deleteRow(table, id);
});
