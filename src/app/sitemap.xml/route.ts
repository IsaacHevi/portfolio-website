import { siteIndexable } from "@/config/origin";
import { projectPath, publishedProjects } from "@/content/projects";
import { servicePath, services } from "@/content/services";
import { absoluteUrl } from "@/lib/seo";

export function GET() {
  if (!siteIndexable) return new Response(null, { status: 404 });
  const paths = ["/", "/services", "/about", "/contact", "/privacy", ...services.map(({ slug }) => servicePath(slug))];

  if (publishedProjects.length) {
    paths.push("/projects", ...publishedProjects.map(({ slug }) => projectPath(slug)));
  }

  const entries = paths.map((path) => {
    const url = absoluteUrl(path)?.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    return `  <url><loc>${url}</loc></url>`;
  });

  return new Response(
    ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, "</urlset>"].join("\n"),
    { headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    } },
  );
}
