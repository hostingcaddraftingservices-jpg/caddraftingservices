import { adminRoute } from "@/lib/api";
import { StoreError } from "@/lib/cms/store";
import { leadEmail, mailReady, sendTestMail } from "@/lib/mail";

export const maxDuration = 30;

export const POST = adminRoute(async () => {
  if (!mailReady) throw new StoreError("Add SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS first.", 503);
  try {
    await sendTestMail();
  } catch (error) {
    throw new StoreError(`The email was not sent: ${error instanceof Error ? error.message : "unknown reason"}`, 502);
  }
  return { to: leadEmail };
}, { role: "master" });
