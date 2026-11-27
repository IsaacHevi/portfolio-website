import "server-only";
import { siteOrigin } from "@/config/origin";

function analyticsConfiguration() {
  const website = process.env.UMAMI_WEBSITE_ID?.trim();
  const address = process.env.UMAMI_URL?.trim();
  if (process.env.ANALYTICS_ENABLED !== "true" || !siteOrigin || !address ||
      !website || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/iu.test(website)) return undefined;

  try {
    const url = new URL(address);
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) return undefined;
    return { website, endpoint: new URL(`${url.pathname.replace(/\/$/u, "")}/api/send`, url.origin), hostname: new URL(siteOrigin).hostname };
  } catch {
    return undefined;
  }
}

export const analyticsConfig = analyticsConfiguration();
