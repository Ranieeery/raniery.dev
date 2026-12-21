# CLAUDE.md

Guidance for coding agents working in this repository.

- `README.md` covers setup and where content lives.
- `DESIGN.md` covers the visual system, tokens, motion, and visual components.

## Commands

```bash
npm run dev            # dev server, http://localhost:3000
npm run build          # production build (also generates route types)
npm run start          # serve the production build
npm run resume         # build, then print /[lang]/resume to public/cv/*.pdf
npm run resume:docx    # write the resume as .docx to out/cv/ (local only)
npm run lint           # ESLint
npm run format         # Prettier write
npm run format:check   # Prettier check
```

There is no test suite. Verify changes with `npm run build`, `npm run lint`,
`npm run format:check`, and by loading the production build in a browser (the
`verify` skill runs all of it).

## Skills

Project skills live in `.claude/skills/`. Use them instead of redoing their
steps by hand:

| Skill            | When                                                           |
| ---------------- | -------------------------------------------------------------- |
| `verify`         | Before calling any change done (the definition of done below). |
| `cv-sync`        | Comparing the site with the resume copy or with another CV.    |
| `add-project`    | Adding, editing or removing a project.                         |
| `add-case-study` | Writing a case study page for a project.                       |
| `add-section`    | Adding a new page section.                                     |
| `i18n-audit`     | Checking hard-coded text, pt/en drift and wording rules.       |
| `prepare-commit` | Picking the version bump and writing the commit message.       |

A `Stop` hook in `.claude/settings.json` runs Prettier at the end of each turn,
and GitHub Actions (`.github/workflows/ci.yml`) runs lint, format check and
build on every push.

Third-party skills (`frontend-design`, `web-design-guidelines`,
`playwright-cli`, `vercel-react-best-practices`) are excluded from Prettier in
`.prettierignore`; add any new third-party skill there too. They are kept as
published upstream, except `web-design-guidelines`, which reads a local copy of
the rules (`guidelines.md`) instead of fetching them. `skills-lock.json` records
the source of `vercel-react-best-practices` only.

## Git

- `git commit`, `git push` and PR commands always prompt the owner
  (`permissions.ask` in `.claude/settings.json`); that prompt is the approval
  for that one action. Never work around it. By default, leave changes in the
  working tree. Never merge PRs.
- Work on `dev` and open PRs from `dev` to `main`. The owner squash-merges, so
  `dev` must be brought up to date after each merge. Before starting work and
  before opening a PR, compare it with `main`:

  ```bash
  git fetch --prune origin
  git merge-tree --write-tree origin/main dev   # what merging dev would produce
  git rev-parse "origin/main^{tree}"            # what main has now
  ```

  - **Same hash:** `dev` has nothing that `main` lacks. Restart it with
    `git switch --no-track -C dev origin/main`, which keeps uncommitted changes
    (or refuses to switch).
  - **Different hash or a conflict:** `dev` has unmerged work. Never reset it; if
    `main` moved on, ask the owner before merging `origin/main` into `dev`.
  - **`dev` missing:** create it with the same `git switch` command.

- When asked for a commit message, use Conventional Commits (`feat`, `fix`,
  `refactor`, `docs`, `chore`, `style`). Mark breaking changes with `!` and a
  `BREAKING CHANGE:` footer.
- Every change bumps the version in `package.json` (and `package-lock.json`)
  following SemVer, matching the commit type: breaking change → major,
  `feat` → minor, everything else → patch. Use
  `npm version <major|minor|patch> --no-git-tag-version`.

## Architecture rules

- **Next.js 16 App Router, fully static.** Docs for the installed version are
  in `node_modules/next/dist/docs/`; check them before using an API you're not
  sure about (`preload` replaces deprecated `priority` on `next/image`;
  non-default `quality` values must be allowlisted in `images.qualities` in
  `next.config.ts`).
- **Two root layouts:** `app/[lang]/layout.tsx` (shared shell: `Header`,
  `Footer`, `RevealObserver`, fonts, analytics) and `app/(root)/layout.tsx`
  (only for the `/` redirect page). There is no `app/layout.tsx`, and there
  should not be one.
- **404:** `app/global-not-found.tsx` (experimental `globalNotFound` flag)
  serves every unmatched URL. It is one static page with the message in all
  languages; an inline script keeps the one from the URL.
- **Multipage routing convention:** single English slugs under `/[lang]/…`
  (e.g. `/pt/projects/lombada` and `/en/projects/lombada`). `LanguageSwitcher`
  preserves the current path suffix; `DesktopNav` and `MobileMenu` link back
  to `/${locale}#id` when off the home page; `RevealObserver` re-observes on
  `usePathname()` changes; `<html>` carries `data-scroll-behavior="smooth"`.
- **Server components by default.** Use `"use client"` only for browser-only
  concerns (theme, clipboard, menus, scroll position, dialogs), on the smallest
  component that needs it. Hooks and helpers don't get the directive.
- **React 19 / React Compiler lint rules:**
  - Prefer `useSyncExternalStore` over `setState` inside `useEffect` when
    reading browser state (theme, scroll position).
  - Never return a `ref` inside an object from a custom hook (`react-hooks/refs`
    flags property reads on ref-tainted objects during render); pass the `ref`
    into the hook instead.
- **Static image imports:** store site screenshots in `src/assets/` and import
  them statically so Next.js hashes URLs for automatic cache busting.

## Content and i18n

- **Source of truth:** the owner. Neither the site nor the CVs in `public/cv/`
  win by default. When they disagree, or one has a fact the other lacks, ask
  the owner which is right before changing or removing anything.
- **No duplicated content between languages.**
  - Language-independent facts (URLs, dates, stacks, static image imports,
    `caseStudy` slugs) live in `src/content/profile.ts`.
  - UI copy and section text live in `src/i18n/dictionaries/{pt,en}.ts`, typed
    by `src/i18n/types.ts`. Shared strings go in `common`.
  - Long-form case studies live in `src/content/case-studies/<slug>/{pt,en}.ts`
    and are registered in `case-studies/index.ts`, keyed by `CaseStudySlug`
    derived from `profile.ts`.
  - Resume-only copy lives in `src/content/resume/{pt,en}.ts`; everything else
    on the resume comes from `profile.ts` and the dictionaries. The PDFs in
    `public/cv/` are generated from `/[lang]/resume`: never edit them by hand,
    and run `npm run resume` after changing anything they show. Each fits on
    one page; the script fails otherwise.
- **`pt` is the reference copy.** It is `as const satisfies Dictionary` (or
  `CaseStudyCopy`); other languages are typed `SameShape<typeof pt>`, so a
  missing key or a list with a different length fails the build. Don't loosen
  these types.
- **No hard-coded user-facing text** in components, including `aria-label`,
  `alt`, SVG labels, and screen-reader hints.
- **Locales:** `pt` (default, `pt-BR`) and `en`. Route segments are `/pt` and
  `/en`.
- **Wording rules:**
  - Never show the phone number anywhere on the site. Contact is email
    (`hello@raniery.dev`), LinkedIn, and GitHub only.
  - English uses "Resume" (no accents). Portuguese uses "currículo".
  - Write "Go", not "Golang".
  - English uses "Backend"/"Frontend"; Portuguese uses "Back-end"/"Front-end".
  - Don't change company names or job titles without asking. "Empresa 1" is a
    real company name (`https://www.empresa1.com.br/`). English uses
    "Engineering", Portuguese uses "Engineering do Brasil".
  - Case studies must stay hosting-agnostic and omit security-sensitive
    internals (cookie/header names, admin endpoints/subdomains, automation
    auth, internal tooling).

## Accessibility and SEO

- **Contrast:** WCAG AA in both themes.
- **Focus:** visible focus styles, plus a skip link to `#main`.
- **Touch targets:** at least 44px (`size-11` / `min-h-11`, or `.hit-area` for
  links inside text).
- **Modals:** native `<dialog>` with `showModal()`, never a `div` with
  `role="dialog"`.
- **Pointer gestures:** anything done by drag or wheel also has a button.
- **Print:** pages print complete and in the light theme. Hide controls with
  `print:hidden`.
- **Icon-only controls:** need an accessible name, and decorative icons get
  `aria-hidden`.
- **Semantics:** semantic landmarks and exactly one `h1` per page.
- **External links:** use `ExternalLink` (new tab, `rel`, screen-reader hint).
- **Metadata & sitemap:** every page must go through `buildMetadata(locale,
dict, { path, ... })` in `src/lib/seo.ts` (which handles canonical,
  `hreflang`, Open Graph, and Twitter cards) and be registered in
  `src/app/sitemap.ts`. The exception is `/[lang]/resume`, which is unlinked,
  passes `index: false` and stays out of the sitemap. Use `personJsonLd` on home and `articleJsonLd` on case
  study pages.

## Code conventions

- **File names:** components are `PascalCase.tsx`; every other module
  (helpers, hooks, config, content) is `kebab-case.ts`.
- **Types:** strict TypeScript, no `any`. Derive id and slug types from the
  data in `profile.ts`.
- **Sections:** read their copy as `const t = dict.<section>` and receive
  `dict`, plus `locale` when needed, as props.
- **No dead code:** no unused exports, props, dictionary keys, or icons.
- **Formatting:** Prettier (`.prettierrc`), 2-space indentation, LF line
  endings.

## Definition of done

1. `npm run build` passes with no errors or warnings.
2. `npm run lint` and `npm run format:check` pass.
3. Lighthouse ≥ 90 in all categories for `/pt`, `/en`, and case study routes
   (e.g. `/pt/projects/lombada`, `/en/projects/lombada`), on mobile and desktop,
   against `npm run start`. Locally, Best Practices loses a few points to the
   Speed Insights script, which only loads on Vercel.
4. No accessibility violations in light and dark themes, at mobile and desktop
   widths.

## Gotchas

- **Stale server on Windows:** when restarting `next start`, make sure the old
  process released the port. A stale server serves old assets for new HTML and
  breaks the page.
- **Hydration warnings:** the theme script sets `data-theme` before hydration,
  so `<html>` uses `suppressHydrationWarning`. Don't remove it.
- **Stale `/sw.js` 404 on `localhost:3000`:** this portfolio has no Service
  Worker; a 404 in dev usually comes from another local PWA previously hosted
  on port 3000. Unregister it in DevTools → Application → Service Workers.
