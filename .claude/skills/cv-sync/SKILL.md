---
name: cv-sync
description: Compare the site with the CVs in public/cv/, ask the owner about every divergence, and apply the decisions. Use when a CV PDF changes or when asked to "sync with the CV", "compare the site with the resume", "update experience/skills/education from the resume".
---

# CV sync

The owner is the source of truth. Neither the site nor a CV wins by default:
the site can hold newer facts (metrics, projects) that a CV still lacks.

- `public/cv/raniery-goulart-cv-pt.pdf` → Portuguese copy (`src/i18n/dictionaries/pt.ts`)
- `public/cv/raniery-goulart-cv-en.pdf` → English copy (`src/i18n/dictionaries/en.ts`)
- Language-independent facts (dates, stacks, institutions, links, certificate
  titles) → `src/content/profile.ts`

## Steps

1. Read both PDFs in full (use the `pdf` skill if text extraction is needed).
2. Read `profile.ts`, `types.ts`, `pt.ts` and `en.ts`.
3. Build a diff list per section (hero, about, experience, projects, skills,
   education, certificates, languages): what the CV says vs. what the site
   says. Include facts that only one side has, and differences between the
   two CVs.
4. Ask the owner about every divergence, grouped by section, and wait for the
   answer. Never settle one yourself, and never delete a fact because the other
   side lacks it. Wording that means the same is not a divergence.
5. Apply the decisions to the site:
   - Facts shared by both languages go in `profile.ts` only, never duplicated
     in the dictionaries.
   - New ids (experience, project, education, skill group) go in `profile.ts`
     first; the dictionary types derive from them, so the build then forces
     both dictionaries to add the matching entry.
   - Dates are `"YYYY-MM"`; `end: null` means ongoing.
6. Run the `verify` skill's static checks (`build`, `lint`, `format:check`).

## Wording rules (check every edited string)

- Never add the phone number, even if the CV has it. Contact is email,
  LinkedIn and GitHub only.
- English: "Resume". Portuguese: "currículo".
- "Go", never "Golang".
- English "Backend"/"Frontend"; Portuguese "Back-end"/"Front-end".
- Don't change company names or job titles without asking. "Empresa 1" is a
  real company name. The current employer is "Engineering" in English and
  "Engineering do Brasil" in Portuguese.

## Report

List what changed per file, what the owner should update in the CV PDFs (they
can't be edited here), and anything left out on purpose, such as the phone
number.
