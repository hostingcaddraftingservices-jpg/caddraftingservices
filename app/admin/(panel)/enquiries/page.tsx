import EnquiryInbox from "@/components/admin/EnquiryInbox";
import { requireAdmin } from "@/lib/admin-page";
import { listRows } from "@/lib/cms/store";

export default async function EnquiriesPage() {
  await requireAdmin();
  return <EnquiryInbox initial={await listRows("enquiries", "admin")} />;
}
