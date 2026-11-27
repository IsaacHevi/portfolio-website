import { site } from "@/config/site";
import { EditorialImage } from "./editorial-image";

export function SitePortrait() {
  if (!site.portrait) return null;

  return (
    <EditorialImage
      image={site.portrait}
      sizes="(min-width: 48rem) 80px, 64px"
      className="site-avatar"
    />
  );
}
