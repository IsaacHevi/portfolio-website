import { ServiceDirectory } from "@/components/services/service-directory";
import { TextLink } from "@/components/ui/actions";
import { Container } from "@/components/ui/container";
import { EditorialLabel, SectionHeading } from "@/components/ui/headings";

export function HomeServices() {
  return (
    <section className="editorial-section" aria-labelledby="home-services">
      <Container>
        <header className="editorial-section-header">
          <div>
            <EditorialLabel>Services</EditorialLabel>
            <SectionHeading id="home-services">How I can help</SectionHeading>
          </div>
          <TextLink href="/services">Explore all services</TextLink>
        </header>
        <ServiceDirectory />
      </Container>
    </section>
  );
}
