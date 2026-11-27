import type { DisplayProject } from "@/content/project-types";
import { selectFeaturedProjects } from "@/content/projects";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { TextLink } from "@/components/ui/actions";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/headings";

export function FeaturedProjects({ projects }: { projects: readonly DisplayProject[] }) {
  if (!projects.length) return null;

  return (
    <section className="editorial-section featured-work" aria-labelledby="featured-work">
      <Container>
        <header className="editorial-section-header">
          <SectionHeading id="featured-work">Featured Work</SectionHeading>
          <TextLink href="/projects">View all projects</TextLink>
        </header>
        <ProjectShowcase projects={selectFeaturedProjects(projects)} variant="grid" />
      </Container>
    </section>
  );
}
