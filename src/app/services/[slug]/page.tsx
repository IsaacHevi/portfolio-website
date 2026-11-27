import { absoluteUrl, breadcrumbData, pageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/ui/structured-data";
import { notFound } from "next/navigation";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { ServiceInquiry } from "@/components/services/service-inquiry";
import { ActionLink, TextLink } from "@/components/ui/actions";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { EditorialRow } from "@/components/ui/editorial-row";
import { FaqList } from "@/components/ui/faq-list";
import { PageIntroduction, SectionHeading } from "@/components/ui/headings";
import { projectsForService } from "@/content/projects";
import { getService, serviceInquiryPath, servicePath, services } from "@/content/services";

type ServicePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function resolveService(params: ServicePageProps["params"]) {
  const service = getService((await params).slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug, title, description } = await resolveService(params);
  return pageMetadata({ title, description, path: servicePath(slug) });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = await resolveService(params);
  const caseStudies = projectsForService(service.slug);
  const path = servicePath(service.slug);
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }];

  return (
    <>
      <Container className="detail-shell">
        <StructuredData data={{
          "@graph": [
            {
              "@type": "Service",
              name: service.title,
              description: service.explanation,
              provider: { "@id": absoluteUrl("/#isaac-hevi"), "@type": "Person" },
              url: absoluteUrl(path),
            },
            breadcrumbData([...breadcrumbs, { label: service.title, href: path }]),
          ],
        }} />
        <Breadcrumbs links={breadcrumbs} current={service.title} />
        <div className="service-introduction">
          <PageIntroduction label={service.title} title={service.headline}>{service.explanation}</PageIntroduction>
          <div className="service-intro-actions">
            <ActionLink href={serviceInquiryPath(service.slug)}>{service.inquiry.label}</ActionLink>
            <TextLink href="/#engagement-process">How I work</TextLink>
          </div>
        </div>
        <div className="editorial-rows">
          <EditorialRow title="Problems this solves">
            <ul className="editorial-bullets">
              {service.problems.map((problem) => <li key={problem}>{problem}</li>)}
            </ul>
          </EditorialRow>
          <EditorialRow title="Who it’s for">
            <p>{service.customers}</p>
          </EditorialRow>
          <EditorialRow title="Capabilities">
            <ul className="capability-list" role="list">
              {service.capabilities.map(({ name }) => <li key={name}>{name}</li>)}
            </ul>
          </EditorialRow>
          <EditorialRow title="Typical deliverables">
            <ul className="editorial-bullets">
              {service.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
            </ul>
          </EditorialRow>
        </div>
        {caseStudies.length > 0 && (
          <section className="detail-related" aria-labelledby="service-work">
            <SectionHeading id="service-work">Case studies</SectionHeading>
            <ProjectShowcase projects={caseStudies} variant="compact" />
          </section>
        )}
        <section className="detail-related service-faq" aria-labelledby="service-faq">
          <SectionHeading id="service-faq">Common questions</SectionHeading>
          <FaqList items={service.faqs} />
        </section>
      </Container>
      <ServiceInquiry service={service} />
    </>
  );
}
