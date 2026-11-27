import { pageMetadata } from "@/lib/seo";
import { ServiceDirectory } from "@/components/services/service-directory";
import { ActionLink } from "@/components/ui/actions";
import { Container } from "@/components/ui/container";
import { PageIntroduction } from "@/components/ui/headings";
import { projectAction } from "@/config/navigation";

export const metadata = pageMetadata({
  path: "/services",
  title: "Services",
  description: "Freelance software development, AI and API integration, application rescue and business automation for founders and teams.",
});

export default function ServicesPage() {
  return (
    <Container className="page-shell">
      <PageIntroduction label="Services" title="Build, integrate, fix or automate.">
        Build a product, connect your tools, get an application back on track or automate a workflow.
        Choose the service that fits where you are today.
      </PageIntroduction>
      <ServiceDirectory overview />
      <div className="directory-action">
        <ActionLink href={projectAction.href}>{projectAction.label}</ActionLink>
      </div>
    </Container>
  );
}
