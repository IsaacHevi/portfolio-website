import Image from "next/image";
import type { EditorialImage as ImageData } from "@/lib/editorial-image";

export function EditorialImage({
  image,
  sizes,
  priority = false,
  unoptimized = false,
  aspectRatio,
  className = "",
}: {
  image: ImageData;
  sizes: string;
  priority?: boolean;
  unoptimized?: boolean;
  aspectRatio?: number;
  className?: string;
}) {
  return (
    <div className={`editorial-image ${className}`} style={{ aspectRatio }}>
      <Image
        alt={image.alt}
        src={image.src}
        fill
        sizes={sizes}
        preload={priority}
        unoptimized={unoptimized}
        style={{ objectPosition: image.position }}
      />
    </div>
  );
}
