"use client";

import { useEffect, useRef } from "react";

const ENABLED =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** Share of the distance covered per 60 Hz frame; lower trails further behind. */
const EASE = 0.25;

type State = "hidden" | "ball" | "shrunk";

/**
 * Ball that trails the native cursor and stretches with its speed. It shrinks
 * away over links and buttons so it never covers their label, and while a mouse
 * button is held so it never covers text being selected. Purely decorative:
 * mouse only, off under reduced motion, and hidden inside `[data-cursor-off]`.
 */
export function CursorFollower() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const ball = ballRef.current;
    if (!root || !ball) return;

    const enabled = window.matchMedia(ENABLED);
    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let frame = 0;
    let previous = 0;

    function setState(state: State) {
      root!.dataset.state = state;
    }

    function update(now: number) {
      // Same speed at any refresh rate, without jumps after an idle period.
      const frames = Math.min((now - previous) / (1000 / 60), 4);
      previous = now;
      const step = 1 - (1 - EASE) ** frames;
      position.x += (target.x - position.x) * step;
      position.y += (target.y - position.y) * step;

      const dx = target.x - position.x;
      const dy = target.y - position.y;
      const distance = Math.hypot(dx, dy);
      const length = 1 + Math.min(distance * 0.02, 1.5);
      const width = 1 - Math.min(distance * 0.005, 0.4);

      root!.style.transform = `translate(${position.x}px, ${position.y}px)`;
      ball!.style.transform = `rotate(${Math.atan2(dy, dx)}rad) scale(${length}, ${width})`;

      // The loop only runs while the ball is catching up.
      frame = distance > 0.1 ? requestAnimationFrame(update) : 0;
    }

    function onPointerMove(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;

      if (root!.dataset.state === "hidden") {
        position.x = target.x;
        position.y = target.y;
      }

      const element = event.target instanceof Element ? event.target : null;
      if (element?.closest("[data-cursor-off]")) setState("hidden");
      else if (event.buttons || element?.closest("a, button"))
        setState("shrunk");
      else setState("ball");

      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(update);
      }
    }

    // Shrinks before the drag starts; the next move after release restores it.
    function onPointerDown() {
      if (root!.dataset.state === "ball") setState("shrunk");
    }

    function hide() {
      setState("hidden");
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    enabled.addEventListener("change", hide);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener("pointerleave", hide);
      enabled.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      data-state="hidden"
      className="group/cursor pointer-events-none fixed top-0 left-0 z-50 transition-opacity duration-200 data-[state=hidden]:opacity-0 print:hidden"
    >
      <span
        ref={ballRef}
        className="absolute -top-2.5 -left-2.5 size-5 rounded-full bg-fg transition-[scale] duration-200 ease-out-soft group-data-[state=shrunk]/cursor:scale-0"
      />
    </div>
  );
}
