import "server-only";
import { createHmac } from "node:crypto";

export type AppsScriptConfig = { url: URL; secret: string };

export function appsScriptConfig(): AppsScriptConfig | undefined {
  const rawUrl = process.env.APPS_SCRIPT_INQUIRY_URL?.trim();
  const secret = process.env.APPS_SCRIPT_INQUIRY_SECRET?.trim();
  if (!rawUrl || !secret || secret.length < 32) return undefined;

  try {
    const url = new URL(rawUrl);
    if (url.origin === "https://script.google.com" && /^\/macros\/s\/[\w-]+\/exec$/u.test(url.pathname) &&
        !url.search && !url.hash && !url.username && !url.password) return { url, secret };
  } catch {
    return undefined;
  }
}

export async function sendViaAppsScript(
  config: AppsScriptConfig,
  message: { requestId: string; replyTo: string; subject: string; text: string },
) {
  const body = JSON.stringify({ ...message, issuedAt: Date.now() });
  const signature = createHmac("sha256", config.secret).update(body).digest("hex");
  const options = { cache: "no-store", redirect: "manual", signal: AbortSignal.timeout(12_000) } as const;

  let response = await fetch(config.url, {
    ...options,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ body, signature }),
  });

  if (response.status === 302 || response.status === 303) {
    const location = response.headers.get("location");
    await response.body?.cancel();
    if (!location) return false;

    const redirect = new URL(location);
    if (redirect.origin !== "https://script.googleusercontent.com" || redirect.username || redirect.password) return false;
    response = await fetch(redirect, options);
  }

  if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) {
    await response.body?.cancel();
    return false;
  }
  const result: unknown = await response.json();
  return Boolean(result && typeof result === "object" && "ok" in result && result.ok === true &&
    "requestId" in result && result.requestId === message.requestId);
}
