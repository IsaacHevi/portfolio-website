import { projectAction } from "@/config/navigation";
import { site } from "@/config/site";
import { ActionLink } from "./actions";
import { Container } from "./container";
import { SectionHeading } from "./headings";

export function ProjectInvitation({ title, description }: { title: string; description: string }) {
  return (
    <section className="project-invitation" aria-labelledby="project-invitation-title">
      <Container className="project-invitation-inner">
        <div className="project-invitation-copy">
          <SectionHeading id="project-invitation-title">{title}</SectionHeading>
          <p>{description}</p>
        </div>
        <div className="project-invitation-actions">
          <ActionLink href={projectAction.href}>{projectAction.label}</ActionLink>
          {site.email && <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>}
        </div>
      </Container>
    </section>
  );
}
