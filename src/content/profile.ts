import type { StaticImageData } from "next/image";
import lombadaDark from "@/assets/lombada-dark.png";
import lombadaLight from "@/assets/lombada-light.png";

/**
 * Language-independent facts. Anything that needs translating lives in the
 * dictionaries, keyed by the same ids used here.
 */

export const siteUrl = "https://raniery.dev";

export const profile = {
  name: "Raniery Meireles Goulart",
  firstName: "Raniery",
  lastName: "Meireles Goulart",
  shortName: "Raniery Goulart",
  email: "hello@raniery.dev",
  repo: "https://github.com/Ranieeery/raniery.dev",
  /** Structured address for the Person JSON-LD; ISO 3166 country code. */
  address: { locality: "Contagem", region: "MG", country: "BR" },
  /** Short stack summary shown on the Open Graph image. */
  focusStack: ["Java", "Go", "Spring Boot", "Kubernetes"],
  /** `id` doubles as the icon name. */
  social: [
    { id: "github", label: "GitHub", href: "https://github.com/Ranieeery" },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ranierygoulart",
    },
  ],
  cv: {
    pt: "/cv/raniery-goulart-cv-pt.pdf",
    en: "/cv/raniery-goulart-cv-en.pdf",
  },
} as const;

/** Year-month strings ("YYYY-MM"); `null` means ongoing. */
export type Period = { start: string; end: string | null };

export const experience = [
  {
    id: "engineering",
    site: "https://www.engdb.com.br/",
    period: { start: "2025-03", end: null },
    stack: [
      "Go",
      "Docker",
      "Kubernetes",
      "Kong",
      "gRPC",
      "REST APIs",
      "SOAP/WSDL",
      "RabbitMQ",
      "Grafana",
      "Kibana/Elastic",
      "CI/CD",
      "GitLab",
      "Redis",
      "Helm",
      "Java",
      "Oracle",
      "GCP",
      "Linux",
    ],
  },
  {
    id: "empresa1",
    site: "https://www.empresa1.com.br/",
    period: { start: "2023-08", end: "2025-03" },
    stack: [
      "Java",
      "Spring Framework",
      "Hibernate",
      "AngularJS",
      "JavaScript",
      "Oracle",
      "SQL",
      "Maven",
      "Liquibase",
      "Wildfly",
      "C++",
    ],
  },
] as const satisfies readonly {
  id: string;
  site: string | null;
  period: Period;
  stack: readonly string[];
}[];

export const projects = [
  {
    id: "lombada",
    name: "Lombada",
    repo: null,
    site: "https://lombada.app.br",
    caseStudy: "lombada",
    preview: {
      light: lombadaLight,
      dark: lombadaDark,
    },
    stack: [
      "Java 25",
      "Spring Boot 4",
      "PostgreSQL",
      "Cloudflare R2",
      "OpenTelemetry",
      "Testcontainers",
      "Next.js",
    ],
  },
  {
    id: "soundCapsule",
    name: "Sound Capsule",
    repo: "https://github.com/Ranieeery/sound-capsule",
    site: "https://sound-capsule-fm.vercel.app",
    caseStudy: null,
    preview: null,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest", "Vercel"],
  },
  {
    id: "habits",
    name: null,
    repo: "https://github.com/Ranieeery/Habits-tracker",
    site: null,
    caseStudy: null,
    preview: null,
    stack: [
      "TypeScript",
      "Hono",
      "Cloudflare Workers",
      "Cloudflare D1",
      "React",
      "React Native",
      "SQLite",
    ],
  },
  {
    id: "mnemo",
    name: "Mnemo",
    repo: "https://github.com/Ranieeery/mnemo",
    site: null,
    caseStudy: null,
    preview: null,
    stack: ["Rust", "Tauri", "TypeScript", "React", "SQLite", "ffmpeg"],
  },
  {
    id: "poseMeme",
    name: "pose-to-meme",
    repo: "https://github.com/Ranieeery/pose-to-meme",
    site: null,
    caseStudy: null,
    preview: null,
    stack: ["Python", "MediaPipe", "OpenCV", "scikit-learn", "CLIP", "pytest"],
  },
] as const satisfies readonly {
  id: string;
  /** Proper name shared by both languages; `null` when it is translated. */
  name: string | null;
  /** `null` for a private repository; the project is listed without a link. */
  repo: string | null;
  /** Live site; when set, the project links here instead of the repository. */
  site: string | null;
  /** Case study slug under `/[lang]/projects/[slug]`, or `null` when none exists. */
  caseStudy: string | null;
  /** Theme-aware statically imported screenshots (content-hashed), or `null`. */
  preview: {
    light: StaticImageData;
    dark: StaticImageData;
  } | null;
  stack: readonly string[];
}[];

export const caseStudySlugs = projects
  .map((project) => project.caseStudy)
  .filter((slug): slug is NonNullable<typeof slug> => slug !== null);

export type CaseStudySlug = (typeof caseStudySlugs)[number];

export const skills = [
  {
    id: "languages",
    items: ["Java", "Go", "TypeScript", "JavaScript", "Python", "SQL", "Shell"],
  },
  {
    id: "backend",
    items: [
      "Spring Boot (Data JPA, Security/JWT, WebFlux)",
      "Hibernate",
      "gRPC",
      "OpenAPI",
      "Node.js",
    ],
  },
  {
    id: "databases",
    items: ["PostgreSQL", "MySQL", "Oracle", "SQLite", "MongoDB", "Redis"],
  },
  {
    id: "messaging",
    items: ["RabbitMQ", "Apache Kafka", "Kong (API Gateway)"],
  },
  {
    id: "devops",
    items: [
      "Kubernetes",
      "Docker",
      "Helm",
      "GitLab CI/CD",
      "GitHub Actions",
      "Maven",
      "GCP",
      "AWS",
      "Linux",
    ],
  },
  {
    id: "observability",
    items: [
      "Grafana",
      "Elasticsearch",
      "OpenTelemetry",
      "JUnit",
      "Mockito",
      "Testcontainers",
      "Playwright",
    ],
  },
  {
    id: "frontend",
    items: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    id: "ai",
    items: ["MediaPipe", "scikit-learn", "CLIP"],
  },
] as const satisfies readonly { id: string; items: readonly string[] }[];

export const education = [
  {
    id: "postgrad",
    institution: "Uniamérica Descomplica",
    shortName: null,
    formerName: null,
    period: { start: "2026-03", end: "2027-03" },
    inProgress: true,
  },
  {
    id: "bachelor",
    institution: "Uniamérica Descomplica",
    shortName: null,
    formerName: null,
    period: { start: "2023-01", end: "2026-03" },
    inProgress: false,
  },
  {
    id: "technical",
    institution: "Universidade Federal de Ciência e Inovação de Minas Gerais",
    shortName: "UFCI/MG",
    formerName: "CEFET-MG",
    period: { start: "2018-02", end: "2021-03" },
    inProgress: false,
  },
] as const satisfies readonly {
  id: string;
  institution: string;
  /** Printed on the resume, where the full name takes two lines. */
  shortName: string | null;
  formerName: string | null;
  period: Period;
  inProgress: boolean;
}[];

/** Certificate titles that are proper names and stay the same in both languages. */
export const certificates = [
  "Oracle Cloud Infrastructure Foundations Associate (1Z0-1085-25)",
  "AWS Academy Cloud Architecting",
  "Claude Partner Badge — Claude Code",
] as const;

export type ExperienceId = (typeof experience)[number]["id"];
export type ProjectId = (typeof projects)[number]["id"];
export type SkillGroupId = (typeof skills)[number]["id"];
export type EducationId = (typeof education)[number]["id"];
