import { Credibility } from "./credibility";
import { FeaturedProjects } from "./featured-projects";
import { HomeHero } from "./home-hero";
import { HomeServices } from "./home-services";
import { AboutPreview, EngagementProcess, HomeFaq, TechnicalExpertise, WorkingPrinciples } from "./practice-sections";
import { Testimonials } from "./testimonials";
import { ProjectInvitation } from "@/components/ui/project-invitation";
import type { DisplayProject } from "@/content/project-types";
import type { DisplayTestimonial } from "@/content/testimonials";
import { closingInvitation } from "@/content/home";

export function PortfolioHome({
  projects, testimonials,
}: {
  projects: readonly DisplayProject[];
  testimonials: readonly DisplayTestimonial[];
}) {
  return (
    <>
      <HomeHero />
      <Credibility />
      <FeaturedProjects projects={projects} />
      <Testimonials entries={testimonials} projects={projects} />
      <HomeServices />
      <WorkingPrinciples />
      <EngagementProcess />
      <TechnicalExpertise />
      <AboutPreview />
      <HomeFaq />
      <ProjectInvitation {...closingInvitation} />
    </>
  );
}
