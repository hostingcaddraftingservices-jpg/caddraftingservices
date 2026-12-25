import UsersPanel from "@/components/admin/UsersPanel";
import { requireAdmin } from "@/lib/admin-page";
import { listUsers } from "@/lib/cms/activity";
import { canCreateLogins } from "@/lib/supabase";

export default async function UsersPage() {
  const admin = await requireAdmin("master");
  const { users, error } = await listUsers();
  return <UsersPanel users={users} error={error} me={admin.id} canCreateLogins={canCreateLogins} />;
}
