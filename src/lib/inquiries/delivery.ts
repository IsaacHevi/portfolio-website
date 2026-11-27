import "server-only";

import { site } from "@/config/site";
import { appsScriptConfig, sendViaAppsScript } from "./apps-script";
import { validEmail, type Inquiry } from "./schema";

const token = process.env.RESEND_API_KEY?.trim();
const sender = process.env.INQUIRY_FROM_EMAIL?.trim();
const recipient = process.env.INQUIRY_TO_EMAIL?.trim() || site.email;
const resend = token && sender && validEmail(sender) && validEmail(recipient)
  ? { token, sender, recipient }
  : undefined;

const requestedProvider = process.env.INQUIRY_PROVIDER?.trim() || "resend";
const script = requestedProvider === "apps-script" ? appsScriptConfig() : undefined;

export const inquiryProvider = script ? "apps-script" : requestedProvider === "resend" && resend ? "resend" : undefined;
export const inquiryAvailable = Boolean(inquiryProvider);

function messageText(inquiry: Inquiry, serviceLabel: string) {
  return [
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Service: ${serviceLabel}`,
    ...(inquiry.company ? [`Company: ${inquiry.company}`] : []),
    ...(inquiry.url ? [`Website/application: ${inquiry.url}`] : []),
    ...(inquiry.budget ? [`Estimated budget: ${inquiry.budget}`] : []),
    ...(inquiry.timeline ? [`Desired timeline: ${inquiry.timeline}`] : []),
    "",
    inquiry.description,
  ].join("\n");
}

export async function sendInquiry(inquiry: Inquiry, serviceLabel: string, requestId: string) {
  const subject = `Portfolio inquiry · ${serviceLabel}`;
  const text = messageText(inquiry, serviceLabel);

  try {
    if (script) return await sendViaAppsScript(script, { requestId, replyTo: inquiry.email, subject, text });
    if (inquiryProvider !== "resend" || !resend) return false;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resend.token}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `portfolio-inquiry/${requestId}`,
      },
      body: JSON.stringify({
        from: `${site.name} <${resend.sender}>`,
        to: [resend.recipient],
        reply_to: inquiry.email,
        subject,
        text,
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error("Inquiry provider rejected a request", { status: response.status });
      await response.body?.cancel();
      return false;
    }
    const result: unknown = await response.json();
    return Boolean(result && typeof result === "object" && "id" in result &&
      typeof result.id === "string" && result.id);
  } catch {
    console.error("Inquiry provider request did not complete");
    return false;
  }
}
