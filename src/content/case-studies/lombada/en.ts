import type { SameShape } from "@/i18n/types";
import type { pt } from "./pt";

export const en: SameShape<typeof pt> = {
  metaTitle: "Lombada — Case Study | Raniery Goulart",
  metaDescription:
    "Architecture, PostgreSQL 18 data modeling, CI-enforced OpenAPI contracts, and engineering trade-offs behind Lombada.",
  title: "Lombada",
  subtitle:
    "Catalog and collection tracker for physical manga volumes published in Brazil, built with Java 25, Spring Boot 4, PostgreSQL 18, and Next.js.",
  facts: [
    { label: "Backend", value: "Java 25 · Spring Boot 4" },
    { label: "Database", value: "PostgreSQL 18 · 30 migrations" },
    { label: "Frontend", value: "Next.js 16 · SSR · PWA" },
    { label: "Quality", value: "~440 test files · k6" },
  ],
  problem: {
    title: "The problem",
    paragraphs: [
      "Manga collectors in Brazil rely on spreadsheets or international trackers like AniList, which only cover Japanese or English editions. No public API tracks Brazilian physical releases with local publishers, reprints, variant covers, and irregular volume labels.",
      "Lombada was built to model this domain accurately: a dedicated catalog of Brazilian editions where readers track which volumes are out, which cover variants they own, and what they have read.",
    ],
  },
  architecture: {
    title: "Architecture",
    intro:
      "A monorepo split into a REST API (Spring Boot), web app (Next.js), and load-testing suite (k6). The design keeps clean boundaries between public rendering, database invariants, and binary asset traffic.",
    diagramAriaLabel:
      "Lombada architecture diagram: the browser calls the Next.js frontend and the Spring Boot API, signs in with Google and, for administrators, uploads covers straight to Cloudflare R2 with a URL presigned by the API; Next.js calls the API to render public pages, reads covers from R2, and sends errors to Sentry; the API queries PostgreSQL 18, fetches the keys that validate sign-in from Google, and sends telemetry through OpenTelemetry and errors to Sentry.",
    diagramCaption:
      "Each arrow goes from who starts the call to who receives it. The dashed line is the admin-only upload.",
    diagram: {
      browserTitle: "Browser / PWA",
      browserSub: "Catalog · offline PWA",
      webTitle: "Next.js 16",
      webSub: "SSR · OpenAPI client",
      apiTitle: "Spring Boot 4",
      apiSub: "Java 25 · REST · RBAC",
      dbTitle: "PostgreSQL 18",
      dbSub: "Flyway · Envers · ICU",
      storageTitle: "Cloudflare R2",
      storageSub: "Covers · object storage",
      authTitle: "Google Identity",
      authSub: "Sign-in · JWKS",
      obsTitle: "OTel + Sentry",
      obsSub: "Metrics, traces, errors",
      edgeHttps: "HTTPS",
      edgeSsr: "Public SSR",
      edgeRest: "REST · OpenAPI",
      edgeAuth: "JWKS",
      edgeSql: "SQL · JPA",
      edgeObs: "OTLP · errors",
      edgeLogin: "Login",
      edgeErrors: "Errors",
      edgeCovers: "GET · covers",
      edgeUpload: "PUT · presigned URL (admin)",
    },
    highlights: [
      "Public catalog pages (home, search, series, volume, and releases) are server-rendered by Next.js without coupling to user sessions; personal collection data loads only for authenticated clients.",
      "Google Identity is used solely to prove identity, while the API manages server-side sessions and enforces role-based access control (RBAC).",
      "Cover uploads are restricted to administrators via RBAC: the API checks the user's role and issues a presigned Cloudflare R2 URL, letting the browser upload straight to storage without routing heavy binaries through the Java API.",
    ],
  },
  decisions: {
    title: "Technical decisions",
    items: [
      {
        title: "Domain modeling and invariants in PostgreSQL 18",
        context:
          'Physical editions have alternate covers with distinct ISBNs, prices, and store links for the same volume, plus non-integer labels like "0.1" or "Extra". Storing them as flat text breaks sorting and duplicates data.',
        decision:
          "I split the model into series, volume, and cover variant. The display label is decoupled from a numeric sort key. Ownership is tracked per variant and reading progress per volume, with series status (incomplete, up to date, or complete) computed in a single place in the API. Critical invariants live in the schema via CHECK constraints, constraint triggers, pt_br_icu collation, and Hibernate Envers auditing.",
        tradeoff:
          "More discipline required in migrations (30 Flyway scripts) and queries, in exchange for preventing invalid states before they ever reach application code.",
      },
      {
        title: "CI-enforced end-to-end OpenAPI contract",
        context:
          "When a Java backend and TypeScript frontend evolve side by side in a monorepo, small DTO changes easily introduce silent client regressions.",
        decision:
          "Spring Boot controllers generate a versioned OpenAPI spec checked byte-for-byte in an integration test. The frontend generates TypeScript types (openapi-fetch) from that spec, and CI verifies both stay in sync while running Playwright E2E tests against the real API on every PR.",
        tradeoff:
          "API changes require updating the contract and client in the same pull request, drastically cutting integration bugs between backend and frontend.",
      },
      {
        title: "RBAC-protected direct cover uploads via presigned URLs",
        context:
          "Proxying image uploads through the Java API would tie up memory and bandwidth on the application server for pure storage work, while catalog mutations must remain strictly restricted.",
        decision:
          "Upload authorization is enforced through RBAC and limited to administrators: the API verifies the admin role and issues a short-lived presigned Cloudflare R2 URL, and the browser sends the image via PUT straight to object storage.",
        tradeoff:
          "Requires bucket CORS configuration and metadata checks when issuing the URL, while keeping the API lean, authorized, and predictable under load.",
      },
      {
        title: "Session-free public SSR + offline PWA",
        context:
          "The catalog must be crawlable and fast for anonymous visitors, while collectors checking shelves at bookstores need access to their collection even offline.",
        decision:
          "Public catalog SSR runs strictly anonymously (enabling shared caching and predictable responses), while the personal bookshelf ships as an installable PWA with offline access.",
        tradeoff:
          "Authenticated UI state hydrates after the initial HTML, requiring care to prevent layout shifts, in return for faster, simpler-to-cache public pages.",
      },
    ],
  },
  quality: {
    title: "Quality and observability",
    intro:
      "Even as a solo project, the delivery pipeline was built for high confidence on every release and quick diagnosis when issues surface.",
    highlights: [
      "Around 440 test files covering backend (JUnit 6, AssertJ, Mockito, MockMvc, and Testcontainers against real PostgreSQL 18) and frontend (Vitest plus Playwright E2E with axe accessibility checks against the real API).",
      "Automated CI gates for Spotless formatting, Checkstyle, OpenAPI contract verification, and JaCoCo coverage.",
      "Load tests written with k6 to validate catalog endpoints under concurrent traffic.",
      "Observability through OpenTelemetry (metrics, distributed traces, and traceId correlation in logs and errors) paired with Sentry across backend and frontend.",
    ],
  },
};
