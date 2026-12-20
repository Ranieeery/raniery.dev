import type {
  EducationId,
  ExperienceId,
  ProjectId,
  SkillGroupId,
} from "@/content/profile";

/**
 * Copy with exactly the keys and list lengths of `T`, with any text. `pt` is
 * the reference; the other languages are typed as `SameShape<typeof pt>`, so an
 * item added to a list in one language only fails the build.
 */
export type SameShape<T> = T extends string
  ? string
  : { readonly [K in keyof T]: SameShape<T[K]> };

/** Shape the reference dictionary (`pt`) must implement. */
export type Dictionary = {
  meta: { title: string; description: string; ogAlt: string };
  a11y: {
    skipToContent: string;
    homeLink: string;
    primaryNav: string;
    openMenu: string;
    closeMenu: string;
    switchToDark: string;
    switchToLight: string;
    opensInNewTab: string;
    backToTop: string;
  };
  common: { present: string; stackLabel: string; downloadCv: string };
  language: { switchLabel: string; short: string };
  nav: Record<
    "about" | "experience" | "projects" | "skills" | "education" | "contact",
    string
  >;
  hero: {
    role: string;
    headline: string;
    location: string;
    current: string;
    ctaProjects: string;
  };
  about: {
    title: string;
    paragraphs: readonly string[];
    facts: readonly { label: string; value: string }[];
  };
  experience: {
    title: string;
    items: Record<
      ExperienceId,
      {
        role: string;
        company: string;
        /** What the company does, when its name does not tell. */
        companyAbout?: string;
        location: string;
        highlights: readonly string[];
      }
    >;
  };
  projects: {
    title: string;
    intro: string;
    repo: string;
    privateRepo: string;
    site: string;
    caseStudy: string;
    readCaseStudy: string;
    otherProjects: string;
    items: Record<
      ProjectId,
      { name?: string; summary: string; previewAlt?: string }
    >;
  };
  caseStudy: {
    eyebrow: string;
    backToProjects: string;
    visitSite: string;
    contextLabel: string;
    decisionLabel: string;
    tradeoffLabel: string;
    nextTitle: string;
    nextLead: string;
    contact: string;
    diagram: {
      controlsLabel: string;
      panUp: string;
      panDown: string;
      panLeft: string;
      panRight: string;
      zoomIn: string;
      zoomOut: string;
      resetZoom: string;
      expand: string;
      closeModal: string;
      hint: string;
      modalHint: string;
    };
  };
  skills: { title: string; groups: Record<SkillGroupId, string> };
  education: {
    title: string;
    inProgress: string;
    formerly: string;
    items: Record<EducationId, { degree: string }>;
    certificatesTitle: string;
    certificates: readonly string[];
    languagesTitle: string;
    languages: readonly { name: string; level: string }[];
  };
  contact: {
    title: string;
    lead: string;
    emailLabel: string;
    copyEmail: string;
    copied: string;
    copyFailed: string;
    details: readonly { label: string; value: string }[];
  };
  notFound: { title: string; lead: string; backHome: string };
  footer: { note: string; sourceCode: string };
};
