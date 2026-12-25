/* Who may do what in the admin panel. The database rules in admin-users-logs-query.txt say the same. */

export type Role = "master" | "marketing";

export const roles: { id: Role; name: string; note: string }[] = [
  { id: "master", name: "Master admin", note: "Everything, plus users and the activity log." },
  { id: "marketing", name: "SEO / Marketing admin", note: "Service pages, home, about, contact, and pricing page, blog, news, images, SEO tools, and enquiries. No deleting, menu, or company details." },
];
export const roleName = (role: string) => roles.find((r) => r.id === role)?.name ?? role;

/** Settings that only a master admin changes. */
export const masterContent = ["menu", "site", "privacy"];
/** Admin pages that only a master admin opens. */
export const masterPages = ["/admin/users", "/admin/logs", ...masterContent.map((key) => `/admin/content/${key}`)];
