/** What a visitor really gets at one address of this website. */
export type Scan = { ok: boolean; status: number; h1: number; words: number; images: { src: string; alt: string }[]; links: string[] };

/** The original address of an image that next/image has resized. */
const originalSrc = (src: string) => {
  const url = new URL(src, window.location.origin);
  return url.pathname === "/_next/image" ? (url.searchParams.get("url") ?? src) : src;
};

export async function scanPage(path: string): Promise<Scan> {
  const empty = { h1: 0, words: 0, images: [], links: [] };
  let response: Response;
  try {
    response = await fetch(path, { cache: "no-store" });
  } catch {
    return { ok: false, status: 0, ...empty };
  }
  if (!response.ok) return { ok: false, status: response.status, ...empty };
  const doc = new DOMParser().parseFromString(await response.text(), "text/html");
  const main = doc.querySelector("main") ?? doc.body;

  const images = new Map<string, string>();
  main.querySelectorAll("img[src]").forEach((img) => {
    const src = originalSrc(img.getAttribute("src")!);
    if (src.startsWith("data:")) return;
    // The same picture can be used twice. One description is enough.
    images.set(src, images.get(src) || (img.getAttribute("alt") ?? ""));
  });
  const links = new Set<string>();
  doc.querySelectorAll("a[href]").forEach((a) => {
    const url = new URL(a.getAttribute("href")!, window.location.origin + path);
    if (url.origin === window.location.origin) links.add(url.pathname.replace(/(.)\/$/, "$1"));
  });
  const h1 = main.querySelectorAll("h1").length;
  main.querySelectorAll("script, style, noscript").forEach((e) => e.remove());
  return {
    ok: true,
    status: response.status,
    h1,
    words: (main.textContent ?? "").split(/\s+/).filter(Boolean).length,
    images: [...images].map(([src, alt]) => ({ src, alt })),
    links: [...links],
  };
}

/** Runs a task for every item, a few at a time. */
export async function inBatches<T>(items: T[], task: (item: T) => Promise<void>, size = 4) {
  const waiting = [...items];
  await Promise.all(
    Array.from({ length: size }, async () => {
      for (let item = waiting.shift(); item !== undefined; item = waiting.shift()) await task(item);
    }),
  );
}
