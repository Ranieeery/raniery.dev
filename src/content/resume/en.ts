import type { SameShape } from "@/i18n/types";
import type { pt } from "./pt";

export const en: SameShape<typeof pt> = {
  metaTitle: "Raniery Goulart — Resume",
  location: "Contagem, MG (Brazil) · Remote (UTC−3)",
  summaryTitle: "Summary",
  experienceTitle: "Professional Experience",
  educationTitle: "Education",
  certificatesTitle: "Certifications & Courses",
  companyAbout: { empresa1: "public transport ticketing" },
  summary:
    "Backend Software Engineer (Java and Go) with 3+ years of experience in REST APIs, microservices and high-scale production systems. Focused on performance, legacy modernization and reliability, including on-call, and running my own products with real users.",
  experience: {
    engineering: [
      "Cut the latency of a production request (~22k lines of input) from **24.7s to 844ms (~29x)** by replacing an O(n²) bottleneck with O(n), unblocking a change that kept timing out.",
      "Develop REST APIs, orchestrators, and middlewares in Go for workloads of up to **30M requests/day**.",
      "Modernized **22 legacy services** through UAT to production, fixing Dockerfiles, Helm charts, and incompatible SDKs and moving their pipelines from the company's self-hosted GitLab to GitLab.com.",
      "Shipped **40+ production changes** with **zero rollbacks**, and handle on-call incidents within SLA using Elasticsearch and Grafana.",
    ],
    empresa1: [
      "Migrated reports from a legacy **C++** desktop application to the company's web app (Spring and AngularJS), giving clients browser access.",
      "Cut a report's SQL query time by **30%**, making a report that used to time out possible to generate.",
    ],
  },
  projects: {
    lombada:
      "Catalog and tracker for manga published in Brazil, live in production: Spring Boot API with an OpenAPI contract verified in CI, Google sign-in, rate limiting, caching, audit history, and ~440 test files.",
    habits:
      "Offline-first full-stack monorepo: a React PWA and a React Native Android app with SQLite and outbox sync, a Hono API on Cloudflare Workers/D1, and shared Zod/OpenAPI contracts.",
    soundCapsule:
      "Generates shareable 1080×1920 Last.fm listening-summary cards entirely in the browser, in 11 languages. Reached 1K+ unique visitors in its first week with <0.1% error rate across ~8K serverless invocations.",
  },
};
