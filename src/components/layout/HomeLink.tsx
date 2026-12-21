"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";

type HomeLinkProps = { locale: Locale; label: string; children: ReactNode };

/**
 * Header logo link. `next/link` doesn't scroll when the URL stays the same, so
 * on the home page it goes back to the top by itself.
 */
export function HomeLink({ locale, label, children }: HomeLinkProps) {
  const href = `/${locale}`;
  const isHome = usePathname() === href;

  return (
    <Link
      href={href}
      aria-label={label}
      onNavigate={() => {
        if (isHome) window.scrollTo({ top: 0 });
      }}
      className="-mx-2 inline-flex min-h-11 items-center rounded-full px-2 transition-opacity duration-200 hover:opacity-75"
    >
      {children}
    </Link>
  );
}
