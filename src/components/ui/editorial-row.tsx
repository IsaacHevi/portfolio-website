import type { ReactNode } from "react";
import { SectionHeading } from "./headings";

export function EditorialRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="editorial-row">
      <SectionHeading>{title}</SectionHeading>
      <div className="editorial-row-body">{children}</div>
    </section>
  );
}
