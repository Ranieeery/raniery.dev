import type { CaseStudySlug } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import { en as lombadaEn } from "./lombada/en";
import { pt as lombadaPt } from "./lombada/pt";
import type { CaseStudyCopy } from "./types";

const caseStudies: Record<CaseStudySlug, Record<Locale, CaseStudyCopy>> = {
  lombada: { pt: lombadaPt, en: lombadaEn },
};

export function isCaseStudySlug(value: string): value is CaseStudySlug {
  return Object.hasOwn(caseStudies, value);
}

export function getCaseStudy(
  slug: CaseStudySlug,
  locale: Locale
): CaseStudyCopy {
  return caseStudies[slug][locale];
}
