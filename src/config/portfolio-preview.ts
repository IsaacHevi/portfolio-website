import "server-only";

import { publishedProjects } from "@/content/projects";
import { publishedTestimonials } from "@/content/testimonials";

export async function getPortfolioProjects() {
  if (process.env.NODE_ENV === "development") {
    return (await import("@/preview/projects")).previewProjects;
  }
  return publishedProjects;
}

export async function getPortfolioTestimonials() {
  if (process.env.NODE_ENV === "development") {
    return (await import("@/preview/testimonials")).previewTestimonials;
  }
  return publishedTestimonials;
}
