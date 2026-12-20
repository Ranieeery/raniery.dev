import type { SameShape } from "../types";
import type { pt } from "./pt";

export const en: SameShape<typeof pt> = {
  meta: {
    title: "Raniery Goulart — Backend Software Engineer",
    description:
      "Backend software engineer specializing in Java and Go. REST APIs, microservices, Kubernetes, Kong and messaging.",
    ogAlt: "Raniery Goulart, backend software engineer",
  },
  a11y: {
    skipToContent: "Skip to content",
    homeLink: "home",
    primaryNav: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchToDark: "Switch to dark theme",
    switchToLight: "Switch to light theme",
    opensInNewTab: "(opens in a new tab)",
    backToTop: "Back to top",
  },
  common: {
    present: "present",
    stackLabel: "Technologies",
    downloadCv: "Download Resume",
  },
  language: { switchLabel: "Ler esta página em português", short: "PT" },
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
    contact: "Contact",
  },
  hero: {
    role: "Backend Software Engineer",
    headline:
      "I build APIs and microservices in Go and Java, with a focus on architecture, performance, and large-scale systems.",
    location: "3+ years · Brazil · Remote (UTC−3)",
    current: "Currently at Engineering",
    ctaProjects: "View projects",
  },
  about: {
    title: "About",
    paragraphs: [
      "Backend software engineer with 3+ years of experience in Java and Go, building and integrating microservices via REST, gRPC, SOAP, and messaging (RabbitMQ) with Kong API Gateway on Kubernetes.",
      "Day to day, I build microservices, use observability (Grafana, Kibana/Elastic) to investigate and fix bugs in testing and production, and take part in on-call shifts for production changes. Outside work, I study system design and generative AI, and build and maintain personal projects in production.",
      "Open to remote backend engineering roles (Brazil or international) where I can work on large-scale systems, architecture, performance, and AI applications.",
    ],
    facts: [
      { label: "Focus", value: "Backend · Java · Go" },
      { label: "Experience", value: "3+ years" },
      { label: "Location", value: "Brazil · Remote (UTC−3)" },
      { label: "Languages", value: "Portuguese, English" },
    ],
  },
  experience: {
    title: "Experience",
    items: {
      engineering: {
        role: "Software Developer",
        company: "Engineering",
        location: "São Paulo, SP (Remote)",
        highlights: [
          "Cut the latency of a request with ~22k lines of input, in a production microservice, from **24.7s to 844ms (~29x faster)** by identifying an O(n²) bottleneck and rewriting it in O(n), unblocking a change that kept timing out.",
          "Develop REST APIs, orchestrators, and middlewares in Go for production services, including workloads handling up to **30M requests/day**.",
          "Modernized **22 legacy services** in UAT by fixing Dockerfiles, Helm charts, and incompatible SDKs and migrating repos to current GitLab CI/CD pipelines.",
          "Shipped **40+ production changes** during overnight maintenance windows with **zero rollbacks**, and handle on-call incidents within SLA with no escalations by isolating cascading failures across Kibana/Elastic logs and Grafana metrics.",
          "Traced recurring 401 errors in dev/QA via X-Kong-Request-Id to misconfigured Kong routes; fixed **5 routes** and published a **runbook** so other engineers can resolve the issue independently.",
        ],
      },
      empresa1: {
        role: "Software Developer (Intern)",
        company: "Empresa 1",
        companyAbout:
          "Ticketing technology for public transport in over 150 cities",
        location: "Belo Horizonte, MG (Remote)",
        highlights: [
          "Collaborated on the migration of a legacy **C++ application to the web** using Spring Framework and AngularJS.",
          "Designed and optimized SQL queries for relational databases, reducing response time by **30%**.",
          "Designed and implemented REST APIs with Spring and Hibernate, efficiently integrating internal systems.",
          "Automated builds with Maven and managed database migrations with Liquibase, ensuring consistent CI/CD.",
        ],
      },
    },
  },
  projects: {
    title: "Projects",
    intro:
      "A selection of personal projects, from backend APIs to complete web, mobile and desktop products.",
    repo: "Repository",
    privateRepo: "Private repository",
    site: "Website",
    caseStudy: "Case study",
    readCaseStudy: "Read case study",
    otherProjects: "Other projects",
    items: {
      lombada: {
        summary:
          "Catalog and tracker for manga published in Brazil, live in production. Spring Boot API, a bookshelf that works offline, and ~440 test files.",
        previewAlt:
          "Screenshot of the Lombada homepage showing the Brazilian manga catalog",
      },
      soundCapsule: {
        summary:
          "Generates shareable 1080×1920 Last.fm listening-summary cards entirely in the browser, in 11 languages. Reached 1K+ unique visitors in its first week with <0.1% error rate across ~8K serverless invocations.",
      },
      habits: {
        name: "Habits Tracker",
        summary:
          "Full-stack monorepo with a React PWA and a React Native Android app, offline-first with SQLite and outbox sync. Hono API on Cloudflare Workers/D1, shared Zod/OpenAPI contracts, quantitative and weekly goals, and push notifications.",
      },
      mnemo: {
        summary:
          "Desktop app for organizing and watching local video libraries without moving or renaming files, with a built-in player, progress tracking, and backups. 19 releases shipped (v2.9.0) and 900+ tests across Rust and TypeScript.",
      },
      poseMeme: {
        summary:
          "Recognizes 12 webcam poses in real time (~29 FPS on a regular CPU) and matches memes zero-shot with CLIP. Reaches 92% accuracy on unseen sessions (leave-one-session-out evaluation) with 436 unit tests.",
      },
    },
  },
  caseStudy: {
    eyebrow: "Case study",
    backToProjects: "Back to projects",
    visitSite: "Visit website",
    contextLabel: "Problem",
    decisionLabel: "Decision",
    tradeoffLabel: "Trade-off",
    nextTitle: "Next step",
    nextLead:
      "Want to talk about backend architecture or explore other projects?",
    contact: "Get in touch",
    diagram: {
      controlsLabel: "Diagram controls",
      panUp: "Pan up",
      panDown: "Pan down",
      panLeft: "Pan left",
      panRight: "Pan right",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      resetZoom: "Reset zoom and position",
      expand: "Expand fullscreen",
      closeModal: "Close diagram",
      hint: "Ctrl + scroll to zoom · drag or use the buttons to pan",
      modalHint: "Scroll to zoom · drag to pan · Esc to close",
    },
  },
  skills: {
    title: "Skills",
    groups: {
      core: "Core stack",
      languages: "Languages",
      backend: "Backend",
      databases: "Databases",
      devops: "DevOps / Cloud",
      messaging: "Messaging",
      frontend: "Frontend",
      tools: "Tools & Observability",
      ai: "AI / ML",
    },
  },
  education: {
    title: "Education",
    inProgress: "in progress",
    formerly: "formerly",
    items: {
      postgrad: {
        degree:
          "Postgraduate Specialization (Lato Sensu) in Software Engineering",
      },
      bachelor: { degree: "Bachelor's Degree in Computer Science" },
      technical: { degree: "Technical Degree in Electro-electronics" },
    },
    certificatesTitle: "Certificates",
    certificates: ["Full Stack Web Development — Curso.dev"],
    languagesTitle: "Languages",
    languages: [
      { name: "Portuguese", level: "Native" },
      {
        name: "English",
        level: "Advanced — B2 Upper (EF SET), C2 reading, C1 writing",
      },
    ],
  },
  contact: {
    title: "Contact",
    lead: "If you'd like to get in touch, email is the fastest way to reach me.",
    emailLabel: "Send an email",
    copyEmail: "Copy email",
    copied: "Copied",
    copyFailed: "Couldn't copy",
    details: [
      { label: "Interests", value: "Backend & AI engineering" },
      { label: "Work model", value: "Remote · Brazil & international" },
      { label: "Timezone", value: "UTC−3" },
    ],
  },
  notFound: {
    title: "Page not found",
    lead: "The address may have changed or never existed.",
    backHome: "Go to the home page",
  },
  footer: { note: "Built with Next.js.", sourceCode: "Source code" },
};
