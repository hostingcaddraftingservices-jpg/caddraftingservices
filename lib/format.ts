/** "November 16, 2026". The time zone is fixed so server and browser show the same day. */
export const formatDate = (iso: string | null) =>
  iso ? new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso)) : "";
