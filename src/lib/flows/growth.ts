import { CONSENT_AI } from "./base";
import type { Answers, Flow } from "./types";

/** Resposta da pergunta de investimento que respeita quem ainda não está no momento. */
export const NOT_NOW = "Ainda não é o momento, mas quero conhecer os caminhos";
const NO_OFFER = "Ainda não possuo";

const wantsToStart = (a: Answers) => a.investimento !== NOT_NOW;

/** Aplicação do Growth: 12 perguntas. A data de início só aparece para quem considera o acompanhamento agora. */
export const growth: Flow = {
  product: "growth",
  version: "2",
  minutes: 4,
  intro: {
    eyebrow: "Análise estratégica",
    title: "O que você deseja construir na sua próxima estação?",
    text: "Queremos conhecer sua trajetória, seus projetos e as oportunidades que deseja desenvolver.",
    button: "Começar minha análise",
  },
  consent: CONSENT_AI,
  submit: "Enviar minha análise",
  steps: [
    { id: "nome", kind: "name", title: "Qual é o seu nome completo?" },
    { id: "whatsapp", kind: "phone", title: "Qual é o seu WhatsApp?", hint: "É por ele que nossa equipe vai falar com você." },
    { id: "email", kind: "email", title: "E o seu melhor e-mail?" },
    {
      id: "instagram",
      kind: "instagram",
      title: "Onde podemos conhecer o seu trabalho?",
      hint: "Seu Instagram ou o endereço do seu site.",
      placeholder: "@seuperfil ou seusite.com.br",
      skip: "Ainda não tenho perfil nem site",
    },
    {
      id: "area",
      kind: "single",
      title: "Qual é a sua área de atuação?",
      options: [
        "Liderança ministerial ou pastoral",
        "Mentoria ou consultoria",
        "Terapia, psicologia ou saúde",
        "Educação",
        "Comunicação, palestras ou autoria",
        "Empreendedorismo",
        "Igreja ou organização",
        "Outra",
      ],
      other: true,
    },
    {
      id: "atuacao",
      kind: "textarea",
      title: "O que você faz hoje e quem você atende?",
      hint: "Do seu jeito. Duas ou três frases já ajudam.",
      maxLength: 900,
    },
    {
      id: "ofertas",
      kind: "multi",
      title: "Quais projetos, produtos ou serviços você já possui?",
      hint: "Pode marcar mais de um.",
      options: [
        "Atendimentos",
        "Mentoria",
        "Curso ou treinamento",
        "Livro",
        "Palestras ou ministrações",
        "Comunidade ou movimento",
        "Eventos",
        "Empresa",
        NO_OFFER,
        "Outro",
      ],
      other: true,
      exclusive: NO_OFFER,
    },
    {
      id: "equipe",
      kind: "single",
      title: "Como é a sua estrutura hoje?",
      options: ["Trabalho individualmente", "Tenho ajuda pontual", "Tenho uma equipe pequena", "Tenho uma equipe estruturada"],
    },
    {
      id: "desafio",
      kind: "single",
      title: "Qual é o seu principal desafio hoje?",
      options: [
        "Tenho muitas ideias e não sei o que priorizar",
        "Meu conhecimento ainda não está organizado em um método",
        "Não sei como transformar o que faço em produto ou oferta",
        "Já tenho um projeto, mas ele não cresce",
        "Começo e não consigo levar até o fim",
        "Faço tudo sozinha ou sozinho e não dou conta",
        "Outro",
      ],
      other: true,
    },
    {
      id: "construir",
      kind: "textarea",
      title: "O que você quer ver construído nos próximos doze meses?",
      hint: "Um projeto, um produto ou um resultado que faria diferença para você.",
      maxLength: 900,
    },
    {
      id: "investimento",
      kind: "single",
      title: "O Growth é um acompanhamento com investimento mensal. Você está considerando começar?",
      hint: "Sua resposta não encerra a conversa. Ela só nos ajuda a indicar o caminho certo.",
      options: ["Sim, estou considerando", "Talvez, quero entender melhor a proposta", NOT_NOW],
      note: (a) =>
        a.investimento === NOT_NOW ? "Tudo bem. Siga até o fim: podemos indicar outro caminho da AEON que combine com o seu momento." : undefined,
    },
    {
      id: "inicio",
      kind: "single",
      title: "Quando você gostaria de iniciar?",
      options: ["O quanto antes", "Nos próximos 30 dias", "Em dois ou três meses", "Ainda estou avaliando"],
      when: wantsToStart,
    },
  ],
};
