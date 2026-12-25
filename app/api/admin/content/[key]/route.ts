import { adminRoute, masterOnly } from "@/lib/api";
import { getContent } from "@/lib/cms";
import { cleanContent } from "@/lib/cms/clean";
import { defaultContent } from "@/lib/cms/defaults";
import { saveContent, StoreError } from "@/lib/cms/store";
import type { ContentKey } from "@/lib/cms/types";
import { masterContent } from "@/lib/roles";

const asKey = (key: string): ContentKey => {
  if (Object.hasOwn(defaultContent, key)) return key as ContentKey;
  throw new StoreError("Not found.", 404);
};

export const GET = adminRoute<{ key: string }>(async (_request, { key }) => getContent(asKey(key)));

export const POST = adminRoute<{ key: string }>(async (request, params, admin) => {
  const key = asKey(params.key);
  if (masterContent.includes(key) && admin.role !== "master") throw new StoreError(masterOnly, 403);
  const value: unknown = await request.json();
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new StoreError("The form could not be read.", 400);
  // Only the known fields of this section are stored.
  const known = Object.fromEntries(Object.entries(value).filter(([field]) => Object.hasOwn(defaultContent[key], field)));
  // Fields that the form does not show keep their value.
  await saveContent(key, { ...(await getContent(key)), ...(cleanContent(known) as object) });
});
