"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

type CopyEmailButtonProps = {
  email: string;
  label: string;
  copiedLabel: string;
};

export function CopyEmailButton({
  email,
  label,
  copiedLabel,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 font-mono text-xs text-muted transition-[border-color,color,transform] duration-200 motion-safe:hover:-translate-y-px hover:border-fg hover:text-fg"
    >
      <Icon
        name={copied ? "check" : "copy"}
        size={14}
        className={copied ? "text-accent-text" : undefined}
      />
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
