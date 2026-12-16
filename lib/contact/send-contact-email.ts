import nodemailer from "nodemailer";
import type { ContactPayload } from "@/lib/contact/validate-contact";
import { CONTACT_EMAIL } from "@/lib/site-data";

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildHtml(data: ContactPayload) {
  const lines = escapeHtml(data.message).split("\n");
  const bodyHtml = lines.map((line) => (line === "" ? "<br />" : `<p style="margin:0 0 8px">${line}</p>`)).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /></head>
<body style="margin:0;font-family:Inter,Segoe UI,sans-serif;background:#f4f6fb;padding:24px">
  <table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;border:1px solid #e5e7eb;overflow:hidden">
    <tr>
      <td style="padding:24px 28px;background:linear-gradient(90deg,#7c5cff,#22d3ee)">
        <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:rgba(255,255,255,0.9)">Mavren Technologies</p>
        <h1 style="margin:8px 0 0;font-size:20px;color:#ffffff">New contact form message</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px">
        <table role="presentation" width="100%" style="font-size:14px;color:#374151">
          <tr><td style="padding:0 0 12px;font-weight:600;width:88px;vertical-align:top">From</td><td style="padding:0 0 12px">${escapeHtml(data.name)} &lt;${escapeHtml(data.email)}&gt;</td></tr>
          <tr><td style="padding:0 0 12px;font-weight:600;vertical-align:top">Subject</td><td style="padding:0 0 12px">${escapeHtml(data.subject)}</td></tr>
        </table>
        <div style="margin-top:16px;padding-top:16px;border-top:1px solid #e5e7eb;color:#4b5563;font-size:14px;line-height:1.55">
          ${bodyHtml}
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 28px;background:#f9fafb;font-size:11px;color:#9ca3af">
        Sent via mavrentech.com contact form · Reply directly to the visitor using their email above.
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildText(data: ContactPayload) {
  return [
    "New contact form message — Mavren Technologies",
    "",
    `From: ${data.name} <${data.email}>`,
    `Subject: ${data.subject}`,
    "",
    data.message,
    "",
    "---",
    "Sent via mavrentech.com contact form",
  ].join("\n");
}

export type SendResult = { ok: true } | { ok: false; error: string; code: "config" | "send" };

export async function sendContactEmail(data: ContactPayload): Promise<SendResult> {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO || CONTACT_EMAIL;
  const from = process.env.SMTP_FROM || user;

  if (!host || !user || !pass || !from) {
    return {
      ok: false,
      code: "config",
      error: "Email is not configured on the server. Please contact us directly.",
    };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: `"Mavren Website" <${from}>`,
      to,
      replyTo: `"${data.name.replace(/"/g, "")}" <${data.email}>`,
      subject: `[Contact] ${data.subject}`,
      text: buildText(data),
      html: buildHtml(data),
    });
    return { ok: true };
  } catch (e) {
    console.error("[contact]", e);
    return {
      ok: false,
      code: "send",
      error: "We could not send your message. Please try again or email us directly.",
    };
  }
}