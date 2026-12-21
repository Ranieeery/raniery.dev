---
name: add-project
description: Add, edit or remove a project in the Projects section (profile.ts plus pt/en dictionaries). Use when asked to "add a project", "update the stack of X" or "remove project Y".
---

# Add or change a project

A project lives in up to three layers:

1. `src/content/profile.ts` → `projects` array:
   ```ts
   {
     id: "camelCaseId",            // also the dictionary key
     name: "Proper Name",          // or null when the name is translated
     repo: "https://github.com/Ranieeery/<repo>", // or null if private
     site: "https://example.com",  // or null
     caseStudy: "slug",            // or null (when set, add src/content/case-studies/<slug>/{pt,en}.ts and register it in index.ts)
     preview: { light, dark },     // static imports from src/assets/, or null
     stack: ["Java", "Spring Boot 4", ...], // keep to 5–7 core technologies
   }
   ```
   Array order is display order (projects with `caseStudy` and `preview` render
   featured above the numbered list).
2. `src/i18n/dictionaries/pt.ts` and `en.ts` → `projects.items.<id>`:
   ```ts
   camelCaseId: { summary: "..." },                          // name from profile.ts
   camelCaseId: { name: "...", summary: "..." },             // when name is null
   camelCaseId: { summary: "...", previewAlt: "..." },       // when preview is set
   ```
3. `src/content/resume/{pt,en}.ts` → `projects.<id>`: one resume line, only for
   projects printed on the resume. The entry is optional, so the build does not
   ask for it; ask the owner whether a new project goes there.

`ProjectId` is derived from `profile.ts`, so after step 1 the build fails until
both dictionaries have the entry. That is the check; don't loosen the types.

## Rules

- Get the real data: read the repo's README (`gh repo view Ranieeery/<repo>`
  or the GitHub page) for the stack and a one-sentence summary. Don't invent
  technologies.
- If a CV describes the project differently, ask the owner which is right.
- For a case study page, use the `add-case-study` skill.
- Summary: one sentence, what it does and the notable tech, same meaning in
  both languages. Follow the wording rules in `CLAUDE.md` ("Go", "Back-end"
  vs "Backend", …).
- Stack names as the ecosystem writes them ("Spring Boot 3", "PostgreSQL",
  "Tailwind CSS").
- Removing a project: delete it from `profile.ts`, both dictionaries and the
  resume copy; leave no unused keys.

## Finish

Run the `verify` skill. This is a `feat` (new project) or `fix` (corrected data)
for the version bump; see the `prepare-commit` skill.
