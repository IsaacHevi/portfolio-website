import { site } from "@/config/site";
import { home } from "@/content/home";
import { projectAction } from "@/config/navigation";
import { servicePath, services } from "@/content/services";
import { ActionLink, TextLink } from "@/components/ui/actions";
import { Container } from "@/components/ui/container";
import { SitePortrait } from "@/components/ui/site-portrait";
import { heroItalic } from "@/styles/hero-italic";
import { EditorialLabel } from "@/components/ui/headings";

export function HomeHero() {
  const [opening, middle, ending] = home.headline;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container className="hero-grid">
        <div className="hero-copy">
          <div className="hero-identity">
            <SitePortrait />
            <div>
              <EditorialLabel>{site.title}</EditorialLabel>
              <p className="hero-reach">{site.reach}</p>
            </div>
          </div>
          <h1 id="hero-title">
            <span>{opening}</span>{" "}
            <span>{middle}</span>{" "}
            <em className={heroItalic.variable}>{ending}</em>
          </h1>
          <p className="hero-intro">{home.introduction}</p>
          <div className="hero-actions">
            <ActionLink href={projectAction.href}>{projectAction.label}</ActionLink>
            <ActionLink href="#home-services" variant="secondary">{home.secondaryAction}</ActionLink>
          </div>
          {site.availability && <p className="hero-availability">{site.availability}</p>}
        </div>
        <nav className="hero-service-index" aria-labelledby="hero-service-index">
          <h2 className="index-label" id="hero-service-index">What do you need help with?</h2>
          <ul>
            {services.map(({ slug, startingPoint }) => (
              <li key={slug}>
                <TextLink href={servicePath(slug)}>{startingPoint}</TextLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
