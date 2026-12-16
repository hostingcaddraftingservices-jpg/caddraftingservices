import "server-only";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { StoreError } from "@/lib/cms/store";
import { adminClient, supabaseReady } from "@/lib/supabase";

export type MediaFile = { name: string; url: string; size: number; created_at: string };

const folder = path.join(process.cwd(), "public", "uploads");
const isImageName = (name: string) => /^[a-z0-9-]+\.webp$/.test(name);

export async function listMedia(): Promise<MediaFile[]> {
  if (supabaseReady) {
    const bucket = (await adminClient()).storage.from("media");
    const { data, error } = await bucket.list("", { limit: 1000, sortBy: { column: "created_at", order: "desc" } });
    if (error) throw new StoreError(`Storage error: ${error.message}`);
    return data
      .filter((f) => isImageName(f.name))
      .map((f) => ({ name: f.name, url: bucket.getPublicUrl(f.name).data.publicUrl, size: f.metadata?.size ?? 0, created_at: f.created_at ?? "" }));
  }
  const names = (await fs.readdir(folder).catch(() => [])).filter(isImageName);
  const files = await Promise.all(
    names.map(async (name) => {
      const info = await fs.stat(path.join(folder, name));
      return { name, url: `/uploads/${name}`, size: info.size, created_at: info.mtime.toISOString() };
    }),
  );
  return files.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/** Every upload is re-encoded as WebP, so only real images are stored, at a sensible size. */
export async function saveMedia(upload: File): Promise<MediaFile> {
  let image: Buffer;
  try {
    image = await sharp(Buffer.from(await upload.arrayBuffer()), { limitInputPixels: 80_000_000 })
      .rotate()
      .resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 84 })
      .toBuffer();
  } catch {
    throw new StoreError("This file is not an image that can be used. Upload a JPG, PNG, WebP, AVIF, or GIF.", 400);
  }
  const base = upload.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "image";
  const name = `${base}-${randomUUID().slice(0, 8)}.webp`;
  const saved = { name, size: image.length, created_at: new Date().toISOString() };

  if (supabaseReady) {
    const bucket = (await adminClient()).storage.from("media");
    const { error } = await bucket.upload(name, image, { contentType: "image/webp", cacheControl: "31536000" });
    if (error) throw new StoreError(`Storage error: ${error.message}`);
    return { ...saved, url: bucket.getPublicUrl(name).data.publicUrl };
  }
  await fs.mkdir(folder, { recursive: true });
  await fs.writeFile(path.join(folder, name), image);
  return { ...saved, url: `/uploads/${name}` };
}

export async function deleteMedia(name: string) {
  if (!isImageName(name)) throw new StoreError("Not found.", 404);
  if (supabaseReady) {
    const { error } = await (await adminClient()).storage.from("media").remove([name]);
    if (error) throw new StoreError(`Storage error: ${error.message}`);
    return;
  }
  await fs.rm(path.join(folder, name), { force: true });
}
