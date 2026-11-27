"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavigationItem } from "@/config/navigation";
import { ActionLink } from "@/components/ui/actions";

export function SiteNavigation({
  items,
  action,
}: {
  items: readonly NavigationItem[];
  action: NavigationItem;
}) {
  const pathname = usePathname();
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const toggle = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 48rem)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpenedOn(null);
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenedOn(null);
      toggle.current?.focus();
    }

    function closeOnPointerOutside(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (!navigation.current?.contains(event.target) && !toggle.current?.contains(event.target)) {
        setOpenedOn(null);
      }
    }

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", closeOnPointerOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", closeOnPointerOutside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <>
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-controls="primary-navigation"
        aria-expanded={open}
        onClick={() => setOpenedOn(open ? null : pathname)}
      >
        <span className="menu-icon" aria-hidden="true" />
        <span>{open ? "Close" : "Menu"}</span>
      </button>
      <nav
        ref={navigation}
        id="primary-navigation"
        aria-label="Primary"
        className="primary-nav"
        data-open={open}
        onBlur={(event) => {
          const next = event.relatedTarget;
          if (open && next !== toggle.current && !event.currentTarget.contains(next)) setOpenedOn(null);
        }}
      >
        <ul>
          {items.map(({ href, label }) => {
            const current = pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "location" : undefined;

            return (
              <li key={href}>
                <Link href={href} prefetch={false} aria-current={current} onClick={() => setOpenedOn(null)}>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
        <ActionLink href={action.href} compact onClick={() => setOpenedOn(null)}>
          {action.label}
        </ActionLink>
      </nav>
      <noscript>
        <style>{`@media (max-width:47.999rem) {
          .header-inner { flex-wrap:wrap; padding-bottom:0.5rem }
          .menu-toggle { display:none }
          .primary-nav { display:block; position:static; padding:0; inline-size:100%; border:0; max-block-size:none }
          .primary-nav ul { display:flex; flex-wrap:wrap; column-gap:1rem; margin:0 }
          .primary-nav li > a { border:0 }
          .primary-nav > .action { display:none }
        }`}</style>
      </noscript>
    </>
  );
}
