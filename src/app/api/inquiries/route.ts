import { createHmac, randomBytes } from "node:crypto";
import { inquiryAvailable, sendInquiry } from "@/lib/inquiries/delivery";
import { inquiryOptions } from "@/lib/inquiries/options";
import { validateInquiry } from "@/lib/inquiries/schema";
import { readJson, sameOrigin } from "@/lib/server/http";
import { createRateLimit } from "@/lib/server/rate-limit";

const windowMs = 10 * 60 * 1000;
const allowRequest = createRateLimit(windowMs, 40);
const windowSalt = randomBytes(32);
const byEmail = new Map<string, { expires: number; ids: Set<string> }>();
const requestIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu;

function allowEmail(email: string, requestId: string) {
  const now = Date.now();
  for (const [key, entry] of byEmail) {
    if (entry.expires <= now) byEmail.delete(key);
  }
  const key = createHmac("sha256", windowSalt).update(email.toLowerCase()).digest("hex");
  const entry = byEmail.get(key);
  if (!entry) {
    byEmail.set(key, { expires: now + windowMs, ids: new Set([requestId]) });
    return true;
  }
  if (entry.ids.has(requestId)) return true;
  if (entry.ids.size >= 4) return false;
  entry.ids.add(requestId);
  return true;
}

function reply(status: number, data: object) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (!inquiryAvailable) return reply(503, { message: "The inquiry form is temporarily unavailable." });
  if (!sameOrigin(request)) return reply(403, { message: "Open the contact page again before submitting." });

  const body = await readJson(request, 24 * 1024);
  if (!body || typeof body.requestId !== "string" || !requestIdPattern.test(body.requestId) ||
      body.websiteConfirmation !== "") {
    return reply(400, { message: "The request could not be verified. Check your details and try again." });
  }

  const { values, errors } = validateInquiry(body.fields, inquiryOptions.map(({ value }) => value));
  const service = inquiryOptions.find(({ value }) => value === values.service);
  if (!service || Object.keys(errors).length) {
    return reply(422, { message: "Review the fields below and try again.", errors });
  }
  if (!allowRequest() || !allowEmail(values.email, body.requestId)) {
    return reply(429, { message: "Too many attempts. Wait a few minutes or use direct email if available." });
  }

  const accepted = await sendInquiry(values, service.label, body.requestId);
  if (!accepted) {
    return reply(503, { message: "I couldn’t confirm your submission. Your entries are still here. Try again shortly." });
  }
  return reply(200, { ok: true });
}
