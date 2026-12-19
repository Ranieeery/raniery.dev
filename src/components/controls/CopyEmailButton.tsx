"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

type CopyEmailButtonProps = {
  email: string;
  labels: { copy: string; copied: string; failed: string };
};

type Status = "idle" | "copied" | "failed";

const icons = { idle: "copy", copied: "check", failed: "close" } as const;

export function CopyEmailButton({ email, labels }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<Status>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  function show(next: Status) {
    setStatus(next);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus("idle"), 3000);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      show("copied");
    } catch {
      // The Clipboard API can be missing or blocked by permissions.
      show("failed");
    }
  }

  const message = status === "idle" ? "" : labels[status];

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 font-mono text-xs text-muted transition-[border-color,color,transform] duration-200 motion-safe:hover:-translate-y-px hover:border-fg hover:text-fg print:hidden"
      >
        <Icon
          name={icons[status]}
          size={14}
          className={status === "copied" ? "text-accent-text" : undefined}
        />
        {message || labels.copy}
      </button>
      {/* Always mounted: screen readers only announce changes to a live
          region that already existed. */}
      <span role="status" className="sr-only">
        {message}
      </span>
    </>
  );
}
