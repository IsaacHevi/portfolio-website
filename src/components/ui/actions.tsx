import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type ActionLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: "primary" | "secondary";
  compact?: boolean;
};

function contactDestination(href: ActionLinkProps["href"]) {
  return (typeof href === "string" ? href : href.pathname) === "/contact";
}

export function ActionLink({
  variant = "primary",
  compact = false,
  href,
  className = "",
  ...props
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      data-contact-cta={contactDestination(href) ? "" : undefined}
      className={`action action--${variant}${compact ? " action--compact" : ""} ${className}`}
      {...props}
    />
  );
}

export function TextLink({ className = "", href, ...props }: ComponentPropsWithoutRef<typeof Link>) {
  return <Link href={href} data-contact-cta={contactDestination(href) ? "" : undefined} prefetch={false} className={`text-link ${className}`} {...props} />;
}
