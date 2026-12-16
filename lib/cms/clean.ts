import "server-only";
import sanitizeHtml from "sanitize-html";

/** Keeps formatting from the editor and removes scripts, event handlers, and unknown embeds. */
export const cleanHtml = (html: string) =>
  sanitizeHtml(html, {
    allowedTags: [
      "p", "br", "hr", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "sub", "sup", "mark", "span", "a", "ul", "ol", "li",
      "blockquote", "pre", "code", "img", "figure", "figcaption", "table", "thead", "tbody", "tr", "th", "td", "colgroup", "col", "div", "iframe",
    ],
    allowedAttributes: {
      "*": ["style"],
      a: ["href", "target", "rel", "title"],
      img: ["src", "alt", "title", "width", "height"],
      iframe: ["src", "width", "height", "allowfullscreen"],
      td: ["colspan", "rowspan", "colwidth"],
      th: ["colspan", "rowspan", "colwidth"],
      ol: ["start"],
      div: ["data-youtube-video"],
    },
    allowedStyles: {
      "*": {
        "text-align": [/^(left|right|center|justify)$/],
        color: [/^#[0-9a-f]{3,8}$/i, /^rgb\(/],
        "background-color": [/^#[0-9a-f]{3,8}$/i, /^rgb\(/],
        "font-size": [/^\d+(\.\d+)?(px|rem|em)$/],
        "line-height": [/^[\d.]+$/],
        "min-width": [/^\d+px$/],
        width: [/^\d+(px|%)$/],
      },
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com"],
    transformTags: {
      h1: "h2",
      a: (tagName, attribs) => ({ tagName, attribs: attribs.target === "_blank" ? { ...attribs, rel: "noopener noreferrer" } : attribs }),
    },
  });

export const readingTime = (html: string) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200));

/** Only site paths, web addresses, and mail or phone links are accepted as links and image addresses. */
export const isSafeUrl = (value: string) => value === "" || /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i.test(value);

/** Walks through saved settings: cleans rich text ("html" and "endHtml" fields) and rejects unsafe links. */
export function cleanContent(value: unknown, key = ""): unknown {
  if (typeof value === "string") {
    if (key === "html" || key === "endHtml") return cleanHtml(value);
    if (/^(href|image|logo|src|to|before|cover|ogImage)$/.test(key) && !isSafeUrl(value.trim())) return "";
    return value.slice(0, 20000);
  }
  if (Array.isArray(value)) return value.slice(0, 500).map((item) => cleanContent(item, key));
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cleanContent(v, k)]));
  return value;
}
