import { CONSENT_PLAIN } from "./base";
import type { Answers, Flow } from "./types";

export const SOLUCOES = {
  "pagina-de-vendas": "Página de vendas",
  "site-institucional": "Site institucional",
  "identidade-visual": "Identidade visual",
  "plataforma-de-membros": "Plataforma de membros",
  "plataforma-de-gestao": "Plataforma de gestão",
  "ainda-nao-sei": "Ainda não sei",
} as const;
export type SolucaoSlug = keyof typeof SOLUCOES;

const PAGINA = SOLUCOES["pagina-de-vendas"];
const SITE = SOLUCOES["site-institucional"];
const MARCA = SOLUCOES["identidade-visual"];
const MEMBROS = SOLUCOES["plataforma-de-membros"];
const GESTAO = SOLUCOES["plataforma-de-gestao"];

const NOTA: Record<string, string> = {
  [MEMBROS]: "Vamos fazer algumas perguntas a mais para entender a plataforma.",
  [GESTAO]: "Vamos fazer algumas perguntas a mais para entender o sistema.",
  [SOLUCOES["ainda-nao-sei"]]: "Sem problema. Com as suas respostas, a equipe indica a solução mais adequada.",
};

const plataforma = (a: Answers) => a.solucao === MEMBROS || a.solucao === GESTAO;
const NENHUMA = "Nenhuma por enquanto";

export const studio: Flow = {
  product: "studio",
  version: "2",
  minutes: 3,
  intro: {
    title: "Conte o que você deseja construir.",
    text: "Com as suas respostas, nossa equipe prepara uma proposta para o seu projeto.",
    button: "Começar meu orçamento",
  },
  consent: CONSENT_PLAIN,
  submit: "Solicitar meu orçamento",
  steps: [
    { id: "nome", kind: "name", title: "Como podemos chamar você?" },
    { id: "whatsapp", kind: "phone", title: "Qual é o seu melhor WhatsApp?" },
    { id: "email", kind: "email", title: "Qual é o seu e-mail?" },
    {
      id: "instagram",
      kind: "instagram",
      title: "Qual é o seu Instagram ou site atual?",
      placeholder: "@seuperfil ou seusite.com.br",
      skip: "Ainda não tenho",
    },
    {
      id: "solucao",
      kind: "single",
      title: "O que você deseja desenvolver?",
      options: Object.values(SOLUCOES),
      note: (a) => (typeof a.solucao === "string" ? NOTA[a.solucao] : undefined),
    },

    // Soluções pontuais: uma pergunta para entender o tamanho do trabalho.
    {
      id: "pagina_oferta",
      kind: "single",
      title: "O que a página vai apresentar?",
      options: ["Mentoria", "Serviço", "Curso", "Evento", "Livro", "Outra"],
      other: true,
      when: (a) => a.solucao === PAGINA,
    },
    {
      id: "site_paginas",
      kind: "single",
      title: "Quantas páginas você imagina para o site?",
      options: ["Até quatro", "Mais de quatro", "Ainda não sei"],
      when: (a) => a.solucao === SITE,
    },
    {
      id: "marca_tipo",
      kind: "single",
      title: "A identidade visual é para quê?",
      options: ["Marca pessoal", "Empresa", "Ministério ou organização", "Livro ou projeto autoral"],
      when: (a) => a.solucao === MARCA,
    },

    // Plataformas: o que é preciso saber para avaliar tecnicamente.
    {
      id: "usuarios",
      kind: "single",
      title: "Quantas pessoas vão usar a plataforma?",
      hint: "Uma estimativa para o primeiro ano já ajuda.",
      options: ["Até 20", "De 21 a 100", "De 101 a 500", "Mais de 500", "Ainda não sei"],
      when: plataforma,
    },
    {
      id: "funcoes_membros",
      kind: "multi",
      title: "O que a área de membros precisa ter?",
      hint: "Escolha quantas quiser.",
      options: [
        "Área de boas-vindas",
        "Acesso individual",
        "Biblioteca de materiais",
        "Módulos de conteúdo",
        "Calendário de encontros",
        "Materiais para download",
        "Acompanhamento de progresso",
        "Outra",
      ],
      other: true,
      when: (a) => a.solucao === MEMBROS,
    },
    {
      id: "funcoes_gestao",
      kind: "multi",
      title: "O que o sistema precisa organizar?",
      hint: "Escolha quantas quiser.",
      options: [
        "Cadastro de clientes",
        "Projetos",
        "Painéis de acompanhamento",
        "CRM",
        "Checklists",
        "Formulários",
        "Biblioteca de documentos",
        "Tarefas",
        "Outra",
      ],
      other: true,
      when: (a) => a.solucao === GESTAO,
    },
    {
      id: "materiais",
      kind: "single",
      title: "Os conteúdos e materiais já estão prontos?",
      options: ["Sim, estão prontos", "Uma parte", "Ainda não"],
      when: plataforma,
    },
    {
      id: "integracoes",
      kind: "multi",
      title: "Precisa se conectar com algum serviço?",
      options: ["Pagamentos", "E-mail", "WhatsApp", "Agenda", "Videoconferência", "Outro", NENHUMA],
      other: true,
      exclusive: NENHUMA,
      when: plataforma,
    },
    {
      id: "tecnico",
      kind: "textarea",
      title: "Existe alguma necessidade técnica que devemos conhecer?",
      hint: "Por exemplo: níveis de acesso, dados de outro sistema ou um processo específico da equipe.",
      optional: true,
      maxLength: 1000,
      when: plataforma,
    },

    { id: "projeto", kind: "textarea", title: "Conte brevemente sobre o seu projeto.", hint: "O que é, para quem é e o que você espera dele.", maxLength: 1500 },
    { id: "identidade", kind: "single", title: "Você já possui identidade visual?", options: ["Sim, completa", "Tenho só o logotipo", "Tenho, mas quero refazer", "Ainda não tenho"] },
    { id: "prazo", kind: "single", title: "Qual é o seu prazo desejado?", options: ["O quanto antes", "Em até 30 dias", "Entre um e três meses", "Sem pressa, estou planejando"] },
    { id: "manutencao", kind: "single", title: "Você tem interesse em manutenção após a entrega?", options: ["Sim", "Talvez, quero entender melhor", "Não"] },
  ],
};
