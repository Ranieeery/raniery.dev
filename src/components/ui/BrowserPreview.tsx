import Image, { type StaticImageData } from "next/image";

type BrowserPreviewProps = {
  url: string;
  lightSrc: StaticImageData;
  darkSrc: StaticImageData;
  alt: string;
  sizes: string;
  priority?: boolean;
};

/**
 * Safari-inspired macOS window framing theme-aware screenshots that swap
 * instantaneously via CSS (`dark:hidden` / `dark:block`), with zero flicker.
 * Toolbar controls use non-interactive spans so the preview can safely sit
 * inside a link without nested interactive elements.
 */
export function BrowserPreview({
  url,
  lightSrc,
  darkSrc,
  alt,
  sizes,
  priority = false,
}: BrowserPreviewProps) {
  const host = new URL(url).host;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_14px_36px_-14px_rgba(15,15,35,0.16)] ring-1 ring-line/60 transition-[border-color,box-shadow] duration-300 hover:border-fg/20 hover:shadow-[0_18px_42px_-14px_rgba(15,15,35,0.22)] dark:shadow-[0_18px_44px_-16px_rgba(0,0,0,0.6)] dark:hover:shadow-[0_22px_52px_-16px_rgba(0,0,0,0.75)]">
      <div
        aria-hidden
        className="grid h-10 grid-cols-[1fr_minmax(0,16rem)_1fr] items-center gap-2 border-b border-line bg-surface-hover px-3.5"
      >
        <div className="flex items-center gap-2.5">
          <div className="group/lights flex items-center gap-1.5 py-1">
            <span className="inline-flex size-3 items-center justify-center rounded-full bg-[#ff5f57] text-[#4d0000] ring-1 ring-black/15">
              <svg
                width="7"
                height="7"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="opacity-0 transition-opacity duration-150 group-hover/lights:opacity-80"
              >
                <path d="M3 3l6 6M9 3 3 9" />
              </svg>
            </span>
            <span className="inline-flex size-3 items-center justify-center rounded-full bg-[#febc2e] text-[#6b4600] ring-1 ring-black/15">
              <svg
                width="7"
                height="7"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="opacity-0 transition-opacity duration-150 group-hover/lights:opacity-80"
              >
                <path d="M2.5 6h7" />
              </svg>
            </span>
            <span className="inline-flex size-3 items-center justify-center rounded-full bg-[#28c840] text-[#004d0a] ring-1 ring-black/15">
              <svg
                width="7"
                height="7"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-0 transition-opacity duration-150 group-hover/lights:opacity-80"
              >
                <path d="M3 7V3h4M9 5v4H5" />
              </svg>
            </span>
          </div>

          <div className="hidden items-center gap-0.5 text-subtle/70 sm:flex">
            <span className="inline-flex size-6 items-center justify-center rounded-md transition-colors duration-150 hover:bg-fg/10 hover:text-fg">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </span>
            <span className="inline-flex size-6 items-center justify-center rounded-md opacity-45 transition-colors duration-150 hover:bg-fg/10 hover:text-fg hover:opacity-100">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </span>
          </div>
        </div>

        <div className="grid h-6 w-full grid-cols-[1rem_1fr_1rem] items-center rounded-md border border-line bg-bg px-2 text-subtle transition-colors duration-150 hover:border-fg/25 hover:text-fg">
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-75"
          >
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span className="truncate text-center font-mono text-[11px] leading-none">
            {host}
          </span>
          <span className="ml-auto inline-flex size-4 items-center justify-center rounded-sm transition-[color,transform] duration-200 hover:text-fg motion-safe:hover:rotate-45">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="opacity-70"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <path d="M21 3v6h-6" />
            </svg>
          </span>
        </div>

        <div className="hidden justify-end text-subtle/65 sm:flex">
          <span className="inline-flex size-6 items-center justify-center rounded-md transition-colors duration-150 hover:bg-fg/10 hover:text-fg">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </div>
      </div>

      <div className="overflow-hidden bg-bg">
        <Image
          src={lightSrc}
          alt={alt}
          quality={95}
          sizes={sizes}
          preload={priority}
          className="block h-auto w-full transition-transform duration-300 ease-out-soft motion-safe:group-hover:scale-[1.015] dark:hidden"
        />
        <Image
          src={darkSrc}
          alt={alt}
          quality={95}
          sizes={sizes}
          preload={priority}
          className="hidden h-auto w-full transition-transform duration-300 ease-out-soft motion-safe:group-hover:scale-[1.015] dark:block"
        />
      </div>
    </div>
  );
}
