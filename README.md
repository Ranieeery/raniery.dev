# raniery.dev

Personal portfolio of Raniery Meireles Goulart, backend software engineer.
Live at [raniery.dev](https://raniery.dev).

Built with Next.js 16, TypeScript and Tailwind CSS v4. Static, bilingual
(`/pt` and `/en`), with light and dark themes.

## Getting started

Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

| Script                 | What it does                                                  |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | Development server                                            |
| `npm run build`        | Production build                                              |
| `npm run start`        | Serve the production build                                    |
| `npm run resume`       | Build and regenerate the resume PDFs                          |
| `npm run resume:docx`  | Write the resume as .docx to `out/cv/` (local, not committed) |
| `npm run lint`         | ESLint                                                        |
| `npm run format`       | Format with Prettier                                          |
| `npm run format:check` | Check formatting                                              |

## Editing content

- **Text:** `src/i18n/dictionaries/pt.ts` and `en.ts`. `pt` is the reference;
  the build fails if `en` has different keys or list lengths.
- **Shared data** (dates, links, tech stacks, previews): `src/content/profile.ts`.
- **Case studies:** `src/content/case-studies/<slug>/` (routed under
  `/[lang]/projects/[slug]`).
- **Screenshots:** `src/assets/` (statically imported for automatic cache
  busting).
- **Resumes:** `src/content/resume/pt.ts` and `en.ts`, plus the shared data. Run
  `npm run resume` to regenerate the PDFs in `public/cv/` (needs Chrome or Edge).
  For a form that asks for Word, `npm run resume:docx` writes the same content to
  `out/cv/`, which Git ignores.
- **Design & tokens:** `DESIGN.md`, `src/app/globals.css`, and
  `src/lib/theme-colors.ts`.

## Contributing

Commits follow [Conventional Commits](https://www.conventionalcommits.org) and
versions follow [SemVer](https://semver.org).
