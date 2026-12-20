import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

type BrowserPreviewProps = {
  url: string;
  lightSrc: StaticImageData;
  darkSrc: StaticImageData;
  alt: string;
  sizes: string;
};

/**
 * macOS Safari window (single-tab toolbar) framing theme-aware screenshots
 * that swap via CSS. Both stay lazy, never preloaded: the browser skips the
 * hidden one, so only the current theme is downloaded. Toolbar controls are
 * non-interactive spans, so the preview can sit inside a link. Container
 * queries drop the secondary buttons when the window is narrow, as Safari does.
 */
export function BrowserPreview({
  url,
  lightSrc,
  darkSrc,
  alt,
  sizes,
}: BrowserPreviewProps) {
  const host = new URL(url).host;

  return (
    <div className="@container break-inside-avoid overflow-hidden rounded-xl border border-line bg-surface shadow-[0_14px_36px_-14px_rgba(15,15,35,0.16)] ring-1 ring-line/60 transition-[border-color,box-shadow] duration-300 hover:border-fg/20 hover:shadow-[0_18px_42px_-14px_rgba(15,15,35,0.22)] dark:shadow-[0_18px_44px_-16px_rgba(0,0,0,0.6)] dark:hover:shadow-[0_22px_52px_-16px_rgba(0,0,0,0.75)]">
      <div
        aria-hidden
        className="grid h-11 grid-cols-[3.25rem_minmax(0,1fr)_3.25rem] items-center gap-3 border-b border-line bg-surface-hover px-3.5 text-muted @md:grid-cols-[1fr_minmax(0,44%)_1fr] @2xl:h-13 @2xl:px-5"
      >
        <div className="flex items-center gap-3 @2xl:gap-5">
          <div className="group/lights flex items-center gap-2">
            <TrafficLight className="bg-[#ff5f57] text-[#4d0000]">
              <path d="M3 3l6 6M9 3 3 9" />
            </TrafficLight>
            <TrafficLight className="bg-[#febc2e] text-[#6b4600]">
              <path d="M2.5 6h7" />
            </TrafficLight>
            <TrafficLight className="bg-[#28c840] text-[#004d0a]">
              <path d="M3 7V3h4M9 5v4H5" />
            </TrafficLight>
          </div>

          <ToolbarButton className="hidden @2xl:inline-flex">
            <rect x="3" y="4.5" width="18" height="15" rx="3" />
            <path d="M9.5 4.5v15M5.75 8h1M5.75 11h1" />
          </ToolbarButton>
          <div className="hidden items-center @md:flex">
            <ToolbarButton>
              <path d="m15 5-7 7 7 7" />
            </ToolbarButton>
            <ToolbarButton className="inline-flex opacity-40">
              <path d="m9 5 7 7-7 7" />
            </ToolbarButton>
          </div>
        </div>

        <div className="relative flex h-7 items-center justify-center rounded-lg bg-fg/7 px-7 font-[-apple-system,BlinkMacSystemFont,'Segoe_UI',system-ui,sans-serif] text-xs text-fg @2xl:h-8 @2xl:text-[13px]">
          <svg
            width="9"
            height="11"
            viewBox="0 0 9 11"
            className="mr-1.5 shrink-0 text-muted"
          >
            <rect y="4.5" width="9" height="6.5" rx="1.5" fill="currentColor" />
            <path
              d="M2.25 5V3a2.25 2.25 0 0 1 4.5 0v2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
          <span className="truncate">{host}</span>
          <ToolbarButton className="absolute right-0.5 inline-flex">
            <path d="M19.5 12a7.5 7.5 0 1 1-2.6-5.7" />
            <path d="M17.5 2.5v4.2h-4.2" />
          </ToolbarButton>
        </div>

        <div className="hidden items-center justify-end gap-1 @md:flex @2xl:gap-2.5">
          <ToolbarButton className="hidden @2xl:inline-flex">
            <path d="M8 9.5H6.5A1.5 1.5 0 0 0 5 11v8.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V11a1.5 1.5 0 0 0-1.5-1.5H16M12 15V3M8.5 6.5 12 3l3.5 3.5" />
          </ToolbarButton>
          <ToolbarButton>
            <path d="M12 4.5v15M4.5 12h15" />
          </ToolbarButton>
          <ToolbarButton>
            <rect x="3.5" y="8" width="12.5" height="12.5" rx="2.5" />
            <path d="M8 8V6a2.5 2.5 0 0 1 2.5-2.5H18A2.5 2.5 0 0 1 20.5 6v7.5A2.5 2.5 0 0 1 18 16h-2" />
          </ToolbarButton>
        </div>
      </div>

      <div className="overflow-hidden bg-bg">
        <Image
          src={lightSrc}
          alt={alt}
          quality={95}
          sizes={sizes}
          className="block h-auto w-full transition-transform duration-300 ease-out-soft motion-safe:group-hover:scale-[1.015] dark:hidden"
        />
        <Image
          src={darkSrc}
          alt={alt}
          quality={95}
          sizes={sizes}
          className="hidden h-auto w-full transition-transform duration-300 ease-out-soft motion-safe:group-hover:scale-[1.015] dark:block"
        />
      </div>
    </div>
  );
}

type GlyphProps = { className: string; children: ReactNode };

/** Window control whose glyph appears when the cluster is hovered. */
function TrafficLight({ className, children }: GlyphProps) {
  return (
    <span
      className={`inline-flex size-3 items-center justify-center rounded-full ring-1 ring-black/10 ${className}`}
    >
      <svg
        width="8"
        height="8"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-0 transition-opacity duration-150 group-hover/lights:opacity-80"
      >
        {children}
      </svg>
    </span>
  );
}

/** `className` sets the display, so callers can hide it by container width. */
function ToolbarButton({
  className = "inline-flex",
  children,
}: Partial<GlyphProps>) {
  return (
    <span
      className={`size-6 items-center justify-center rounded-md transition-colors duration-150 hover:bg-fg/10 hover:text-fg ${className}`}
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </span>
  );
}
