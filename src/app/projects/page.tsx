import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { ProjectArchive, projectArchiveDescription } from "@/components/projects/project-archive";
import { getPortfolioProjects } from "@/config/portfolio-preview";

export async function generateMetadata() {
  if (!(await getPortfolioProjects()).length) notFound();
  if (process.env.NODE_ENV === "development") return { title: "All Projects" };
  return pageMetadata({
    title: "All Projects",
    description: projectArchiveDescription,
    path: "/projects",
  });
}

export default async function ProjectsPage() {
  const projects = await getPortfolioProjects();
  if (!projects.length) notFound();

  return <ProjectArchive projects={projects} />;
}
