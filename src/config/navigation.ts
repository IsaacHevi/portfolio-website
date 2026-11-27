export type NavigationItem = { label: string; href: string };

export function getNavigation(hasProjects: boolean): readonly NavigationItem[] {
  return [
    ...(hasProjects ? [{ label: "Work", href: "/projects" }] : []),
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];
}

export const projectAction = { label: "Discuss a project", href: "/contact" };
