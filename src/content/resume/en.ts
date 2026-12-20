import type { SameShape } from "@/i18n/types";
import type { pt } from "./pt";

export const en: SameShape<typeof pt> = {
  metaTitle: "Raniery Goulart — Resume",
  location: "Contagem, MG (Brazil) · Remote (UTC−3)",
  summaryTitle: "Summary",
  summary:
    "Backend Software Engineer specialized in Java and Go, with 3+ years of experience building REST APIs, microservices and system integrations using Spring Boot, Hibernate, Spring Security, gRPC, messaging and Kong API Gateway on Kubernetes. Experienced with relational and NoSQL databases, CI/CD and production observability, including on-call support. Currently studying system design and generative AI, and building personal products that run in production with real users.",
  experience: {
    engineering: [
      "Cut the latency of a request with ~22k lines of input, in a production microservice, from **24.7s to 844ms (~29x faster)** by identifying an O(n²) bottleneck and rewriting it in O(n), unblocking a change that kept timing out.",
      "Develop REST APIs, orchestrators, and middlewares in Go for production services, including workloads handling up to **30M requests/day**.",
      "Modernized **22 legacy services** in UAT by fixing Dockerfiles, Helm charts, and incompatible SDKs and migrating repos to current GitLab CI/CD pipelines.",
      "Shipped **40+ production changes** during overnight maintenance windows with **zero rollbacks**, and handle on-call incidents within SLA with no escalations by isolating cascading failures across Kibana/Elastic logs and Grafana metrics.",
      "Traced recurring 401 errors in dev/QA via X-Kong-Request-Id to misconfigured Kong routes; fixed **5 routes** and published a **runbook** so other engineers can resolve the issue independently.",
    ],
    empresa1: [
      "Collaborated on the migration of a legacy **C++ application to the web** using Spring Framework and AngularJS.",
      "Designed and optimized SQL queries for relational databases, reducing response time by **30%**.",
      "Designed and implemented REST APIs with Spring and Hibernate, efficiently integrating internal systems.",
      "Automated builds with Maven and managed database migrations with Liquibase, ensuring consistent CI/CD.",
    ],
  },
  projects: {
    lombada:
      "Catalog and tracker for manga published in Brazil, live in production. Spring Boot API with an OpenAPI contract shared with the frontend and verified in CI, Google sign-in, presigned uploads, rate limiting, caching, and audit history. A bookshelf that works offline and ~440 test files, with Testcontainers and Playwright.",
    soundCapsule:
      "Generates shareable 1080×1920 Last.fm listening-summary cards entirely in the browser, in 11 languages. Reached 1K+ unique visitors in its first week with <0.1% error rate across ~8K serverless invocations.",
    habits:
      "Full-stack monorepo with a React PWA and a React Native Android app, offline-first with SQLite and outbox sync. Hono API on Cloudflare Workers/D1, shared Zod/OpenAPI contracts, quantitative and weekly goals, and push notifications.",
    mnemo:
      "Desktop app for organizing and watching local video libraries without moving or renaming files, with a built-in player, progress tracking, and backups. 19 releases shipped (v2.9.0) and 900+ tests across Rust and TypeScript.",
    poseMeme:
      "Recognizes 12 webcam poses in real time (~29 FPS on a regular CPU) and matches memes zero-shot with CLIP. Reaches 92% accuracy on unseen sessions (leave-one-session-out evaluation) with 436 unit tests.",
  },
};
