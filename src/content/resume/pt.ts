import type { ResumeCopy } from "./types";

/** Reference copy: the other languages are typed against its exact shape. */
export const pt = {
  metaTitle: "Raniery Goulart — Currículo",
  location: "Contagem, MG · Remoto",
  summaryTitle: "Resumo",
  summary:
    "Engenheiro de Software Back-end especializado em Java e Go, com mais de 3 anos de experiência no desenvolvimento de APIs REST, microsserviços e integrações de sistemas com Spring Boot, Hibernate, Spring Security, gRPC, mensageria e Kong API Gateway em Kubernetes. Experiência com bancos de dados relacionais e NoSQL, CI/CD e observabilidade em produção, incluindo plantão. Atualmente estudo System Design e IA generativa e desenvolvo produtos próprios que rodam em produção com usuários reais.",
  experience: {
    engineering: [
      "Reduzi a latência de uma requisição com entrada de ~22 mil linhas, em um microsserviço em produção, de **24,7s para 844ms (~29x mais rápida)**, ao identificar um gargalo O(n²) e reescrevê-lo em O(n), desbloqueando uma mudança que estourava o timeout.",
      "Desenvolvo APIs REST, orquestradores e middlewares em Go para serviços em produção, incluindo fluxos com até **30 milhões de requisições/dia**.",
      "Modernizei **22 serviços legados** em UAT, corrigindo Dockerfiles, Helm charts e SDKs incompatíveis e migrando pipelines para o GitLab atual.",
      "Apliquei **mais de 40 mudanças em produção** em janelas noturnas com **zero rollbacks** e atuo no plantão resolvendo incidentes dentro do SLA e sem escalações, isolando falhas em cascata com Elastic e Grafana.",
      "Rastreei erros 401 recorrentes em dev/QA via X-Kong-Request-Id até rotas mal configuradas no Kong; corrigi **5 rotas** e publiquei um **runbook** para que outros engenheiros resolvam o problema de forma autônoma.",
    ],
    empresa1: [
      "Migração de uma aplicação legada em **C++ para a web** utilizando Spring Framework e AngularJS.",
      "Criação e otimização de consultas SQL em bancos de dados relacionais, reduzindo o tempo de resposta em **30%**.",
      "Implementação de APIs REST com Spring e Hibernate, integrando sistemas internos de maneira eficiente.",
      "Automação de builds com Maven e migrações de banco com Liquibase, garantindo CI/CD consistente.",
    ],
  },
  projects: {
    lombada:
      "Catálogo e tracker de mangás publicados no Brasil, em produção. API em Spring Boot com contrato OpenAPI compartilhado com o front-end e verificado em CI, login com Google, uploads pré-assinados, rate limiting, cache e histórico de auditoria. Estante que funciona offline e ~440 arquivos de teste, com Testcontainers e Playwright.",
    soundCapsule:
      "Gera cards compartilháveis (1080×1920) de estatísticas do Last.fm direto no navegador, em 11 idiomas. Atingiu 1K+ visitantes únicos na primeira semana com <0,1% de erro em ~8K invocações serverless.",
    habits:
      "Monorepo full stack com PWA em React e app Android em React Native, offline-first com SQLite e sincronização por outbox. API Hono em Cloudflare Workers/D1, contratos Zod/OpenAPI compartilhados, metas quantitativas e semanais e notificações push.",
    mnemo:
      "Aplicativo desktop para organizar e assistir bibliotecas locais de vídeo sem mover nem renomear arquivos, com player integrado, progresso e backups. 19 releases publicadas (v2.9.0) e 900+ testes em Rust e TypeScript.",
    poseMeme:
      "Reconhece 12 poses pela webcam em tempo real (~29 FPS em CPU comum) e associa memes sem treino via CLIP. Atinge 92% de acurácia em sessões não vistas (avaliação leave-one-session-out) e conta com 436 testes unitários.",
  },
} as const satisfies ResumeCopy;
