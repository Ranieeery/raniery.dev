# DESIGN.md

Visual system, layout, motion, and component patterns for `raniery.dev`.
`CLAUDE.md` covers architecture, i18n, SEO, and engineering workflow.

## Palette and tokens

- **Hue 245**, defined as CSS custom properties in `src/app/globals.css` and
  mapped to Tailwind tokens (`bg-bg`, `bg-surface`, `bg-surface-hover`,
  `text-fg`, `text-muted`, `text-subtle`, `text-accent-text`, `text-on-accent`,
  `border-line`, `bg-accent`, `bg-accent-strong`, `bg-accent-soft`).
- **Never use raw colors** in components; always use the Tailwind token classes
  or CSS variables (`var(--bg)`, `var(--fg)`, …). Places that cannot read CSS
  variables (manifest, OG image, `viewport.themeColor`) read from
  `src/lib/theme-colors.ts`, which must stay in sync with `globals.css`.
- **Text vs. fill accent:** use `text-accent-text` for accent-colored text;
  reserve `accent` for fills, borders, and hairline indicators. This keeps
  WCAG AA contrast in both light and dark themes.
- **Deliberate raw-color exception:** the three macOS window controls inside
  `BrowserPreview.tsx` (`#ff5f57`, `#febc2e`, `#28c840` with subtle dark
  glyphs on hover) use authentic macOS colors for visual fidelity.

## Typography and editorial layout

- **Strong typography and spacing over decoration.** `Inter` (with `opsz`,
  `cv11`, `ss01`) for UI and prose; `JetBrains Mono` for section numbers,
  dates, tech lists, eyebrows, and diagram labels.
- **12-column editorial grid (`Section.tsx`):** sticky numbered label on the
  left (`01`, `02`, …), content on the right, separated by `border-t border-line`.
  Stacks on mobile.
- **Active section highlight (`SectionHeading.tsx`):** while scrolling, the
  section under the reading line highlights its number (`text-accent-text`),
  heading (`text-fg`), and a horizontal `w-8 h-px bg-accent` bar; inactive
  sections soften to `text-muted`. Without JavaScript, all headings stay at
  full `text-fg` contrast.
- **Inline emphasis (`RichText.tsx`):** lightweight `**bold**` markers inside
  Experience highlight strings render as `font-semibold text-fg` to make real
  metrics scannable against `text-muted` prose.

## Signature accents and anti-patterns

- **One code-themed accent only:** `<Raniery>` / `</Raniery>` in
  `src/components/ui/Logo.tsx`. Do not add other code-style decorations.
- **No glow:** the current company is marked by `.current-dot`, a solid accent
  dot with a crisp translucent ring, in the Hero and on the Experience timeline
  only. It pulses softly in the Hero (`.current-dot-live`) and stays still on
  the timeline, next to text people are reading.
- **Avoid generic AI-generated aesthetics:**
  - no gradient blobs or glassmorphism
  - no typewriter text or "Hi, I'm X" hero
  - no emoji as icons or bullets
  - no cookie-cutter card grids

## Motion and scroll discipline

- **Subtle and purposeful:** 12–14px fade/slide entrances (`--ease-out-soft`),
  refined hover states, and view transitions across language switches.
- **Always respect `prefers-reduced-motion`:** disable animations and hover
  transforms (`motion-safe:…`); continuous scroll indicators stay static under
  reduced motion.
- **Cursor follower (`CursorFollower.tsx`):** a 20px `fg` ball trails the
  native cursor, stretches with its speed, and shrinks away over links and
  buttons, whose own hover state takes over, and while a mouse button is held,
  so it never covers text being selected. No glow or blend modes, and never hide
  the native cursor. It is mouse only, off under reduced motion, and hidden
  where dragging matters (`data-cursor-off`).
- **Press feedback:** the hero buttons and the back-to-top link shrink while
  pressed (`motion-safe:active:scale-96`, `scale-92` on round ones). Tailwind 4
  sets `translate` and `scale`, so transition those, not `transform`.
- **Back to top (`BackToTop.tsx`):** below `md` only, a 44px floating link that
  appears after 1.5 screens and leaves when the footer, which has its own link,
  comes into view.
- **Content stays visible without JavaScript:** `.js [data-reveal]` only hides
  elements when the inline script runs and motion is allowed.
- **Stagger discipline:** items entering the viewport together may stagger with
  `revealDelay(i)` (`src/lib/reveal.ts`); long vertical lists (Projects,
  Skills, Experience) do not stagger so later items never lag.
- **Zero React re-renders on scroll:** continuous scroll-linked visuals
  (`ReadingProgress.tsx` hairline bar pinned to the header,
  `ExperienceTimeline.tsx` vertical accent fill) update `style.transform`
  directly via `ref` inside `requestAnimationFrame` with passive listeners.
- **Timeline dots:** a past role's dot turns solid `accent` when the fill
  reaches it and goes back to an outline on the way up. No ring: that marks the
  current role only. Under reduced motion every dot is lit.
- **Scrollbar:** the native one, always visible, in theme colors
  (`scrollbar-color`). Never hide it or replace it with a custom one.

## Visual components

- **Site icon (`icon.svg`, `apple-icon.tsx`):** `<R`, the opening of the
  `<Raniery>` logo, drawn as paths so it stays legible at 16px.
- **Icons (`src/components/ui/Icon.tsx`):** inline SVGs only (`strokeWidth={1.6}`).
  No icon fonts or external icon CDNs. Decorative icons carry `aria-hidden`.
- **Safari-style preview (`src/components/ui/BrowserPreview.tsx`):**
  - Mirrors Safari's single-tab toolbar: traffic lights (glyphs on cluster
    hover), sidebar, back/forward, a borderless address field with the lock
    next to the centered host, reload inside the field, then share, new tab and
    tab overview. The address uses the system font, never `JetBrains Mono`.
  - Secondary buttons drop out by container width (`@md`, `@2xl`), not by
    viewport, so the same frame works in the home card and the case study.
  - A soft elevation shadow separates light screenshots from the light page.
  - Screenshots must not include a scrollbar or its gutter: macOS overlays it.
  - Toolbar controls are non-interactive `<span>` elements so the whole preview
    can safely live inside a `<Link>` without nesting interactive elements.
  - Swaps light and dark captures via CSS (`dark:hidden` / `dark:block`), using
    statically imported 2× Retina PNGs from `src/assets/` with `quality={95}`
    (`images.qualities` in `next.config.ts`). Both stay lazy, never preloaded,
    so only the current theme is downloaded. `sizes` must match the rendered
    width.
- **Architecture diagrams (`LombadaDiagram.tsx` + `DiagramViewer.tsx`):**
  - Responsive dual SVG: spacious horizontal flowchart on `md+`, dedicated
    vertical flowchart on mobile, styled exclusively via CSS variables.
  - Core backend nodes use `--accent` borders; all connectors and labels stay
    neutral (`--fg-subtle` / `--border`).
  - Each arrow is a real call, from who starts it to who receives it, with a
    label on both variants. Lines are solid; dashes and motion mark only a
    restricted flow, explained in the caption.
  - Text renders at about 10px or more at the inline size. Size the `viewBox`
    close to the rendered width instead of shrinking the text.
  - `DiagramViewer` follows GitHub's Mermaid controls: a pad with pan arrows
    around a reset button plus zoom in/out, and a fullscreen button at the top
    right. The inline pad sits below the diagram so it never covers a node.
  - Dragging and wheel zoom never hijack page scroll (inline wheel zoom requires
    `Ctrl`/`Cmd`; plain wheel works inside the modal).
  - **Crisp vector zoom:** zoom scales the SVG container's real `width`
    (`scale * 100%`) inside a fixed `aspect-ratio` frame and uses `transform`
    only for `translate(x, y)`. Never combine `will-change: transform` with
    `transform: scale()` on animated SVGs, which causes Chromium to blur the
    rasterized layer.
  - **Preserve text selection:** apply `select-none` only while actively
    dragging so text inside `<svg><text>` stays selectable and searchable at
    `100%`.
