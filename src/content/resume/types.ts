import type { ExperienceId, ProjectId } from "@/content/profile";

/**
 * Copy written only for the resume. Roles, companies, dates, stacks, skills,
 * education and section titles come from `profile.ts` and the dictionaries.
 */
export type ResumeCopy = {
  metaTitle: string;
  location: string;
  summaryTitle: string;
  /** Section titles in the wording ATS parsers expect; the site keeps shorter ones. */
  experienceTitle: string;
  educationTitle: string;
  certificatesTitle: string;
  /** A short line about a company the reader may not know. */
  companyAbout: Partial<Record<ExperienceId, string>>;
  summary: string;
  /** Highlights accept `**bold**`, rendered by `RichText`. */
  experience: Record<ExperienceId, readonly string[]>;
  /** Only the projects listed here are printed, in `profile.ts` order. */
  projects: Partial<Record<ProjectId, string>>;
};
