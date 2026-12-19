import type { CaseStudySlug } from "@/content/profile";
import type { Locale } from "@/i18n/config";

export type CaseStudyDecision = {
  title: string;
  context: string;
  decision: string;
  tradeoff: string;
};

export type CaseStudyCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  facts: readonly { label: string; value: string }[];
  problem: {
    title: string;
    paragraphs: readonly string[];
  };
  architecture: {
    title: string;
    intro: string;
    diagramAriaLabel: string;
    diagramCaption: string;
    diagram: {
      browserTitle: string;
      browserSub: string;
      webTitle: string;
      webSub: string;
      apiTitle: string;
      apiSub: string;
      dbTitle: string;
      dbSub: string;
      storageTitle: string;
      storageSub: string;
      authTitle: string;
      authSub: string;
      obsTitle: string;
      obsSub: string;
      edgeHttps: string;
      edgeSsr: string;
      edgeRest: string;
      edgeAuth: string;
      edgeSql: string;
      edgeObs: string;
      edgePresign: string;
      edgeUpload: string;
    };
    highlights: readonly string[];
  };
  decisions: {
    title: string;
    items: readonly CaseStudyDecision[];
  };
  quality: {
    title: string;
    intro: string;
    highlights: readonly string[];
  };
};

const lombada: Record<Locale, CaseStudyCopy> = {
  pt: {
    metaTitle: "Lombada — Estudo de Caso | Raniery Goulart",
    metaDescription:
      "Arquitetura, modelagem de dados em PostgreSQL 18, contrato OpenAPI no CI e decisões técnicas do Lombada.",
    title: "Lombada",
    subtitle:
      "Catálogo e rastreador de volumes físicos de mangá publicados no Brasil, construído com Java 25, Spring Boot 4, PostgreSQL 18 e Next.js.",
    facts: [
      { label: "Back-end", value: "Java 25 · Spring Boot 4" },
      { label: "Banco", value: "PostgreSQL 18 · 28 migrations" },
      { label: "Front-end", value: "Next.js 16 · SSR · PWA" },
      { label: "Qualidade", value: "~300 arquivos de teste · k6" },
    ],
    problem: {
      title: "O problema",
      paragraphs: [
        "Colecionadores de mangá no Brasil dependem de planilhas ou plataformas internacionais como o AniList, que acompanham apenas lançamentos japoneses ou em inglês. Nenhuma API pública cobre o catálogo físico nacional, com suas editoras, reimpressões, capas variantes e numerações fora do padrão.",
        "O Lombada nasceu para modelar esse domínio com precisão: um catálogo próprio de edições publicadas no Brasil, onde o leitor acompanha quais volumes já saíram, quais variantes possui na estante e o que já leu.",
      ],
    },
    architecture: {
      title: "Arquitetura",
      intro:
        "Monorepo dividido em API REST (Spring Boot), aplicação web (Next.js) e suíte de testes de carga (k6). O foco foi manter fronteiras claras entre renderização pública, regras de domínio no banco e tráfego de arquivos estáticos.",
      diagramAriaLabel:
        "Diagrama de arquitetura do Lombada: o navegador e PWA acessam o front-end Next.js e a API Spring Boot; o navegador envia capas direto para o Cloudflare R2 por URL pré-assinada; a API conecta ao PostgreSQL 18, valida login pelo Google e envia telemetria via OpenTelemetry e Sentry.",
      diagramCaption:
        "Visão geral das peças e fluxos principais, sem acoplamento à infraestrutura de hospedagem.",
      diagram: {
        browserTitle: "Navegador / PWA",
        browserSub: "Catálogo · PWA offline",
        webTitle: "Next.js 16",
        webSub: "SSR · cliente OpenAPI",
        apiTitle: "Spring Boot 4",
        apiSub: "Java 25 · REST · RBAC",
        dbTitle: "PostgreSQL 18",
        dbSub: "Flyway · Envers · ICU",
        storageTitle: "Cloudflare R2",
        storageSub: "Capas · PUT pré-assinado",
        authTitle: "Google Identity",
        authSub: "Sign-in · JWKS",
        obsTitle: "OTel + Sentry",
        obsSub: "Métricas, traces, erros",
        edgeHttps: "HTTPS",
        edgeSsr: "SSR anônimo",
        edgeRest: "REST · OpenAPI",
        edgeAuth: "JWKS",
        edgeSql: "SQL · JPA",
        edgeObs: "OTLP",
        edgePresign: "RBAC · URL",
        edgeUpload: "PUT direto (admin · RBAC)",
      },
      highlights: [
        "As páginas públicas do catálogo (home, busca, obra, volume e lançamentos) são renderizadas no servidor pelo Next.js sem acoplamento à sessão do usuário; dados pessoais da coleção carregam apenas no cliente autenticado.",
        "O login usa Google Identity apenas para provar identidade, enquanto a API gerencia sessões no servidor e aplica controle de acesso baseado em papéis (RBAC).",
        "Uploads de capas são restritos a administradores via RBAC: a API valida a permissão e emite uma URL pré-assinada do Cloudflare R2, permitindo o envio direto do navegador sem trafegar binários pesados pela API Java.",
      ],
    },
    decisions: {
      title: "Decisões técnicas",
      items: [
        {
          title: "Modelagem de domínio e invariantes no PostgreSQL 18",
          context:
            'Edições físicas têm capas alternativas com ISBN, preço e links diferentes para o mesmo volume, além de volumes numerados como "0.1" ou "Extra". Tratar tudo como texto simples quebra a ordenação e duplica dados.',
          decision:
            "Separei o modelo em obra, volume e variante de capa. O rótulo exibido do volume ficou desacoplado de uma chave numérica de ordenação. A posse é marcada por variante e a leitura por volume, com o estado da obra na estante (incompleta, em dia ou completa) calculado em um único ponto na API. Regras críticas vivem no schema com CHECK, constraint triggers, collation pt_br_icu e auditoria via Hibernate Envers.",
          tradeoff:
            "Mais rigor nas migrations (28 scripts Flyway) e nas queries, em troca de eliminar estados inválidos antes mesmo de chegarem à camada de aplicação.",
        },
        {
          title: "Contrato OpenAPI travado ponta a ponta no CI",
          context:
            "Com back-end Java e front-end TypeScript evoluindo juntos no mesmo monorepo, pequenas mudanças de DTO costumam quebrar silenciosamente o cliente.",
          decision:
            "Os controllers geram a especificação OpenAPI versionada no repositório e validada byte a byte em teste de integração. O front gera os tipos TypeScript (openapi-fetch) a partir desse arquivo, e o CI valida o sincronismo e executa testes E2E com Playwright contra a API real no mesmo PR.",
          tradeoff:
            "Alterações na API exigem atualizar contrato e cliente no mesmo pull request, mas reduzem drasticamente regressões entre back-end e front-end.",
        },
        {
          title: "Upload direto de capas via URL pré-assinada com RBAC",
          context:
            "Receber uploads de imagens pela API Java consumiria memória e largura de banda do servidor de aplicação para um trabalho puramente de armazenamento, além de exigir controle estrito de quem pode alterar o catálogo.",
          decision:
            "A geração de upload é protegida por RBAC e restrita a administradores: a API valida o papel do usuário e emite uma URL pré-assinada de curta duração do Cloudflare R2; o navegador envia a imagem via PUT direto ao object storage.",
          tradeoff:
            "Exige configuração de CORS no bucket e validação de metadados na emissão da URL, mas mantém a API enxuta, segura e previsível sob carga.",
        },
        {
          title: "SSR público desacoplado de sessão + PWA offline",
          context:
            "O catálogo precisa ser indexável e rápido para visitantes anônimos, enquanto quem usa a estante em livrarias e bancas precisa consultar o que já tem mesmo sem sinal.",
          decision:
            "Mantive o SSR do catálogo 100% anônimo (permitindo cache compartilhado e respostas previsíveis) e implementei a estante como PWA instalável com acesso offline.",
          tradeoff:
            "O estado autenticado da página de obra hidrata após o HTML inicial, exigindo cuidado para evitar saltos de layout, em troca de páginas públicas muito mais rápidas e simples de cachear.",
        },
      ],
    },
    quality: {
      title: "Qualidade e observabilidade",
      intro:
        "Mesmo sendo um projeto solo, o pipeline foi desenhado para dar confiança em cada release e visibilidade rápida quando algo sai do esperado.",
      highlights: [
        "Cerca de 300 arquivos de teste cobrindo o back-end (JUnit 6, AssertJ, Mockito, MockMvc e Testcontainers com PostgreSQL 18 real) e o front-end (Vitest e Playwright E2E com verificações de acessibilidade axe contra a API real).",
        "Verificações automáticas no CI com Spotless, Checkstyle, validação do contrato OpenAPI e cobertura com JaCoCo.",
        "Testes de carga com k6 para medir o comportamento das rotas de catálogo sob concorrência.",
        "Observabilidade com OpenTelemetry (métricas, traces e correlação de traceId nos logs e erros) e captura de exceções com Sentry no front-end e no back-end.",
      ],
    },
  },
  en: {
    metaTitle: "Lombada — Case Study | Raniery Goulart",
    metaDescription:
      "Architecture, PostgreSQL 18 data modeling, CI-enforced OpenAPI contracts, and engineering trade-offs behind Lombada.",
    title: "Lombada",
    subtitle:
      "Catalog and collection tracker for physical manga volumes published in Brazil, built with Java 25, Spring Boot 4, PostgreSQL 18, and Next.js.",
    facts: [
      { label: "Backend", value: "Java 25 · Spring Boot 4" },
      { label: "Database", value: "PostgreSQL 18 · 28 migrations" },
      { label: "Frontend", value: "Next.js 16 · SSR · PWA" },
      { label: "Quality", value: "~300 test files · k6" },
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
        "Lombada architecture diagram: the browser and PWA talk to the Next.js frontend and Spring Boot API; the browser uploads covers directly to Cloudflare R2 via presigned URLs; the API connects to PostgreSQL 18, verifies Google sign-in, and emits telemetry to OpenTelemetry and Sentry.",
      diagramCaption:
        "Core components and request flows, independent of hosting infrastructure.",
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
        storageSub: "Covers · presigned PUT",
        authTitle: "Google Identity",
        authSub: "Sign-in · JWKS",
        obsTitle: "OTel + Sentry",
        obsSub: "Metrics, traces, errors",
        edgeHttps: "HTTPS",
        edgeSsr: "Public SSR",
        edgeRest: "REST · OpenAPI",
        edgeAuth: "JWKS",
        edgeSql: "SQL · JPA",
        edgeObs: "OTLP",
        edgePresign: "RBAC · URL",
        edgeUpload: "Direct PUT (admin · RBAC)",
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
            "More discipline required in migrations (28 Flyway scripts) and queries, in exchange for preventing invalid states before they ever reach application code.",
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
        "Around 300 test files covering backend (JUnit 6, AssertJ, Mockito, MockMvc, and Testcontainers against real PostgreSQL 18) and frontend (Vitest plus Playwright E2E with axe accessibility checks against the real API).",
        "Automated CI gates for Spotless formatting, Checkstyle, OpenAPI contract verification, and JaCoCo coverage.",
        "Load tests written with k6 to validate catalog endpoints under concurrent traffic.",
        "Observability through OpenTelemetry (metrics, distributed traces, and traceId correlation in logs and errors) paired with Sentry across backend and frontend.",
      ],
    },
  },
};

const caseStudies: Record<CaseStudySlug, Record<Locale, CaseStudyCopy>> = {
  lombada,
};

export function isCaseStudySlug(value: string): value is CaseStudySlug {
  return value in caseStudies;
}

export function getCaseStudy(
  slug: CaseStudySlug,
  locale: Locale
): CaseStudyCopy {
  return caseStudies[slug][locale];
}
