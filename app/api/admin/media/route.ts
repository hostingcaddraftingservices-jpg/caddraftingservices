import { adminRoute } from "@/lib/api";
import { logEvent } from "@/lib/cms/activity";
 import { deleteMedia, listMedia, saveMedia } from "@/lib/cms/media";
import { StoreError } from "@/lib/cms/store";

const MAX_SIZE = 15 * 1024 * 1024;

export const GET = adminRoute(async () => listMedia());

export const POST = adminRoute(async (request) => {
  const file = (await request.formData()).get("file");
  if (!(file instanceof File)) throw new StoreError("Choose an image first.", 400);
  if (file.size > MAX_SIZE) throw new StoreError("The image is larger than 15 MB.", 400);
  const saved = await saveMedia(file);
  await logEvent("upload", saved.name);
  return saved;
});

export const DELETE = adminRoute(async (request) => {
  const name = request.nextUrl.searchParams.get("name") ?? "";
  await deleteMedia(name);
  await logEvent("delete-image", name);
}, { role: "master" });
