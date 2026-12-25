import "server-only";
import nodemailer from "nodemailer";
import { getContent, getSite } from "@/lib/cms";
import type { Enquiry } from "@/lib/cms/types";
import { channelOf } from "@/lib/lead-source";
import { SITE_URL } from "@/lib/seo";

/* Emails after an enquiry. The mailbox is set in .env.local and in Vercel: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_EMAIL. */

const { SMTP_HOST = "", SMTP_PORT = "465", SMTP_USER = "", SMTP_PASS = "", LEAD_EMAIL = "", MAIL_FROM = "" } = process.env;
export const mailReady = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS);
/** Who is told about a new lead. Several addresses are separated by commas. */
export const leadEmail = LEAD_EMAIL || SMTP_USER;

const transport = () =>
  nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    requireTLS: Number(SMTP_PORT) !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  });

const safe = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();
const paragraphs = (value: string) => value.split(/\n{2,}/).map((p) => `<p style="margin:0 0 16px">${safe(p.trim()).replace(/\n/g, "<br>")}</p>`).join("");

/** One simple frame for both emails. Tables and inline styles, because mail programs need them. */
const frame = (company: string, title: string, body: string, footer: string) => `<!DOCTYPE html>
<html lang="en"><body style="margin:0;padding:24px 12px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="background:#d2042d;padding:20px 32px;color:#ffffff;font-size:18px;font-weight:bold">${safe(company)}</td></tr>
<tr><td style="padding:32px;font-size:16px;line-height:1.6"><h1 style="margin:0 0 20px;font-size:24px;line-height:1.3">${safe(title)}</h1>${body}</td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid #e2e8f0;font-size:13px;line-height:1.6;color:#475569">${footer}</td></tr>
</table></td></tr></table></body></html>`;

type Lead = Omit<Enquiry, "id" | "status" | "created_at">;

/** The name goes to an address that anybody can type in, so links and odd text are left out. */
const greeting = (name: string) => {
  const first = oneLine(name).split(" ")[0];
  return /^[\p{L}'’-]{2,30}$/u.test(first) ? `Hello ${first},` : "Hello,";
};

export async function sendThankYou(lead: Lead) {
  const [site, contact] = await Promise.all([getSite(), getContent("contact")]);
  const hello = greeting(lead.name);
  await transport().sendMail({
    from: MAIL_FROM || { name: site.name, address: SMTP_USER },
    replyTo: site.email,
    to: { name: "", address: lead.email },
    subject: oneLine(contact.replySubject),
    text: `${hello}\n\n${contact.replyText}\n\n${site.name}\n${site.phone}${/localhost/.test(SITE_URL) ? "" : `\n${SITE_URL}`}`,
    html: frame(site.name, contact.replySubject, `<p style="margin:0 0 16px">${safe(hello)}</p>${paragraphs(contact.replyText)}`, `${safe(site.name)}<br>${safe(site.phone)}<br>${/localhost/.test(SITE_URL) ? "" : `<a href="${SITE_URL}" style="color:#90000a">${safe(SITE_URL.replace(/^https?:\/\//, ""))}</a><br>`}You receive this email because this address was entered in the form on our website.`),
    headers: { "Auto-Submitted": "auto-replied" },
  });
}

export async function sendLeadNotice(lead: Lead) {
  const site = await getSite();
  const rows = ([["Name", lead.name], ["Email", lead.email], ["Phone", lead.phone], ["Company", lead.company], ["Project scope", lead.service], ["Sent from page", lead.page], ["Came from", lead.source ? [channelOf(lead.source), lead.source.referrer || lead.source.source].filter(Boolean).join(", ") : ""]] as const).filter(([, value]) => value);
  const link = `${SITE_URL}/admin/enquiries`;
  // A link to localhost makes mail programs suspicious, so it is left out on your own computer.
  const online = !/localhost|127\.0\.0\.1/.test(SITE_URL);
  await transport().sendMail({
    from: MAIL_FROM || { name: site.name, address: SMTP_USER },
    to: leadEmail,
    // "Reply" in the mail program answers the customer.
    replyTo: { name: oneLine(lead.name), address: lead.email },
    subject: oneLine(`New enquiry: ${lead.name}${lead.service ? `, ${lead.service}` : ""}`).slice(0, 180),
    text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${lead.message}${online ? `\n\nOpen in the admin panel: ${link}` : ""}`,
    html: frame(site.name, "New enquiry from the website", `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px">${rows.map(([k, v]) => `<tr><td style="padding:8px 12px 8px 0;border-bottom:1px solid #e2e8f0;color:#475569;width:130px;vertical-align:top">${k}</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-weight:bold;word-break:break-word">${safe(v)}</td></tr>`).join("")}</table><div style="background:#f1f5f9;border-radius:12px;padding:16px 20px;margin-bottom:24px;white-space:pre-line;word-break:break-word">${safe(lead.message)}</div>${online ? `<a href="${link}" style="display:inline-block;background:#d2042d;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 24px;border-radius:999px">Open in the admin panel</a>` : ""}`, "Reply to this email to answer the customer directly."),
  });
}

/** Runs after the visitor has got an answer. The lead is saved already, so a mail problem never loses it. */
export async function sendEnquiryMails(lead: Lead) {
  if (!mailReady) return console.warn("[enquiry] No email sent: the SMTP settings are missing.");
  const results = await Promise.allSettled([sendLeadNotice(lead), sendThankYou(lead)]);
  results.forEach((r, i) => {
    const what = i === 0 ? "Lead email to the admin" : "Thank-you email to the visitor";
    if (r.status === "fulfilled") console.log(`[enquiry] ${what}: sent`);
    else console.error(`[enquiry] ${what}: failed.`, r.reason instanceof Error ? r.reason.message : r.reason);
  });
}

/** Sends one test message to the lead address, for the button in Admin > Enquiries. */
export async function sendTestMail() {
  const site = await getSite();
  await transport().sendMail({
    from: MAIL_FROM || { name: site.name, address: SMTP_USER },
    to: leadEmail,
    subject: "Test email from your website",
    text: "The email settings work. New enquiries will arrive at this address.",
  });
}
