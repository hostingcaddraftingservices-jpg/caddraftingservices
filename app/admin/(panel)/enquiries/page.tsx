import EnquiryInbox from "@/components/admin/EnquiryInbox";
import MailStatus from "@/components/admin/MailStatus";
import { requireAdmin } from "@/lib/admin-page";
import { listRows } from "@/lib/cms/store";
import { leadEmail, mailReady } from "@/lib/mail";

export default async function EnquiriesPage() {
  await requireAdmin();
  return (
    <>
      <MailStatus ready={mailReady} to={leadEmail} />
      <EnquiryInbox initial={await listRows("enquiries", "admin")} />
    </>
  );
}
