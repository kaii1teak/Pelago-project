"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommandTrigger } from "@/components/command/command-trigger";
import { NAV_LINKS, isActivePath } from "@/lib/site";
import { cn } from "@/lib/utils";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";
import { Wordmark } from "./wordmark";

/** Sticky bar: the page color, frosted. No bottom line: spacing alone sets it apart. */
export function Header() {
  const pathname = usePathname();

  return (
    <header
      // Named so a route change leaves it alone (see "View transitions" in globals.css).
      data-vt-header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-40 h-16 surface-glass"
    >
      <div className="page-container flex h-full items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            aria-label="Pelago home"
            className="rounded-control"
            // On the home page this link points at the page itself: prefetching it would
            // download the whole page again (50 KB), for nothing.
            prefetch={pathname === "/" ? false : undefined}
          >
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex h-10 items-center rounded-control text-body-md transition-colors duration-fast ease-standard",
                        active ? "text-primary" : "text-secondary hover:text-primary",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-1">
          <CommandTrigger />
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
