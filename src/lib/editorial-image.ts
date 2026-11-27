import type { StaticImageData } from "next/image";

export type EditorialImage = {
  src: string | StaticImageData;
  alt: string;
  position?: string;
};
