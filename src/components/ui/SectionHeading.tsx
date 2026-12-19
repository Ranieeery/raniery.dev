"use client";

import { useSyncExternalStore } from "react";

/** Matches the reading line used by the top navigation scroll spy. */
const READING_LINE = 0.35;

function subscribe(onChange: () => void) {
  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(onChange);
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

function getActiveSectionId(): string | null {
  const sections = document.querySelectorAll<HTMLElement>("main section[id]");
  if (sections.length === 0) return null;

  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  if (atBottom) return sections[sections.length - 1]?.id ?? null;

  const line = window.innerHeight * READING_LINE;
  let active: string | null = null;

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= line) active = section.id;
  }

  return active;
}

type SectionHeadingProps = {
  sectionId: string;
  headingId: string;
  index: number;
  title: string;
};

/**
 * Sticky editorial section label that highlights the section currently under
 * the reading line while keeping full contrast without JavaScript.
 */
export function SectionHeading({
  sectionId,
  headingId,
  index,
  title,
}: SectionHeadingProps) {
  const activeId = useSyncExternalStore(
    subscribe,
    getActiveSectionId,
    () => null
  );
  const isActive = activeId === sectionId;
  const isDimmed = activeId !== null && !isActive;

  return (
    <div className="md:sticky md:top-28">
      <p
        className={`font-mono text-xs tracking-wider transition-colors duration-300 ${
          isDimmed ? "text-subtle" : "text-accent-text"
        }`}
      >
        {String(index).padStart(2, "0")}
      </p>
      <h2
        id={headingId}
        className={`mt-2 text-3xl font-semibold tracking-tight transition-colors duration-300 md:text-4xl ${
          isDimmed ? "text-muted" : "text-fg"
        }`}
      >
        {title}
      </h2>
      <span
        aria-hidden
        className={`mt-4 block h-px w-8 origin-left bg-accent motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out-soft ${
          isActive ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </div>
  );
}
