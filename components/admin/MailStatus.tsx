"use client";

import { useState } from "react";
import { api, message } from "@/components/admin/api";
import { useIsMaster } from "@/components/admin/role";
import { quietBtn, useNotice } from "@/components/admin/ui";

/** Shows whether emails for new enquiries are set up, with a test button for the master admin. */
export default function MailStatus({ ready, to }: { ready: boolean; to: string }) {
  const notify = useNotice();
  const isMaster = useIsMaster();
  const [busy, setBusy] = useState(false);
  const test = async () => {
    setBusy(true);
    try {
      await api("mail-test", { method: "POST" });
      notify({ type: "success", text: `Test email sent to ${to}.` });
    } catch (error) {
      notify({ type: "error", text: message(error) });
    }
    setBusy(false);
  };
  return (
    <div className={`mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border px-5 py-4 ${ready ? "border-green-200 bg-green-50" : "border-amber-200 bg-amber-50"}`}>
      <p className="text-[15px]">
        {ready ? <><strong>Emails are on.</strong> New enquiries go to {to}, and the visitor gets a thank-you email.</> : <><strong>Emails are off.</strong> Enquiries are saved here, but nobody gets an email. Add the SMTP settings to turn it on.</>}
      </p>
      {ready && isMaster && <button type="button" onClick={test} disabled={busy} className={quietBtn}>{busy ? "Sending..." : "Send test email"}</button>}
    </div>
  );
}
