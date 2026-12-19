"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { NavItem } from "./nav-items";
import { useActiveSection } from "./use-active-section";

type DesktopNavProps = { locale: Locale; items: NavItem[]; label: string };

export function DesktopNav({ locale, items, label }: DesktopNavProps) {
  const pathname = usePathname();
  const isHome = pathname === `/${locale}`;
  const scrollActive = useActiveSection(items.map((item) => item.id));
  const active = isHome
    ? scrollActive
    : pathname.startsWith(`/${locale}/projects/`)
      ? "projects"
      : null;

  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="mr-3 flex items-center gap-7 text-sm text-muted">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={isHome ? `#${item.id}` : `/${locale}#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-fg aria-[current]:text-fg"
            >
              <span className="link-underline nav-label py-1">
                {item.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
