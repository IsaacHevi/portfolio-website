import "server-only";
import { siteOrigin } from "@/config/origin";

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || request.headers.get("sec-fetch-site") === "cross-site") return false;

  try {
    const supplied = new URL(origin);
    return supplied.origin === siteOrigin || supplied.origin === new URL(request.url).origin ||
      (request.headers.get("sec-fetch-site") === "same-origin" && supplied.host === request.headers.get("host"));
  } catch {
    return false;
  }
}

export async function readJson(request: Request, maximumBytes: number): Promise<Record<string, unknown> | null> {
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json" ||
      Number(request.headers.get("content-length")) > maximumBytes || !request.body) return null;

  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let body = "";

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maximumBytes) {
        void reader.cancel().catch(() => {});
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
    const parsed: unknown = JSON.parse(body + decoder.decode());
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed as Record<string, unknown>
      : null;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}
