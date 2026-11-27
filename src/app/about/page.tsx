import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { EditorialRow } from "@/components/ui/editorial-row";
import { PageIntroduction } from "@/components/ui/headings";
import { ProjectInvitation } from "@/components/ui/project-invitation";
import { SitePortrait } from "@/components/ui/site-portrait";
import { site } from "@/config/site";
import { about } from "@/content/about";

export const metadata = pageMetadata({
  path: "/about",
  title: "About",
  description: `Get to know ${site.name}, a ${site.title} working remotely with clients worldwide.`,
});

export default function AboutPage() {
  return (
    <>
      <Container className="page-shell about-page">
        <div className="about-introduction">
          <SitePortrait />
          <PageIntroduction label={site.title} title={`I’m ${site.name}.`}>
            {about.introduction}
          </PageIntroduction>
        </div>
        <div className="editorial-rows">
          <EditorialRow title="Architecture and systems">
            <p>{about.architecture}</p>
          </EditorialRow>
          <EditorialRow title="Production reliability">
            <p>{about.reliability}</p>
          </EditorialRow>
          <EditorialRow title="How I approach a problem">
            <p>{about.approach}</p>
          </EditorialRow>
          <EditorialRow title="Technical capabilities">
            <ul className="editorial-bullets">
              {about.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
            </ul>
          </EditorialRow>
          <EditorialRow title="Working principles">
            <ul className="editorial-bullets">
              {about.principles.map((principle) => <li key={principle}>{principle}</li>)}
            </ul>
          </EditorialRow>
          <EditorialRow title="Education">
            <p>{about.education}</p>
          </EditorialRow>
        </div>
      </Container>
      <ProjectInvitation {...about.invitation} />
    </>
  );
}
