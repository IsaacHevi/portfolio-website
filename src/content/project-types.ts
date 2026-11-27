import type { ServiceSlug } from "./services";

export const caseStudySections = [
  ["context", "Project context"],
  ["problem", "Business problem"],
  ["objectives", "Objectives"],
  ["role", "My role and responsibilities"],
  ["solution", "Solution"],
  ["functionality", "Product functionality"],
  ["architecture", "Technical architecture"],
  ["challenges", "Engineering challenges"],
  ["decisions", "Implementation decisions"],
  ["security", "Security and reliability"],
  ["validation", "Testing and validation"],
  ["results", "Results"],
  ["lessons", "Lessons learned"],
  ["conclusion", "Conclusion"],
] as const;

type SectionKey = (typeof caseStudySections)[number][0];

export type ProjectImage = {
  src: `/images/${string}`;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  fullSizeLink?: boolean;
};

export type PreviewProjectImage = Omit<ProjectImage, "src"> & { src: `/portfolio-preview/media/${string}` };
export type ProjectMedia = ProjectImage | PreviewProjectImage;

export type CaseStudyBlock<Media extends ProjectMedia = ProjectImage> =
  | { kind: "text"; paragraphs: readonly string[] }
  | { kind: "subheading"; title: string }
  | { kind: "list"; items: readonly string[] }
  | { kind: "gallery"; images: readonly Media[] }
  | { kind: "diagram"; image: Media; description?: string }
  | { kind: "comparison"; before: Media; after: Media }
  | {
      kind: "video";
      title: string;
      src: `/videos/${string}`;
      poster?: `/images/${string}`;
      accessibility: { captions: `/videos/${string}.vtt`; transcript: string } | { description: string };
    }
  | { kind: "metrics"; measurements: readonly { label: string; value: string; context: string }[] }
  | { kind: "flow"; nodes: readonly { label: string; detail: string }[] }
  | { kind: "code"; code: string; language: string; caption: string }
  | { kind: "explanation"; items: readonly { title: string; detail: string }[] }
  | (Media extends PreviewProjectImage ? { kind: "pending-results"; measures: readonly string[] } : never);

export type CaseStudy<Media extends ProjectMedia = ProjectImage> = {
  summary: string;
  cover: Media;
  sections?: Partial<Record<SectionKey, readonly CaseStudyBlock<Media>[]>>;
  stack?: readonly string[];
  links?: Partial<Record<"demo" | "repository" | "credits", string>>;
};

type ProjectIdentity = {
  slug: string;
  title: string;
  service: ServiceSlug;
  brief: string;
  layout: "feature" | "split" | "reverse";
  featuredRank?: number;
};

export type PublishedProject = ProjectIdentity & { status: "published"; caseStudy: CaseStudy };
export type Project = PublishedProject | (ProjectIdentity & { status: "draft"; caseStudy?: CaseStudy });

export type IllustrativeProject = ProjectIdentity & {
  status: "draft";
  illustrative: true;
  caseStudy: CaseStudy<PreviewProjectImage>;
};

export type DisplayProject = PublishedProject | IllustrativeProject |
  (ProjectIdentity & { status: "draft"; caseStudy: CaseStudy });
