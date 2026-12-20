import type { ExperienceId, ProjectId } from "@/content/profile";

/**
 * Copy written only for the resume. Roles, companies, dates, stacks, skills,
 * education and section titles come from `profile.ts` and the dictionaries.
 */
export type ResumeCopy = {
  metaTitle: string;
  location: string;
  summaryTitle: string;
  summary: string;
  /** Highlights accept `**bold**`, rendered by `RichText`. */
  experience: Record<ExperienceId, readonly string[]>;
  projects: Record<ProjectId, string>;
};
