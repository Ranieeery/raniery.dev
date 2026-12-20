import type { ResumeCopy } from "./types";

/** Reference copy: the other languages are typed against its exact shape. */
export const pt = {
  metaTitle: "Raniery Goulart — Currículo",
  location: "Contagem, MG · Remoto",
  summaryTitle: "Resumo",
  experienceTitle: "Experiência Profissional",
  educationTitle: "Formação Acadêmica",
  certificatesTitle: "Certificações e cursos",
  companyAbout: { empresa1: "bilhetagem para transporte público" },
  summary:
    "Engenheiro de Software Back-end (Java e Go) com mais de 3 anos de experiência em APIs REST, microsserviços e sistemas de alta escala em produção. Atuo em performance, modernização de legados e confiabilidade, incluindo plantão, e mantenho produtos próprios com usuários reais.",
  experience: {
    engineering: [
      "Reduzi a latência de uma requisição em produção (~22 mil linhas de entrada) de **24,7s para 844ms (~29x)** ao trocar um gargalo O(n²) por O(n), desbloqueando uma mudança que estourava o timeout.",
      "Desenvolvo em Go APIs REST, orquestradores e middlewares para até **30 milhões de requisições/dia**.",
      "Modernizei **22 serviços legados** até produção, validando em UAT, corrigindo Dockerfiles, Helm charts e SDKs incompatíveis e migrando seus pipelines do GitLab próprio da empresa para o GitLab.com.",
      "Apliquei **mais de 40 mudanças em produção** com **zero rollbacks** e atuo no plantão resolvendo incidentes dentro do SLA com Elasticsearch e Grafana.",
    ],
    empresa1: [
      "Migrei relatórios de uma aplicação desktop legada em **C++** para o web app da empresa (Spring e AngularJS), dando aos clientes acesso pelo navegador.",
      "Reduzi em **30%** o tempo da consulta SQL de um relatório que estourava o timeout, viabilizando sua geração.",
    ],
  },
  projects: {
    lombada:
      "Catálogo e tracker de mangás publicados no Brasil, em produção: API em Spring Boot com contrato OpenAPI verificado em CI, login com Google, rate limiting, cache, auditoria e ~440 arquivos de teste.",
    habits:
      "Monorepo full stack offline-first: PWA em React e app Android em React Native com SQLite e sincronização por outbox, API Hono em Cloudflare Workers/D1 e contratos Zod/OpenAPI compartilhados.",
    soundCapsule:
      "Gera cards compartilháveis (1080×1920) de estatísticas do Last.fm direto no navegador, em 11 idiomas. Atingiu 1K+ visitantes únicos na primeira semana com <0,1% de erro em ~8K invocações serverless.",
  },
} as const satisfies ResumeCopy;
