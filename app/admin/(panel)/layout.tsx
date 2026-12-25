import { redirect } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import { getAdmin } from "@/lib/auth";
import { getSite } from "@/lib/cms";
import { listRows } from "@/lib/cms/store";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await getAdmin();
  if (!admin.ok) redirect("/admin/login");
  const [site, enquiries] = await Promise.all([getSite(), listRows("enquiries", "admin")]);
  return (
    <AdminShell email={admin.email} role={admin.role} local={admin.local} logo={site.logo} newEnquiries={enquiries.filter((e) => e.status === "new").length}>
      {children}
    </AdminShell>
  );
}
