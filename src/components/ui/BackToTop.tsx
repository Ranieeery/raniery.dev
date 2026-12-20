"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";

/** Screens scrolled before the button is worth its space. */
const SCREENS = 1.5;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

function isUseful(): boolean {
  if (window.scrollY < window.innerHeight * SCREENS) return false;
  // The footer has its own link to the top.
  const footer = document.querySelector("body > footer");
  return !footer || footer.getBoundingClientRect().top > window.innerHeight;
}

type BackToTopProps = { label: string };

/**
 * Floating link to the top for small screens, where the page is many screens
 * long. Hidden (and out of the tab order) near the top and over the footer.
 */
export function BackToTop({ label }: BackToTopProps) {
  const visible = useSyncExternalStore(subscribe, isUseful, () => false);

  return (
    <a
      href="#top"
      aria-label={label}
      className={`fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 inline-flex size-11 items-center justify-center rounded-full border border-line bg-bg text-fg transition-[opacity,visibility,translate,scale] duration-150 ease-out-soft motion-safe:active:scale-92 md:hidden print:hidden ${
        visible ? "" : "invisible opacity-0 motion-safe:translate-y-2"
      }`}
    >
      <Icon name="arrowUp" size={18} />
    </a>
  );
}
