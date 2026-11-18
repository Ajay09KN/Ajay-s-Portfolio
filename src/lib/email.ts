import { escapeHtml } from "@/lib/validations";

/* Optional e-mail notification through Resend's REST API.
 * Uses fetch directly (no extra dependency). The API key is only ever read
 * on the server. Returns an honest status — never claims success on failure. */

export type EmailStatus = "sent" | "skipped" | "failed";

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_EMAIL?.trim());
}

interface Notification {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactNotification(n: Notification): Promise<EmailStatus> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_EMAIL?.trim();

  if (!apiKey || !to) return "skipped";

  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "AJAYVERSE <onboarding@resend.dev>";

  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;border:3px solid #050505;">
    <div style="background:#E62429;color:#fff;padding:14px 20px;font-weight:800;letter-spacing:2px;">AJAYVERSE · NEW MESSAGE</div>
    <div style="padding:20px;color:#050505;">
      <p style="margin:0 0 6px;"><strong>From:</strong> ${escapeHtml(n.name)} &lt;${escapeHtml(n.email)}&gt;</p>
      <p style="margin:0 0 16px;"><strong>Subject:</strong> ${escapeHtml(n.subject)}</p>
      <div style="white-space:pre-wrap;line-height:1.55;border-left:4px solid #0878D1;padding-left:14px;">${escapeHtml(n.message)}</div>
    </div>
  </div>`;

  const text = `New AJAYVERSE message\n\nFrom: ${n.name} <${n.email}>\nSubject: ${n.subject}\n\n${n.message}\n`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: n.email,
        subject: `[AJAYVERSE] ${n.subject}`.slice(0, 200),
        html,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      // Log the provider's reason server-side only; it is never sent to the browser.
      console.error(`[contact] Resend rejected the email (HTTP ${res.status}):`, (await res.text()).slice(0, 300));
      return "failed";
    }
    return "sent";
  } catch (err) {
    console.error("[contact] Resend request failed:", err instanceof Error ? err.message : err);
    return "failed";
  }
}
