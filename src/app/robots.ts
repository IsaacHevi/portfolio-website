import type { MetadataRoute } from "next";
import { siteIndexable, siteOrigin } from "@/config/origin";

export default function robots(): MetadataRoute.Robots {
  return siteIndexable
    ? { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/portfolio-preview"] }, sitemap: `${siteOrigin}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
