import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { pt } from "./pt";
import type { ResumeCopy } from "./types";

const resumes: Record<Locale, ResumeCopy> = { pt, en };

export function getResume(locale: Locale): ResumeCopy {
  return resumes[locale];
}
