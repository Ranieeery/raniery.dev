---
name: add-case-study
description: Write a case study page for a project (copy in pt/en, registration, diagram, preview, metadata). Use when asked to "add a case study", "write a case study about X" or to turn a project or a work achievement into one.
---

# Add a case study

The route `/[lang]/projects/[slug]`, the sitemap, `hreflang` and the link in
Projects all derive from `caseStudy` in `src/content/profile.ts`.

## 1. Get the facts first

Read the project's repository, then ask the owner for what it doesn't show.
Don't write copy with gaps or guesses. You need:

- the problem and who has it;
- 3 or 4 decisions, each with its context and an honest trade-off;
- **measured results**: latency, load, users, time saved. Tools without numbers
  ("load tested with k6") prove little; ask for the numbers;
- what the owner would do differently.

For work done at an employer, confirm with the owner that each number and
detail can be public, and leave out client names and internal systems.

## 2. Files

1. `src/content/profile.ts`: set `caseStudy: "<slug>"` on the project (English
   kebab-case slug), plus `preview` if there are screenshots. The build now
   fails until step 3 is done.
2. `src/content/case-studies/<slug>/pt.ts`: the reference copy,
   `as const satisfies CaseStudyCopy`. Then `en.ts`, typed
   `SameShape<typeof pt>`. Use `lombada/` as the model.
3. `src/content/case-studies/index.ts`: register both languages.
4. Screenshots: light and dark PNGs in `src/assets/`, same size, 2x, without a
   scrollbar or its gutter, and `previewAlt` in both dictionaries.

## 3. Diagram

`architecture.diagram` in `case-studies/types.ts` and the `<LombadaDiagram>` in
`app/[lang]/projects/[slug]/page.tsx` are specific to Lombada. For the second
case study, first make both depend on the slug: each study brings its own
diagram component and label type, and a study can have none. Don't fill
Lombada's keys with unrelated text.

Draw the new diagram inside `DiagramViewer`, following `DESIGN.md`:

- each arrow is a real call, pointing from who starts it to who receives it;
- every arrow has a label, on desktop and on mobile;
- text renders at 10px or more at the inline size, not only in fullscreen;
- `diagramAriaLabel` describes the same nodes and arrows.

## 4. Rules

- Hosting-agnostic, and no security-sensitive internals (see `CLAUDE.md`).
- Same meaning in both languages, following the wording rules.
- Headings: the page has the only `h1`; `Section` provides each `h2`.

## Finish

Run the `verify` skill, including the new routes in both languages, and print
the page to PDF to check that the diagram isn't split. This is a `feat`.
