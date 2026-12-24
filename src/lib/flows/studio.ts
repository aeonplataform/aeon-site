import { CONSENT_PLAIN } from "./base";
import type { Answers, Flow } from "./types";

export const SOLUCOES = {
  "pagina-de-vendas": "Página de vendas",
  "pagina-de-evento": "Página para evento ou conferência",
  "lancamento-de-livro": "Página de lançamento de livro",
  "site-institucional": "Site institucional",
  "site-pessoal": "Site pessoal ou portfólio",
  formulario: "Formulário de candidatura ou diagnóstico",
  branding: "Branding e identidade visual",
  "plataforma-de-membros": "Plataforma de membros",
  "plataforma-de-gestao": "Plataforma de gestão",
  "outra-plataforma": "Outra plataforma personalizada",
  acompanhamento: "Acompanhamento contínuo",
  complementares: "Serviços complementares",
  "ainda-nao-sei": "Ainda não sei",
} as const;
export type SolucaoSlug = keyof typeof SOLUCOES;

/** Solução que cada botão da página já deixa marcada. As chaves são as de `interests` em src/lib/products.ts. */
export const SOLUCAO_DO_INTERESSE: Record<string, SolucaoSlug> = {
  "pagina-de-vendas": "pagina-de-vendas",
  "site-institucional": "site-institucional",
  branding: "branding",
  plataforma: "outra-plataforma",
  acompanhamento: "acompanhamento",
  complementares: "complementares",
  "pagina-mentoria": "pagina-de-vendas",
  "pagina-evento": "pagina-de-evento",
  "site-igreja": "site-institucional",
  "lancamento-livro": "lancamento-de-livro",
  "pagina-curso": "pagina-de-vendas",
  "site-pessoal": "site-pessoal",
  "site-empresa": "site-institucional",
  formulario: "formulario",
  portfolio: "site-pessoal",
  "plataforma-de-membros": "plataforma-de-membros",
  "plataforma-de-gestao": "plataforma-de-gestao",
};

const PLATAFORMAS: readonly string[] = [SOLUCOES["plataforma-de-membros"], SOLUCOES["plataforma-de-gestao"], SOLUCOES["outra-plataforma"]];
const querPlataforma = (a: Answers) => Array.isArray(a.solucoes) && a.solucoes.some((s) => typeof s === "string" && PLATAFORMAS.includes(s));

export const studio: Flow = {
  product: "studio",
  version: "4",
  minutes: 3,
  intro: {
    title: "O que você deseja construir?",
    text: "Conte um pouco sobre a sua ideia. Nossa equipe lê as suas respostas e direciona a melhor solução para o seu projeto.",
    button: "Começar",
  },
  consent: CONSENT_PLAIN,
  submit: "Enviar meu projeto",
  topic: (a) => {
    const list = Array.isArray(a.solucoes) ? a.solucoes.filter((s) => typeof s === "string" && s !== SOLUCOES["ainda-nao-sei"]) : [];
    return list.length ? `Serviço de interesse: ${list.join(", ")}.` : undefined;
  },
  steps: [
    { id: "nome", kind: "name", title: "Qual é o seu nome completo?" },
    { id: "whatsapp", kind: "phone", title: "Qual é o seu melhor WhatsApp?" },
    { id: "email", kind: "email", title: "Qual é o seu e-mail?" },
    { id: "marca", kind: "text", title: "Qual é o nome da sua marca, empresa ou projeto?", maxLength: 160, skip: "Ainda não tem nome" },
    {
      id: "instagram",
      kind: "instagram",
      title: "Qual é o seu Instagram ou site?",
      placeholder: "@seuperfil ou seusite.com.br",
      skip: "Ainda não tenho",
    },
    {
      id: "solucoes",
      kind: "multi",
      title: "Qual solução você deseja desenvolver?",
      hint: "Pode escolher mais de uma.",
      options: Object.values(SOLUCOES),
      exclusive: SOLUCOES["ainda-nao-sei"],
    },
    {
      id: "necessidades",
      kind: "multi",
      title: "O que a sua plataforma precisa ter?",
      hint: "Escolha o que já imagina. Os detalhes ficam para a conversa.",
      options: ["Aulas e materiais", "Acesso individual para cada pessoa", "Clientes e projetos", "Tarefas e processos", "CRM", "Dashboards", "Pagamentos ou outras integrações", "Ainda não sei"],
      exclusive: "Ainda não sei",
      when: querPlataforma,
    },
    {
      id: "objetivo",
      kind: "single",
      title: "Qual é o principal objetivo do projeto?",
      options: [
        "Vender um produto ou serviço",
        "Apresentar meu trabalho ou minha marca",
        "Receber inscrições ou candidaturas",
        "Lançar um livro, curso ou evento",
        "Organizar clientes, alunos ou processos",
        "Outro",
      ],
      other: true,
    },
    { id: "identidade", kind: "single", title: "Você já possui identidade visual?", options: ["Sim, completa", "Tenho só o logotipo", "Tenho, mas quero refazer", "Ainda não tenho"] },
    { id: "dominio", kind: "single", title: "Você já possui domínio ou site?", options: ["Tenho domínio e site", "Tenho só o domínio", "Ainda não tenho", "Não sei dizer"] },
    { id: "prazo", kind: "single", title: "Qual é o seu prazo desejado?", options: ["O quanto antes", "Em até 30 dias", "Entre um e três meses", "Sem pressa, estou planejando"] },
    {
      id: "descricao",
      kind: "textarea",
      title: "Descreva brevemente o que você pretende construir.",
      hint: "O que é, para quem é e o que não pode faltar.",
      maxLength: 1500,
    },
  ],
};
