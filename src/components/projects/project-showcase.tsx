import type { DisplayProject } from "@/content/project-types";
import { projectPath } from "@/content/projects";
import { getService } from "@/content/services";
import { TextLink } from "@/components/ui/actions";
import { gridProjectImage, ProjectFigure, splitProjectImage, wideProjectImage } from "./project-figure";

export function ProjectShowcase({
  projects,
  heading = "h3",
  variant = "editorial",
  prioritizeFirst = false,
}: {
  projects: readonly DisplayProject[];
  heading?: "h2" | "h3";
  variant?: "editorial" | "compact" | "grid";
  prioritizeFirst?: boolean;
}) {
  const Heading = heading;

  return (
    <ul role="list" className={`project-showcases project-showcases--${variant}`}>
      {projects.map(({ slug, title, service, caseStudy, layout, ...project }, index) => (
        <li className="project-showcase" data-layout={variant === "editorial" ? layout : variant} key={slug}>
          <ProjectFigure
            image={caseStudy.cover}
            priority={prioritizeFirst && index === 0}
            sizes={variant === "grid" ? gridProjectImage : variant === "editorial" && layout === "feature" ? wideProjectImage : splitProjectImage}
          />
          <div className="project-showcase-copy">
            <p className="index-label">{getService(service)?.title}{"illustrative" in project && project.illustrative && " · Illustrative concept"}</p>
            <Heading><TextLink href={projectPath(slug)}>{title}</TextLink></Heading>
            <p>{caseStudy.summary}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
