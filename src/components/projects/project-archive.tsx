import { Container } from "@/components/ui/container";
import { PageIntroduction } from "@/components/ui/headings";
import type { DisplayProject } from "@/content/project-types";
import { ProjectShowcase } from "./project-showcase";

export const projectArchiveDescription = "Explore the problems, engineering decisions and results behind Isaac Hevi’s software projects.";

export function ProjectArchive({ projects }: { projects: readonly DisplayProject[] }) {
  return (
    <Container className="page-shell">
      <PageIntroduction title="All Projects">
        Explore the problems, engineering decisions and evidence behind each project.
      </PageIntroduction>
      <ProjectShowcase projects={projects} heading="h2" variant="grid" prioritizeFirst />
    </Container>
  );
}
