import "server-only";

import type { DisplayProject, Project, PublishedProject } from "./project-types";
import type { ServiceSlug } from "./services";
import { flowLedgerCaseStudy, projectPhoenixCaseStudy, supportBridgeCaseStudy } from "./case-studies";
import { signalDeskCaseStudy } from "./signaldesk";

export const projects: readonly Project[] = [
  {
    slug: "signaldesk",
    title: "SignalDesk",
    service: "web-saas-development",
    brief: signalDeskCaseStudy.summary,
    layout: "feature",
    featuredRank: 1,
    status: "published",
    caseStudy: signalDeskCaseStudy,
  },
  {
    slug: "supportbridge",
    title: "SupportBridge",
    service: "ai-api-integration",
    brief: supportBridgeCaseStudy.summary,
    layout: "split",
    featuredRank: 2,
    status: "published",
    caseStudy: supportBridgeCaseStudy,
  },
  {
    slug: "project-phoenix",
    title: "Project Phoenix",
    service: "ai-application-rescue",
    brief: projectPhoenixCaseStudy.summary,
    layout: "reverse",
    featuredRank: 3,
    status: "published",
    caseStudy: projectPhoenixCaseStudy,
  },
  {
    slug: "flowledger",
    title: "FlowLedger",
    service: "ai-automation",
    brief: flowLedgerCaseStudy.summary,
    layout: "split",
    featuredRank: 4,
    status: "published",
    caseStudy: flowLedgerCaseStudy,
  },
];

export const publishedProjects = projects.filter(
  (project): project is PublishedProject => project.status === "published",
);

export function selectFeaturedProjects(projects: readonly DisplayProject[]) {
  return projects
    .toSorted((a, b) => (a.featuredRank ?? Number.MAX_SAFE_INTEGER) - (b.featuredRank ?? Number.MAX_SAFE_INTEGER))
    .slice(0, 4);
}

export function projectsForService(service: ServiceSlug) {
  return publishedProjects.filter((project) => project.service === service);
}

export function relatedProjects(project: PublishedProject) {
  const sameService = projectsForService(project.service).filter(({ slug }) => slug !== project.slug);
  const otherServices = publishedProjects.filter(({ service }) => service !== project.service);
  return [...sameService, ...otherServices].slice(0, 2);
}

export function projectPath(slug: string) {
  return `/projects/${slug}`;
}
