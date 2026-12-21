import type { Dictionary } from "../types";

/** Reference copy: the other languages are typed against its exact shape. */
export const pt = {
  meta: {
    title: "Raniery Goulart — Engenheiro de Software Back-end",
    description:
      "Engenheiro de software back-end especializado em Java e Go. APIs REST, microsserviços, Kubernetes, Kong e mensageria.",
    ogAlt: "Raniery Goulart, engenheiro de software back-end",
  },
  a11y: {
    skipToContent: "Pular para o conteúdo",
    homeLink: "página inicial",
    primaryNav: "Navegação principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    switchToDark: "Ativar tema escuro",
    switchToLight: "Ativar tema claro",
    opensInNewTab: "(abre em nova aba)",
    backToTop: "Voltar ao topo",
  },
  common: {
    present: "atual",
    stackLabel: "Tecnologias",
    downloadCv: "Baixar currículo",
  },
  language: { switchLabel: "Read this page in English", short: "EN" },
  nav: {
    about: "Sobre",
    experience: "Experiência",
    projects: "Projetos",
    skills: "Habilidades",
    education: "Formação",
    contact: "Contato",
  },
  hero: {
    role: "Engenheiro de Software Back-end",
    headline:
      "Desenvolvo APIs e microsserviços em Go e Java, com foco em arquitetura, performance e sistemas de grande escala.",
    location: "3+ anos · Brasil · Remoto (UTC−3)",
    current: "Atualmente na Engineering do Brasil",
    ctaProjects: "Ver projetos",
  },
  about: {
    title: "Sobre",
    paragraphs: [
      "Engenheiro de software back-end em Java e Go. Desenvolvo e integro microsserviços via REST, gRPC, SOAP e RabbitMQ, com Kong e Kubernetes, e participo do plantão que os mantém em produção.",
      "Fora do trabalho, estudo System Design e IA generativa e mantenho projetos próprios em produção. Aberto a posições remotas de back-end, no Brasil ou no exterior, com foco em sistemas de grande escala, arquitetura, performance e aplicações com IA.",
    ],
    facts: [
      { label: "Foco", value: "Back-end · Java · Go" },
      { label: "Experiência", value: "3+ anos" },
      { label: "Localização", value: "Brasil · Remoto (UTC−3)" },
      { label: "Idiomas", value: "Português, Inglês" },
    ],
  },
  experience: {
    title: "Experiência",
    items: {
      engineering: {
        role: "Desenvolvedor de Software",
        company: "Engineering do Brasil",
        location: "São Paulo, SP (Remoto)",
        highlights: [
          "Reduzi a latência de uma requisição com entrada de ~22 mil linhas, em um microsserviço em produção, de **24,7s para 844ms (~29x mais rápida)**, ao identificar um gargalo O(n²) e reescrevê-lo em O(n), desbloqueando uma mudança que estourava o timeout.",
          "Desenvolvo APIs REST, orquestradores e middlewares em Go para serviços em produção, incluindo fluxos com até **30 milhões de requisições/dia**.",
          "Modernizei **22 serviços legados** até produção, validando em UAT, corrigindo Dockerfiles, Helm charts e SDKs incompatíveis e migrando seus pipelines do GitLab próprio da empresa para o GitLab.com.",
          "Apliquei **mais de 40 mudanças em produção** em janelas noturnas com **zero rollbacks** e atuo no plantão resolvendo incidentes dentro do SLA e sem escalações, isolando falhas em cascata com Kibana/Elastic e Grafana.",
          "Rastreei erros 401 recorrentes em dev/QA via X-Kong-Request-Id até rotas mal configuradas no Kong; corrigi **5 rotas** e publiquei um **runbook** para que outros engenheiros resolvam o problema de forma autônoma.",
        ],
      },
      empresa1: {
        role: "Desenvolvedor de Software (Estágio)",
        company: "Empresa 1",
        companyAbout:
          "Tecnologia de bilhetagem para transporte público em mais de 150 cidades",
        location: "Belo Horizonte, MG (Remoto)",
        highlights: [
          "Migrei relatórios de uma aplicação desktop legada em **C++** para o web app da empresa (Spring e AngularJS), dando aos clientes acesso pelo navegador.",
          "Reduzi em **30%** o tempo da consulta SQL de um relatório que estourava o timeout, viabilizando sua geração.",
          "Implementei APIs REST com Spring e Hibernate para integrar sistemas internos.",
          "Automatizei builds com Maven e migrações de banco com Liquibase.",
        ],
      },
    },
  },
  projects: {
    title: "Projetos",
    intro:
      "Uma seleção de projetos pessoais, de APIs back-end a produtos completos para web, mobile e desktop.",
    repo: "Repositório",
    privateRepo: "Repositório privado",
    site: "Site",
    caseStudy: "Estudo de caso",
    readCaseStudy: "Ler estudo de caso",
    otherProjects: "Outros projetos",
    items: {
      lombada: {
        summary:
          "Catálogo e tracker de mangás publicados no Brasil, em produção. API em Spring Boot, estante que funciona offline e ~440 arquivos de teste.",
        previewAlt:
          "Captura de tela da página inicial do Lombada mostrando o catálogo de mangás publicados no Brasil",
      },
      soundCapsule: {
        summary:
          "Gera cards compartilháveis (1080×1920) de estatísticas do Last.fm direto no navegador, em 11 idiomas. Atingiu 1K+ visitantes únicos na primeira semana com <0,1% de erro em ~8K invocações serverless.",
      },
      habits: {
        name: "Monitorador de Hábitos",
        summary:
          "Monorepo full stack com PWA em React e app Android em React Native, offline-first com SQLite e sincronização por outbox. API Hono em Cloudflare Workers/D1, contratos Zod/OpenAPI compartilhados, metas quantitativas e semanais e notificações push.",
      },
      mnemo: {
        summary:
          "Aplicativo desktop para organizar e assistir bibliotecas locais de vídeo sem mover nem renomear arquivos, com player integrado, progresso e backups. 19 releases publicadas (v2.9.0) e 900+ testes em Rust e TypeScript.",
      },
      poseMeme: {
        summary:
          "Reconhece 12 poses pela webcam em tempo real (~29 FPS em CPU comum) e associa memes sem treino via CLIP. Atinge 92% de acurácia em sessões não vistas (avaliação leave-one-session-out) e conta com 436 testes unitários.",
      },
    },
  },
  caseStudy: {
    eyebrow: "Estudo de caso",
    backToProjects: "Voltar aos projetos",
    visitSite: "Visitar site",
    contextLabel: "Problema",
    decisionLabel: "Decisão",
    tradeoffLabel: "Trade-off",
    nextTitle: "Próximo passo",
    nextLead:
      "Quer conversar sobre arquitetura back-end ou ver outros projetos?",
    contact: "Entrar em contato",
    diagram: {
      controlsLabel: "Controles do diagrama",
      panUp: "Mover para cima",
      panDown: "Mover para baixo",
      panLeft: "Mover para a esquerda",
      panRight: "Mover para a direita",
      zoomIn: "Aumentar zoom",
      zoomOut: "Diminuir zoom",
      resetZoom: "Resetar zoom e posição",
      expand: "Expandir em tela cheia",
      closeModal: "Fechar diagrama",
      hint: "Ctrl + scroll para zoom · arraste ou use os botões para mover",
      modalHint: "Scroll para zoom · arraste para mover · Esc para fechar",
    },
  },
  skills: {
    title: "Habilidades",
    groups: {
      languages: "Linguagens",
      backend: "Back-end",
      databases: "Bancos de dados",
      messaging: "Mensageria e integração",
      devops: "Infra e DevOps",
      observability: "Observabilidade e testes",
      frontend: "Front-end",
      ai: "IA / ML",
    },
  },
  education: {
    title: "Formação",
    inProgress: "em andamento",
    formerly: "antigo",
    items: {
      postgrad: {
        degree: "Pós-graduação em Engenharia de Software",
      },
      bachelor: { degree: "Bacharelado em Ciência da Computação" },
      technical: { degree: "Técnico em Eletroeletrônica" },
    },
    certificatesTitle: "Certificados",
    certificates: ["Desenvolvimento Web Full Stack — Curso.dev"],
    languagesTitle: "Idiomas",
    languages: [
      { name: "Português", level: "Nativo" },
      {
        name: "Inglês",
        level: "B2 (EF SET)",
      },
    ],
  },
  contact: {
    title: "Contato",
    lead: "Se quiser entrar em contato, o caminho mais rápido é por e-mail.",
    emailLabel: "Enviar e-mail",
    copyEmail: "Copiar e-mail",
    copied: "Copiado",
    copyFailed: "Não foi possível copiar",
  },
  notFound: {
    title: "Página não encontrada",
    lead: "O endereço pode ter mudado ou nunca ter existido.",
    backHome: "Ir para a página inicial",
  },
  footer: { note: "Feito com Next.js.", sourceCode: "Código-fonte" },
} as const satisfies Dictionary;
