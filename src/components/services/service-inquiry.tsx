import { serviceInquiryPath, type Service } from "@/content/services";
import { ActionLink } from "@/components/ui/actions";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/headings";

export function ServiceInquiry({ service }: { service: Service }) {
  return (
    <section className="service-inquiry" aria-labelledby="service-inquiry">
      <Container className="service-inquiry-inner">
        <div>
          <SectionHeading id="service-inquiry">{service.inquiry.headline}</SectionHeading>
          <p>{service.inquiry.prompt}</p>
        </div>
        <ActionLink href={serviceInquiryPath(service.slug)}>{service.inquiry.label}</ActionLink>
      </Container>
    </section>
  );
}
