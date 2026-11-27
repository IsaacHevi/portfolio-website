import { TextLink } from "./actions";

type Breadcrumb = { label: string; href: string };

export function Breadcrumbs({ links, current }: { links: readonly Breadcrumb[]; current: string }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {links.map(({ label, href }) => (
          <li key={href}><TextLink href={href}>{label}</TextLink></li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
