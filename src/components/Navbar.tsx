"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cta, nav } from "@/content/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { QuoteButton } from "./QuoteButton";

/** Floating glass navbar. Desktop shows the links inline; below `lg` they move into a menu. */
export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Esc closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-gutter-md lg:px-page-margin">
      <nav
        aria-label="Primary"
        className="pointer-events-auto relative mx-auto max-w-7xl"
      >
        <div className="flex items-center justify-between gap-gutter-md rounded-full border border-dark-outline bg-ink-black/80 py-gutter-sm pl-gutter-sm pr-gutter-sm shadow-lg backdrop-blur-md lg:pl-gutter-lg lg:pr-gutter-lg">
          <Logo height={40} />

          <ul className="hidden items-center gap-gutter-lg lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`font-label text-label-lg transition-colors duration-state-change ${
                    isActive(item.href)
                      ? "text-paper-white"
                      : "text-dark-on-surface-variant hover:text-paper-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-gutter-sm">
            <QuoteButton size="md">{cta.primary}</QuoteButton>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex size-10 items-center justify-center rounded-full border border-dark-outline text-dark-on-surface transition-colors duration-state-change hover:bg-dark-surface-container lg:hidden"
            >
              <Icon name={menuOpen ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>

        {/* Mobile / tablet menu */}
        <ul
          id="mobile-menu"
          hidden={!menuOpen}
          className="mt-gutter-sm flex flex-col gap-gutter-xs rounded-lg border border-dark-outline bg-ink-black/95 p-gutter-sm shadow-lg backdrop-blur-md lg:hidden"
        >
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`block rounded-md px-gutter-md py-gutter-md font-label text-label-lg transition-colors duration-state-change hover:bg-dark-surface-container ${
                  isActive(item.href) ? "text-paper-white" : "text-dark-on-surface-variant"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
