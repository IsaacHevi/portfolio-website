import { TextLink } from "@/components/ui/actions";
import { Container } from "@/components/ui/container";
import { PageIntroduction } from "@/components/ui/headings";
import { InquiryForm } from "@/components/ui/inquiry-form";
import { site } from "@/config/site";
import { analyticsConfig } from "@/lib/analytics/config";
import { inquiryAvailable } from "@/lib/inquiries/delivery";
import { inquiryOptions } from "@/lib/inquiries/options";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Tell Isaac Hevi about your software project, an existing application that needs work, or a business workflow to automate.",
  path: "/contact",
});

type ContactPageProps = { searchParams: Promise<{ service?: string | string[] }> };

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const requestedService = inquiryAvailable ? (await searchParams).service : undefined;
  const selectedService = inquiryOptions.find(({ value }) => value === requestedService)?.value;

  return (
    <Container className="page-shell contact-page">
      <PageIntroduction label="Contact" title="Let’s discuss your project.">
        Share what you’re building, what needs to change or where you’re getting stuck.
      </PageIntroduction>
      <div className="contact-layout">
        {inquiryAvailable ? (
          <InquiryForm key={selectedService} serviceOptions={inquiryOptions} selectedService={selectedService} analyticsEnabled={Boolean(analyticsConfig)} />
        ) : (
          <section className="inquiry-unavailable" aria-labelledby="inquiry-unavailable">
            <h2 id="inquiry-unavailable" className="section-heading">The inquiry form is temporarily unavailable.</h2>
            <p>{site.email ? "You can still reach me directly by email." : "Please check back later to send an inquiry. You can find the scope and deliverables for each service below."}</p>
            {!site.email && <TextLink href="/services">Explore services</TextLink>}
          </section>
        )}
        <aside className="contact-details" aria-labelledby="contact-details">
          <h2 id="contact-details">{site.email ? "Email and privacy" : "Inquiry privacy"}</h2>
          {site.email && <p><a className="text-link" href={`mailto:${site.email}`}>{site.email}</a></p>}
          <TextLink href="/privacy">How I handle your information</TextLink>
        </aside>
      </div>
    </Container>
  );
}
