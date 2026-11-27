import { projectPath, publishedProjects } from "@/content/projects";
import { servicePath, services } from "@/content/services";
import { analyticsConfig } from "@/lib/analytics/config";
import { readJson, sameOrigin } from "@/lib/server/http";
import { createRateLimit } from "@/lib/server/rate-limit";

const allowedServices = new Set<string>(services.map(({ slug }) => servicePath(slug)));
const allowedProjects = new Set<string>(publishedProjects.map(({ slug }) => projectPath(slug)));
const publicPages = new Set(["/", "/services", "/about", "/contact", "/privacy", ...allowedServices, ...allowedProjects]);
if (allowedProjects.size) publicPages.add("/projects");

const allowEvent = createRateLimit(60_000, 300);

export async function POST(request: Request) {
  const config = analyticsConfig;
  if (!config) return new Response(null, { status: 404 });
  if (!sameOrigin(request)) return new Response(null, { status: 403 });
  if (request.headers.get("sec-gpc") === "1" || request.headers.get("dnt") === "1") return new Response(null, { status: 204 });

  const data = await readJson(request, 1024);
  const path = data?.path;
  const event = data?.event;

  if (typeof path !== "string" || !(
    (event === "service_page_visit" && allowedServices.has(path)) ||
    (event === "case_study_visit" && allowedProjects.has(path)) ||
    (event === "contact_cta_click" && publicPages.has(path)) ||
    (event === "inquiry_success" && path === "/contact")
  )) return new Response(null, { status: 400 });
  if (!allowEvent()) return new Response(null, { status: 429 });

  try {
    const result = await fetch(config.endpoint, {
      method: "POST",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(2000),
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
      },
      body: JSON.stringify({
        type: "event",
        payload: { website: config.website, hostname: config.hostname, url: path, name: event },
      }),
    });
    await result.body?.cancel();
    return new Response(null, { status: result.ok ? 204 : 502 });
  } catch {
    return new Response(null, { status: 502 });
  }
}
