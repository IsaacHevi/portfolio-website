import type { ProjectMedia } from "@/content/project-types";
import { EditorialImage } from "@/components/ui/editorial-image";

export const wideProjectImage = "(max-width: 1399px) 89vw, 1248px";
export const splitProjectImage = "(max-width: 767px) 89vw, (max-width: 1399px) 52vw, 740px";
export const gridProjectImage = "(max-width: 767px) 89vw, (max-width: 1399px) 43vw, 604px";
export const contentProjectImage = "(max-width: 767px) 89vw, (max-width: 1399px) 63vw, 880px";
export const pairProjectImage = "(max-width: 767px) 89vw, (max-width: 1399px) 31vw, 430px";

export function ProjectFigure({
  image,
  label,
  sizes,
  priority = false,
}: {
  image: ProjectMedia;
  label?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <figure className="project-figure">
      <EditorialImage
        image={image}
        sizes={sizes}
        priority={priority}
        unoptimized={image.src.startsWith("/portfolio-preview/")}
        aspectRatio={image.width / image.height}
        className="project-media"
      />
      {(label || image.caption || image.fullSizeLink) && (
        <figcaption>
          {label && <strong>{label}</strong>}
          {image.caption && <span>{image.caption}</span>}
          {image.fullSizeLink && <a className="text-link" aria-label={`Open full size. ${image.caption ?? image.alt}`} href={image.src}>Open full size</a>}
        </figcaption>
      )}
    </figure>
  );
}
