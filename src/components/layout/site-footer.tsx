import Link from "next/link";
import type { NavigationItem } from "@/config/navigation";
import { site } from "@/config/site";
import { servicePath, services } from "@/content/services";
import { TextLink } from "@/components/ui/actions";
import { Container } from "@/components/ui/container";
import { CopyrightYear } from "./copyright-year";

export function SiteFooter({ navigation }: { navigation: readonly NavigationItem[] }) {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" prefetch={false} className="wordmark">{site.name}</Link>
            <p>{site.positioning}</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>
              {navigation.map(({ label, href }) => (
                <li key={href}><TextLink href={href}>{label}</TextLink></li>
              ))}
            </ul>
          </nav>
          <nav className="footer-services" aria-label="Services">
            <h2>Services</h2>
            <ul>
              {services.map(({ title, slug }) => (
                <li key={slug}><TextLink href={servicePath(slug)}>{title}</TextLink></li>
              ))}
            </ul>
          </nav>
          <div className="footer-contact">
            <h2>Get in touch</h2>
            <TextLink href="/contact">Discuss a project</TextLink>
            {site.email && <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>}
            {site.socials.map(({ href, label }) => (
              <a className="text-link" key={href} href={href}>{label}</a>
            ))}
          </div>
        </div>
        <div className="footer-end">
          <small>© <CopyrightYear buildYear={new Date().getFullYear()} /> {site.name}</small>
          <TextLink href="/privacy">Privacy policy</TextLink>
        </div>
      </Container>
    </footer>
  );
}
