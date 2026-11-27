import { StructuredData } from "@/components/ui/structured-data";
import { site } from "@/config/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { PortfolioHome } from "@/components/home/portfolio-home";
import { getPortfolioProjects, getPortfolioTestimonials } from "@/config/portfolio-preview";

export const metadata = pageMetadata({ description: site.positioning, path: "/" });

export default async function HomePage() {
  const [projects, testimonials] = await Promise.all([getPortfolioProjects(), getPortfolioTestimonials()]);

  return (
    <>
      <StructuredData data={{
        "@graph": [
          {
            "@type": "Person",
            "@id": absoluteUrl("/#isaac-hevi"),
            name: site.name,
            jobTitle: site.title,
            url: absoluteUrl("/about"),
            ...(site.socials.length ? { sameAs: site.socials.map(({ href }) => href) } : {}),
          },
          {
            "@type": "WebSite",
            name: site.name,
            description: site.positioning,
            url: absoluteUrl("/"),
            publisher: { "@id": absoluteUrl("/#isaac-hevi") },
          },
        ],
      }} />
      <PortfolioHome projects={projects} testimonials={testimonials} />
    </>
  );
}
