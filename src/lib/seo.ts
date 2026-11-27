import "server-only";
import type { Metadata } from "next";
import { siteOrigin } from "@/config/origin";
import { site } from "@/config/site";

type SocialImage = { src: string; alt: string; width: number; height: number };

export function absoluteUrl(path: string) {
  return siteOrigin ? new URL(path, siteOrigin).href : undefined;
}

export function pageMetadata({
  title, description, path, image,
}: { title?: string; description: string; path: string; image?: SocialImage }): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.title}`;
  const url = absoluteUrl(path);
  const photo = image ?? { src: "/share-image.png", alt: `${site.name}, ${site.title}`, width: 1200, height: 630 };
  const imageUrl = absoluteUrl(photo.src);
  const images = imageUrl ? [{ url: imageUrl, alt: photo.alt, width: photo.width, height: photo.height }] : undefined;

  return {
    title: fullTitle,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { type: "website", title: fullTitle, description, siteName: site.name, url, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

export function breadcrumbData(links: readonly { label: string; href: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: links.map(({ label, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item: absoluteUrl(href),
    })),
  };
}
