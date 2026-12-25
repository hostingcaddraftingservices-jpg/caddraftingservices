/* Where a visitor came from. It is kept in the memory of the open page only: no cookie and nothing stored in the browser. */

export type LeadSource = { landing: string; referrer: string; source: string; medium: string; campaign: string; ad: boolean };

let visit: LeadSource | null = null;

/** The header calls this on the first page of a visit. */
export function rememberVisit() {
  if (visit) return;
  const query = new URLSearchParams(window.location.search);
  const get = (key: string) => (query.get(key) ?? "").slice(0, 100);
  let referrer = "";
  try {
    const host = new URL(document.referrer).hostname;
    if (host !== window.location.hostname) referrer = host.slice(0, 100);
  } catch {}
  visit = { landing: window.location.pathname.slice(0, 300), referrer, source: get("utm_source"), medium: get("utm_medium"), campaign: get("utm_campaign"), ad: query.has("gclid") || query.has("msclkid") };
}

export const leadSource = () => visit ?? undefined;

/** Turns the details into one name for the report. */
export function channelOf(s: Partial<LeadSource> | null | undefined) {
  if (!s?.landing) return "Not recorded";
  const from = `${s.source ?? ""} ${s.referrer ?? ""}`.toLowerCase();
  const medium = (s.medium ?? "").toLowerCase();
  if (s.ad || /^(cpc|ppc|paid|ads?|display)/.test(medium)) return "Paid ads";
  if (medium === "email" || /newsletter|mail\./.test(from)) return "Email";
  if (/chatgpt|openai|perplexity|gemini\.google|copilot|claude\.ai/.test(from)) return "AI assistants";
  if (/linkedin|lnkd\.in|facebook|fb\.|instagram|youtube|youtu\.be|twitter|\bx\.com|\bt\.co\b|pinterest|reddit/.test(from)) return "Social media";
  if (/google\.|bing\.|yahoo\.|duckduckgo|ecosia|baidu|yandex/.test(from) || medium === "organic") return "Organic search";
  if (from.trim()) return "Other websites";
  return "Direct";
}
