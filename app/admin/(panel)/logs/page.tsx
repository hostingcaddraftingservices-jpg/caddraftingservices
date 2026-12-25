import ActivityLog from "@/components/admin/ActivityLog";
import { requireAdmin } from "@/lib/admin-page";
import { listLogs, listUsers, PAGE_SIZE } from "@/lib/cms/activity";

type Search = Record<string, string | string[] | undefined>;

export default async function LogsPage({ searchParams }: { searchParams: Promise<Search> }) {
  await requireAdmin("master");
  const search = await searchParams;
  const get = (name: string) => (typeof search[name] === "string" ? (search[name] as string).slice(0, 200) : "");
  const filter = { user: get("user"), area: get("area"), action: get("action"), q: get("q").trim(), from: get("from"), to: get("to"), page: Math.max(1, Math.trunc(Number(get("page"))) || 1) };
  const [{ logs, total, error }, { users }] = await Promise.all([listLogs(filter), listUsers()]);
  return <ActivityLog logs={logs} total={total} pageSize={PAGE_SIZE} error={error} filter={filter} emails={users.map((u) => u.email).filter(Boolean)} />;
}
