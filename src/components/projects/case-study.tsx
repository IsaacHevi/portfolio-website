import { caseStudySections, type DisplayProject } from "@/content/project-types";
import { projectPath, relatedProjects } from "@/content/projects";
import { servicePath, type Service } from "@/content/services";
import { ServiceInquiry } from "@/components/services/service-inquiry";
import { TextLink } from "@/components/ui/actions";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { EditorialRow } from "@/components/ui/editorial-row";
import { StructuredData } from "@/components/ui/structured-data";
import { absoluteUrl, breadcrumbData } from "@/lib/seo";
import { PageIntroduction, SectionHeading } from "@/components/ui/headings";
import { CaseStudyBlockView, hasBlockContent } from "./case-study-block";
import { ProjectFigure, wideProjectImage } from "./project-figure";
import { ProjectShowcase } from "./project-showcase";

const resourceLabels = [
  ["demo", "Live demo"],
  ["repository", "Repository"],
  ["credits", "Open-source notice"],
] as const;

export function CaseStudy({
  project, service, previewRecommendations,
}: {
  project: DisplayProject;
  service: Service;
  previewRecommendations?: readonly DisplayProject[];
}) {
  const { caseStudy } = project;
  const illustrative = "illustrative" in project && project.illustrative;
  const recommendations = project.status === "published" ? relatedProjects(project) : previewRecommendations ?? [];
  const path = projectPath(project.slug);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "All Projects", href: "/projects" },
  ];
  const resources = resourceLabels.flatMap(([key, label]) => {
    const href = caseStudy.links?.[key];
    return href ? [{ label, href }] : [];
  });
  const stack = caseStudy.stack?.filter((technology) => technology.trim()) ?? [];

  return (
    <article>
      <Container className="detail-shell case-study">
        {project.status === "published" && <StructuredData data={{
          "@graph": [
            {
              "@type": "CreativeWork",
              name: project.title,
              description: caseStudy.summary,
              image: absoluteUrl(caseStudy.cover.src),
              url: absoluteUrl(path),
              about: { "@type": "Service", name: service.title, url: absoluteUrl(servicePath(service.slug)) },
            },
            breadcrumbData([...breadcrumbs, { label: project.title, href: path }]),
          ],
        }} />}
        <Breadcrumbs links={breadcrumbs} current={project.title} />
        <PageIntroduction label={service.title} title={project.title}>{caseStudy.summary}</PageIntroduction>
        {illustrative && (
          <div className="case-study-meta">
            <span className="index-label">Illustrative concept · In development</span>
          </div>
        )}
        <ProjectFigure image={caseStudy.cover} sizes={wideProjectImage} priority />
        <div className="editorial-rows case-study-sections">
          {caseStudySections.map(([key, title]) => {
            const blocks = caseStudy.sections?.[key]?.filter(hasBlockContent);
            if (!blocks?.length) return null;

            return (
              <EditorialRow key={key} title={key === "results" && illustrative ? "What to measure" : title}>
                {blocks.map((block, index) => <CaseStudyBlockView key={index} block={block} />)}
              </EditorialRow>
            );
          })}
          {stack.length > 0 && (
            <EditorialRow title="Technology stack">
              <ul className="capability-list" role="list">
                {stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </EditorialRow>
          )}
          {resources.length > 0 && (
            <EditorialRow title="Project links">
              <ul className="capability-list" role="list">
                {resources.map(({ label, href }) => (
                  <li key={label}><a className="text-link" href={href}>{label}</a></li>
                ))}
              </ul>
            </EditorialRow>
          )}
          <EditorialRow title="Related service">
            <p><TextLink href={servicePath(service.slug)}>{service.title}</TextLink></p>
          </EditorialRow>
        </div>
        {recommendations.length > 0 && (
          <section className="detail-related" aria-labelledby="more-work">
            <SectionHeading id="more-work">More work</SectionHeading>
            <ProjectShowcase projects={recommendations} variant="compact" />
          </section>
        )}
      </Container>
      <ServiceInquiry service={service} />
    </article>
  );
}
