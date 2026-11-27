import type { ReactNode } from "react";
import { Container } from "./container";

export function StatusPanel({
  title,
  children,
  loading = false,
}: {
  title: string;
  children?: ReactNode;
  loading?: boolean;
}) {
  return (
    <Container className="status-panel" role={loading ? "status" : undefined}>
      <h1 className="section-heading">{title}</h1>
      {children}
    </Container>
  );
}
