import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/case-study";
import { getPortfolioProjects } from "@/config/portfolio-preview";
import { projectPath } from "@/content/projects";
import { getService } from "@/content/services";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPortfolioProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const [{ slug }, projects] = await Promise.all([params, getPortfolioProjects()]);
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  const { title, caseStudy } = project;
  return pageMetadata({ title, description: caseStudy.summary, path: projectPath(slug), image: caseStudy.cover });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const [{ slug }, projects] = await Promise.all([params, getPortfolioProjects()]);
  const project = projects.find((entry) => entry.slug === slug);
  const service = project && getService(project.service);
  if (!project || !service) notFound();

  return <CaseStudy project={project} service={service} />;
}
