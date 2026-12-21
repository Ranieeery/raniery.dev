"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ExperienceTimelineProps = { children: ReactNode };

/**
 * Vertical timeline container whose accent fill draws down as the user scrolls
 * through the Experience section, lighting each `data-timeline-dot` it reaches.
 * Stays full and lit under `prefers-reduced-motion`.
 */
export function ExperienceTimeline({ children }: ExperienceTimelineProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;

    const dots = list.querySelectorAll<HTMLElement>("[data-timeline-dot]");

    // Offsets, unlike client rects, ignore the reveal and fill transforms.
    function lightDots(progress: number) {
      const reached = fill!.offsetTop + fill!.offsetHeight * progress;
      for (const dot of dots) {
        const item = dot.offsetParent as HTMLElement | null;
        const center =
          (item?.offsetTop ?? 0) + dot.offsetTop + dot.offsetHeight / 2;
        dot.toggleAttribute("data-lit", reached >= center);
      }
    }

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      fill.style.transform = "scaleY(1)";
      lightDots(1);
      return;
    }

    let frame = 0;

    function update() {
      frame = 0;
      const rect = list!.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.7 - rect.top) / rect.height)
      );
      fill!.style.transform = `scaleY(${progress})`;
      lightDots(progress);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <ol ref={listRef} className="relative space-y-16 pl-7 sm:pl-9">
      <span
        aria-hidden
        className="pointer-events-none absolute top-2.5 bottom-2 left-1 w-px bg-line"
      />
      <span
        ref={fillRef}
        aria-hidden
        style={{ transform: "scaleY(0)" }}
        className="pointer-events-none absolute top-2.5 bottom-2 left-1 w-px origin-top bg-accent"
      />
      {children}
    </ol>
  );
}
