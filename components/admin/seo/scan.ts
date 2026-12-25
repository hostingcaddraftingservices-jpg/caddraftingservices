/** What a visitor really gets at one address of this website. */
export type Scan = { ok: boolean; status: number; h1: number; words: number; images: { src: string; alt: string }[]; links: string[]; /** Links inside the text, without menu, breadcrumb, and footer */ contentLinks: string[]; /** The page text in lower case */ text: string };

/** The original address of an image that next/image has resized. */
const originalSrc = (src: string) => {
  const url = new URL(src, window.location.origin);
  return url.pathname === "/_next/image" ? (url.searchParams.get("url") ?? src) : src;
};

export async function scanPage(path: string): Promise<Scan> {
  const empty = { h1: 0, words: 0, images: [], links: [], contentLinks: [], text: "" };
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
  const contentLinks = new Set<string>();
  doc.querySelectorAll("a[href]").forEach((a) => {
    const url = new URL(a.getAttribute("href")!, window.location.origin + path);
    if (url.origin !== window.location.origin) return;
    const address = url.pathname.replace(/(.)\/$/, "$1");
    links.add(address);
    if (main.contains(a) && !a.closest("header, footer, nav")) contentLinks.add(address);
  });
  const h1 = main.querySelectorAll("h1").length;
  main.querySelectorAll("script, style, noscript, header, footer, nav").forEach((e) => e.remove());
  const text = (main.textContent ?? "").replace(/\s+/g, " ").trim();
  return {
    ok: true,
    status: response.status,
    h1,
    words: text ? text.split(" ").length : 0,
    images: [...images].map(([src, alt]) => ({ src, alt })),
    links: [...links],
    contentLinks: [...contentLinks],
    text: text.toLowerCase(),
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
