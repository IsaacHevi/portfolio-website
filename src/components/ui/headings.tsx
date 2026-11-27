import type { ReactNode } from "react";

export function EditorialLabel({ children }: { children: ReactNode }) {
  return (
    <p className="editorial-label">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({ children, id }: { children: ReactNode; id?: string }) {
  return <h2 className="section-heading" id={id}>{children}</h2>;
}

type PageIntroductionProps = { label?: string; title: string; children?: ReactNode };

export function PageIntroduction({ label, title, children }: PageIntroductionProps) {
  return (
    <header className="page-introduction">
      {label && <EditorialLabel>{label}</EditorialLabel>}
      <h1>{title}</h1>
      {children && <p className="page-lead">{children}</p>}
    </header>
  );
}
