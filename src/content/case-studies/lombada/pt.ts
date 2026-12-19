import type { CaseStudyCopy } from "../types";

/** Reference copy: the other languages are typed against its exact shape. */
export const pt = {
  metaTitle: "Lombada — Estudo de Caso | Raniery Goulart",
  metaDescription:
    "Arquitetura, modelagem de dados em PostgreSQL 18, contrato OpenAPI no CI e decisões técnicas do Lombada.",
  title: "Lombada",
  subtitle:
    "Catálogo e rastreador de volumes físicos de mangá publicados no Brasil, construído com Java 25, Spring Boot 4, PostgreSQL 18 e Next.js.",
  facts: [
    { label: "Back-end", value: "Java 25 · Spring Boot 4" },
    { label: "Banco", value: "PostgreSQL 18 · 30 migrations" },
    { label: "Front-end", value: "Next.js 16 · SSR · PWA" },
    { label: "Qualidade", value: "~440 arquivos de teste · k6" },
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
      "Diagrama de arquitetura do Lombada: o navegador acessa o front-end Next.js e a API Spring Boot, faz login no Google e, para administradores, envia capas direto ao Cloudflare R2 com uma URL pré-assinada pela API; o Next.js chama a API para renderizar páginas públicas, lê as capas do R2 e envia erros ao Sentry; a API acessa o PostgreSQL 18, busca no Google as chaves que validam o login e envia telemetria via OpenTelemetry e erros ao Sentry.",
    diagramCaption:
      "Cada seta vai de quem inicia a chamada até quem a recebe. A linha tracejada é o upload restrito a administradores.",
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
      storageSub: "Capas · object storage",
      authTitle: "Google Identity",
      authSub: "Sign-in · JWKS",
      obsTitle: "OTel + Sentry",
      obsSub: "Métricas, traces, erros",
      edgeHttps: "HTTPS",
      edgeSsr: "SSR anônimo",
      edgeRest: "REST · OpenAPI",
      edgeAuth: "JWKS",
      edgeSql: "SQL · JPA",
      edgeObs: "OTLP · erros",
      edgeLogin: "Login",
      edgeErrors: "Erros",
      edgeCovers: "GET · capas",
      edgeUpload: "PUT · URL pré-assinada (admin)",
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
          "Mais rigor nas migrations (30 scripts Flyway) e nas queries, em troca de eliminar estados inválidos antes mesmo de chegarem à camada de aplicação.",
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
      "Cerca de 440 arquivos de teste cobrindo o back-end (JUnit 6, AssertJ, Mockito, MockMvc e Testcontainers com PostgreSQL 18 real) e o front-end (Vitest e Playwright E2E com verificações de acessibilidade axe contra a API real).",
      "Verificações automáticas no CI com Spotless, Checkstyle, validação do contrato OpenAPI e cobertura com JaCoCo.",
      "Testes de carga com k6 para medir o comportamento das rotas de catálogo sob concorrência.",
      "Observabilidade com OpenTelemetry (métricas, traces e correlação de traceId nos logs e erros) e captura de exceções com Sentry no front-end e no back-end.",
    ],
  },
} as const satisfies CaseStudyCopy;
