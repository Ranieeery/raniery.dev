import { ImageResponse } from "next/og";
import { themeColors } from "@/lib/theme-colors";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Home-screen icon: same `<R` mark as `icon.svg` (keep the paths in sync),
 * without rounded corners, because iOS applies its own mask.
 */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: themeColors.accent,
      }}
    >
      <svg
        width="180"
        height="180"
        viewBox="0 0 64 64"
        fill="none"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path stroke={themeColors.accentTint} d="M21.5 20l-10 12 10 12" />
        <path
          stroke={themeColors.onAccent}
          d="M33.5 47V17h9a8.5 8.5 0 0 1 0 17h-9M43.5 34l9 13"
        />
      </svg>
    </div>,
    size
  );
}
