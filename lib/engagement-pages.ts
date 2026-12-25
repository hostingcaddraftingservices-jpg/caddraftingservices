/* The addresses of the engagement pages. The texts are edited in Admin > Engagement Models. */

/** Name of the page in the settings, and its fixed address. */
export const engagementPages = [
  { key: "cadTeams", slug: "dedicated-cad-teams" },
  { key: "bimTeams", slug: "dedicated-bim-teams" },
  { key: "projectBased", slug: "project-based" },
  { key: "hourlyBased", slug: "hourly-based" },
] as const;

export const engagementUrl = (slug: string) => `/engagement-models/${slug}`;
