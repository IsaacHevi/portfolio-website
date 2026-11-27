"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/client";

export function Analytics({ servicePaths, projectPaths }: { servicePaths: string[]; projectPaths: string[] }) {
  const path = usePathname();

  useEffect(() => {
    if (servicePaths.includes(path)) trackEvent("service_page_visit", path);
    if (projectPaths.includes(path)) trackEvent("case_study_visit", path);

    function recordClick(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest("a[data-contact-cta]") &&
          (["/", "/about", "/services", "/contact", "/privacy", "/projects"].includes(path) ||
           servicePaths.includes(path) || projectPaths.includes(path))) {
        trackEvent("contact_cta_click", path);
      }
    }

    document.addEventListener("click", recordClick);
    return () => document.removeEventListener("click", recordClick);
  }, [path, projectPaths, servicePaths]);

  return null;
}
