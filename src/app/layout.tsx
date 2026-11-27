import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@/components/layout/analytics";
import { getNavigation } from "@/config/navigation";
import { siteIndexable, siteOrigin } from "@/config/origin";
import { getPortfolioProjects } from "@/config/portfolio-preview";
import { analyticsConfig } from "@/lib/analytics/config";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { projectPath, publishedProjects } from "@/content/projects";
import { servicePath, services } from "@/content/services";
import { site } from "@/config/site";
import { geist, instrumentSerif } from "@/styles/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: `${site.name} | ${site.title}`,
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  robots: { index: siteIndexable, follow: siteIndexable },
  description: site.positioning,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const navigation = getNavigation((await getPortfolioProjects()).length > 0);

  return (
    <html lang="en" className={`${geist.variable} ${instrumentSerif.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader navigation={navigation} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter navigation={navigation} />
        {analyticsConfig && (
          <Analytics
            servicePaths={services.map(({ slug }) => servicePath(slug))}
            projectPaths={publishedProjects.map(({ slug }) => projectPath(slug))}
          />
        )}
      </body>
    </html>
  );
}
