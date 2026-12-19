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
    site: null,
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
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest", "Vercel"],
  },
  {
    id: "habits",
    name: null,
    repo: "https://github.com/Ranieeery/Habits-tracker",
    site: null,
    caseStudy: null,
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
    stack: ["Rust", "Tauri", "TypeScript", "React", "SQLite", "ffmpeg"],
  },
  {
    id: "poseMeme",
    name: "pose-to-meme",
    repo: "https://github.com/Ranieeery/pose-to-meme",
    site: null,
    caseStudy: null,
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
  stack: readonly string[];
}[];

export const caseStudySlugs = projects
  .map((project) => project.caseStudy)
  .filter((slug): slug is NonNullable<typeof slug> => slug !== null);

export type CaseStudySlug = (typeof caseStudySlugs)[number];

export const skills = [
  {
    id: "languages",
    items: ["Java", "Go", "JavaScript", "TypeScript", "Python", "SQL", "Shell"],
  },
  {
    id: "backend",
    items: [
      "Spring Boot",
      "Spring Data JPA",
      "Spring Webflux",
      "Spring Security (JWT)",
      "Hibernate",
      "Node.js",
    ],
  },
  {
    id: "databases",
    items: [
      "PostgreSQL",
      "MySQL",
      "Oracle",
      "SQLite",
      "H2",
      "MongoDB",
      "Redis",
    ],
  },
  {
    id: "devops",
    items: [
      "Docker",
      "Kubernetes",
      "Kong (API Gateway)",
      "Git",
      "GitHub Actions",
      "GitLab",
      "Maven",
      "CI/CD",
      "GCP",
      "AWS",
    ],
  },
  { id: "messaging", items: ["RabbitMQ", "Apache Kafka"] },
  {
    id: "frontend",
    items: ["Next.js", "React", "AngularJS", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "tools",
    items: [
      "JUnit",
      "Mockito",
      "Testcontainers",
      "Flyway",
      "Liquibase",
      "Swagger",
      "Jest",
      "Linux",
      "Grafana",
      "Elastic",
    ],
  },
] as const satisfies readonly { id: string; items: readonly string[] }[];

export const education = [
  {
    id: "postgrad",
    institution: "Uniamérica Descomplica",
    formerName: null,
    period: { start: "2026-03", end: "2027-03" },
    inProgress: true,
  },
  {
    id: "bachelor",
    institution: "Uniamérica Descomplica",
    formerName: null,
    period: { start: "2023-01", end: "2026-03" },
    inProgress: false,
  },
  {
    id: "technical",
    institution: "Universidade Federal de Ciência e Inovação de Minas Gerais",
    formerName: "CEFET-MG",
    period: { start: "2018-02", end: "2021-03" },
    inProgress: false,
  },
] as const satisfies readonly {
  id: string;
  institution: string;
  formerName: string | null;
  period: Period;
  inProgress: boolean;
}[];

/** Certificate titles that are proper names and stay the same in both languages. */
export const certificates = [
  "Oracle Cloud Infrastructure Foundations Associate (1Z0-1085-25)",
  "AWS Academy Cloud Architecting",
  "AWS Academy Cloud Foundations",
  "Oracle Next Education F2 T4 Back-end",
  "Formação Python, Data Science no OCI e Oracle Analytics",
  "EF SET English Certificate (B2 Upper Intermediate)",
  "Java Foundations",
  "ChatGPT Prompt Engineering for Developers",
] as const;

export type ExperienceId = (typeof experience)[number]["id"];
export type ProjectId = (typeof projects)[number]["id"];
export type SkillGroupId = (typeof skills)[number]["id"];
export type EducationId = (typeof education)[number]["id"];
