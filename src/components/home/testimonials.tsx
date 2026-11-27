import { projectPath } from "@/content/projects";
import type { DisplayProject } from "@/content/project-types";
import type { DisplayTestimonial } from "@/content/testimonials";
import { getService, servicePath } from "@/content/services";
import { TextLink } from "@/components/ui/actions";
import { Container } from "@/components/ui/container";
import { EditorialImage } from "@/components/ui/editorial-image";
import { EditorialLabel, SectionHeading } from "@/components/ui/headings";
import { TestimonialQuote } from "./testimonial-quote";

export function Testimonials({
  entries, projects,
}: {
  entries: readonly DisplayTestimonial[];
  projects: readonly DisplayProject[];
}) {
  if (!entries.length) return null;

  const ordered = [...entries].sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
  const featured = ordered.find((entry) => entry.featured);
  const display = featured ? [featured, ...ordered.filter((entry) => entry !== featured)] : ordered;

  return (
    <section className="editorial-section testimonials" aria-labelledby="testimonials">
      <Container>
        <header className="editorial-section-header">
          <div>
            <EditorialLabel>Testimonials</EditorialLabel>
            <SectionHeading id="testimonials">What clients say</SectionHeading>
          </div>
          {display.some((entry) => entry.illustrative) && <p className="index-label">Illustrative samples</p>}
        </header>
        <div className="testimonial-list">
          {display.map((entry) => {
            const { id, clientName, role, company, country, quote, authorizedPhoto, projectSlug, profileUrl } = entry;
            const project = projects.find(({ slug }) => slug === projectSlug);
            const service = getService(entry.service);
            const byline = [role, company, country].filter(Boolean).join(" · ");

            return (
              <figure key={id} className={entry === featured ? "testimonial-featured" : undefined}>
                {entry.illustrative && <p className="index-label">Illustrative quote</p>}
                <TestimonialQuote quote={quote} />
                <figcaption>
                  {authorizedPhoto && <EditorialImage image={authorizedPhoto} sizes="48px" className="testimonial-photo" />}
                  {entry.illustrative && !authorizedPhoto && <span className="testimonial-placeholder" aria-hidden="true">{String(entry.order ?? "").padStart(2, "0")}</span>}
                  <div>
                    <strong>{profileUrl ? <a href={profileUrl} className="text-link">{clientName}</a> : clientName}</strong>
                    {byline && <p>{byline}</p>}
                    {(project || (service && entry.service)) && (
                      <p className="testimonial-links">
                        {service && entry.service && <TextLink href={servicePath(entry.service)}>{service.title}</TextLink>}
                        {project && <TextLink href={projectPath(project.slug)}>{project.title}</TextLink>}
                      </p>
                    )}
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
