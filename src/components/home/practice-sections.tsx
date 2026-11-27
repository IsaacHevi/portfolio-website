import { expertise } from "@/content/expertise";
import { about } from "@/content/about";
import { homeFaqs } from "@/content/faqs";
import { engagementProcess, workingPrinciples } from "@/content/practice";
import { TextLink } from "@/components/ui/actions";
import { Container } from "@/components/ui/container";
import { FaqList } from "@/components/ui/faq-list";
import { EditorialLabel, SectionHeading } from "@/components/ui/headings";
import { site } from "@/config/site";

export function WorkingPrinciples() {
  return (
    <section className="editorial-section practice-principles" aria-labelledby="working-principles">
      <Container className="practice-split">
        <SectionHeading id="working-principles">Why work with me</SectionHeading>
        <ul className="practice-rule-list" role="list">
          {workingPrinciples.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function EngagementProcess() {
  return (
    <section className="editorial-section practice-process" aria-labelledby="engagement-process">
      <Container>
        <header className="editorial-section-header">
          <SectionHeading id="engagement-process">My process</SectionHeading>
          <p>What to expect from the first conversation through handover.</p>
        </header>
        <ol className="process-track" role="list">
          {engagementProcess.map(({ title, description }, index) => (
            <li key={title}>
              <span className="process-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function TechnicalExpertise() {
  return (
    <section className="editorial-section" aria-labelledby="technical-expertise">
      <Container>
        <header className="editorial-section-header">
          <SectionHeading id="technical-expertise">Technical expertise</SectionHeading>
        </header>
        <ul className="expertise-list" role="list">
          {expertise.map(({ title, description, technologies }) => (
            <li key={title}>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <ul className="expertise-tools" aria-label={`Tools and capabilities for ${title}`} role="list">
                {technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function AboutPreview() {
  return (
    <section className="editorial-section about-preview" aria-labelledby="about-preview">
      <Container className="practice-split">
        <div>
          <EditorialLabel>About</EditorialLabel>
          <SectionHeading id="about-preview">I’m {site.name}.</SectionHeading>
        </div>
        <div className="about-preview-copy">
          <p>{about.preview}</p>
          <TextLink href="/about">Read more about me</TextLink>
        </div>
      </Container>
    </section>
  );
}

export function HomeFaq() {
  return (
    <section className="editorial-section" aria-labelledby="home-faq">
      <Container className="practice-split">
        <SectionHeading id="home-faq">Frequently asked questions</SectionHeading>
        <FaqList items={homeFaqs} />
      </Container>
    </section>
  );
}
