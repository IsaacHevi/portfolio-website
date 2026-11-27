import { ActionLink } from "@/components/ui/actions";
import { Container } from "@/components/ui/container";
import { PageIntroduction } from "@/components/ui/headings";

export default function NotFound() {
  return (
    <Container className="page-shell">
      <PageIntroduction label="404" title="Page not found.">
        The page may have moved or the address may be incorrect.
      </PageIntroduction>
      <div className="status-actions">
        <ActionLink href="/">Back to home</ActionLink>
        <ActionLink href="/services" variant="secondary">Explore services</ActionLink>
      </div>
    </Container>
  );
}
