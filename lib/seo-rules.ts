/* SEO types and checks shared by the website and the admin panel. */

export const TITLE = { min: 30, max: 60 };
export const DESCRIPTION = { min: 80, max: 160 };

export const changeFrequencies = ["", "daily", "weekly", "monthly", "yearly"] as const;

/** Settings of one page that are stored apart from the page itself, under the key "seo:/page-address". */
export type SeoExtra = {
  /** Further keywords. For pages without their own database row, the first one is the main keyword. */
  keywords: string[];
  canonical: string;
  index: boolean;
  follow: boolean;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  autoSchema: boolean;
  schema: string;
  alts: { src: string; alt: string }[];
  inSitemap: boolean;
  /** 0 means "not set" */
  priority: number;
  changefreq: (typeof changeFrequencies)[number];
};

export const emptyExtra: SeoExtra = {
  keywords: [],
  canonical: "",
  index: true,
  follow: true,
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
  autoSchema: true,
  schema: "",
  alts: [],
  inSitemap: true,
  priority: 0,
  changefreq: "",
};

/** What the editor changes. The first keyword is the main one. */
export type PageSeo = SeoExtra & { title: string; description: string };

export type SeoPage = {
  /** Name under which the settings are saved. Never changes, so nothing gets lost. */
  path: string;
  /** The address that visitors open. */
  url: string;
  section: "Main pages" | "Services" | "Blog";
  label: string;
  live: boolean;
  edited: boolean;
  /** Used while a field is empty */
  defaults: { title: string; description: string; image: string };
  seo: PageSeo;
  /** Where the page text is edited */
  editHref: string;
};

export const titleOf = (p: SeoPage) => p.seo.title || p.defaults.title;
export const descriptionOf = (p: SeoPage) => p.seo.description || p.defaults.description;
export const inRange = (length: number, { min, max }: { min: number; max: number }) => length >= min && length <= max;

/** "fix" lowers the score more than "tip". */
export type Issue = { level: "fix" | "tip"; group: string; text: string };
export type Report = { page: SeoPage; issues: Issue[]; score: number };

export const scoreOf = (issues: Issue[]) => Math.max(0, 100 - issues.reduce((sum, i) => sum + (i.level === "fix" ? 15 : 5), 0));

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** Checks titles, descriptions, keywords, and images of all pages, and compares the pages with each other. */
export function checkPages(pages: SeoPage[]): Report[] {
  // Drafts and hidden pages are not on Google, so they cannot compete with other pages.
  const visible = pages.filter((p) => p.live && p.seo.index);
  return pages.map((page) => {
    const issues: Issue[] = [];
    const add = (level: Issue["level"], group: string, text: string) => issues.push({ level, group, text });
    if (!page.seo.index) return { page, issues, score: 100 };

    const title = titleOf(page);
    const description = descriptionOf(page);
    const keyword = page.seo.keywords[0] ?? "";
    const others = page.live ? visible.filter((p) => p.path !== page.path) : [];

    if (title.length < TITLE.min) add("fix", "Title too short", `Title has ${title.length} characters. Use at least ${TITLE.min}.`);
    if (title.length > TITLE.max) add("fix", "Title too long", `Title has ${title.length} characters. Google cuts it after about ${TITLE.max}.`);
    const twinTitle = others.find((p) => same(titleOf(p), title));
    if (twinTitle) add("fix", "Same title twice", `${twinTitle.url} has the same title.`);

    if (!description) add("fix", "No description", "Add a meta description.");
    else if (description.length < DESCRIPTION.min) add("fix", "Description too short", `Description has ${description.length} characters. Use at least ${DESCRIPTION.min}.`);
    else if (description.length > DESCRIPTION.max) add("fix", "Description too long", `Description has ${description.length} characters. Google cuts it after about ${DESCRIPTION.max}.`);
    const twinText = description && others.find((p) => same(descriptionOf(p), description));
    if (twinText) add("fix", "Same description twice", `${twinText.url} has the same description.`);

    if (!keyword) add("tip", "No main keyword", "Choose the main keyword of this page.");
    else {
      if (!title.toLowerCase().includes(keyword.toLowerCase())) add("tip", "Keyword missing in title", `“${keyword}” is not in the title.`);
      const rival = others.find((p) => same(p.seo.keywords[0] ?? "", keyword));
      if (rival) add("tip", "Same keyword twice", `${rival.url} has the same main keyword, so both pages compete.`);
    }
    if (!page.seo.ogImage && !page.defaults.image) add("tip", "No sharing image", "Add an image for social media.");
    return { page, issues, score: scoreOf(issues) };
  });
}

export const needsWork = (r: Report) => r.issues.some((i) => i.level === "fix");
export const editHref = (path: string) => `/admin/seo/edit?path=${encodeURIComponent(path)}`;
