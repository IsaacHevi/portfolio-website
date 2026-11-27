import { pageMetadata } from "@/lib/seo";
import { inquiryProvider } from "@/lib/inquiries/delivery";
import { analyticsConfig } from "@/lib/analytics/config";
import { Container } from "@/components/ui/container";
import { EditorialRow } from "@/components/ui/editorial-row";
import { PageIntroduction } from "@/components/ui/headings";
import { site } from "@/config/site";
import { privacy } from "@/content/privacy";

export const metadata = pageMetadata({
  path: "/privacy",
  title: privacy.title,
  description: privacy.introduction,
});

export default function PrivacyPage() {
  return (
    <Container className="page-shell">
      <PageIntroduction label="Privacy" title={privacy.title}>{privacy.introduction}</PageIntroduction>
      <div className="editorial-rows">
        {privacy.sections.map(({ title, paragraphs }) => (
          <EditorialRow key={title} title={title}>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </EditorialRow>
        ))}
        {inquiryProvider && (
          <EditorialRow title="Inquiry delivery">
            <p>{inquiryProvider === "apps-script"
              ? "This form uses Google Apps Script and Google Mail to deliver inquiries. The script uses a submission reference for a 24-hour retry window to avoid sending the same inquiry twice. Expired references are removed when the script next handles a submission."
              : "This form uses Resend to deliver inquiries. Resend processes the message for delivery and may retain it under its applicable data handling terms."}</p>
          </EditorialRow>
        )}
        {analyticsConfig && (
          <EditorialRow title="Site analytics">
            <p>When analytics is enabled, this site sends service and case study visits, contact button clicks, and successful submission counts to Umami. It sends the event and page path without form entries, query strings, referrers, or visitor identifiers.</p>
          </EditorialRow>
        )}
        <EditorialRow title="Questions about your information">
          <p>
            {site.name} runs this website and handles project inquiries. You can ask about the information
            you’ve shared, request access or ask for a correction.
          </p>
          {site.email && (
            <p>Contact me at <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          )}
        </EditorialRow>
      </div>
    </Container>
  );
}
