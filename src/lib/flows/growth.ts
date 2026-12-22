import { CONSENT_AI } from "./base";
import type { Answers, Flow } from "./types";

/** Resposta da pergunta de investimento que respeita quem ainda não está no momento. */
export const NOT_NOW = "Ainda não é o momento, mas quero conhecer os caminhos";
const NO_AUDIENCE = "Ainda não tenho";
const NO_OFFER = "Ainda não possuo";

const hasAudience = (a: Answers) => typeof a.audiencia === "string" && a.audiencia !== NO_AUDIENCE;
const hasInvested = (a: Answers) => typeof a.acompanhamento === "string" && a.acompanhamento.startsWith("Sim");

/** Aplicação do Growth: 16 perguntas, mais duas que só aparecem conforme a resposta anterior. */
export const growth: Flow = {
  product: "growth",
  version: "1",
  minutes: 7,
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
      title: "Conte um pouco sobre o que você desenvolve hoje.",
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
      id: "construir",
      kind: "textarea",
      title: "O que você mais deseja construir nos próximos doze meses?",
      maxLength: 900,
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
      id: "audiencia",
      kind: "single",
      title: "Você já possui uma audiência, comunidade ou base de clientes?",
      options: ["Sim, e ela participa do que eu faço", "Sim, mas quase não me comunico com ela", "Está começando a se formar", NO_AUDIENCE],
    },
    {
      id: "audiencia_detalhe",
      kind: "text",
      title: "Quem são essas pessoas e, mais ou menos, quantas?",
      hint: "Uma estimativa basta. Exemplo: 40 mulheres da igreja que acompanho toda semana.",
      optional: true,
      maxLength: 200,
      when: hasAudience,
    },
    {
      id: "equipe",
      kind: "single",
      title: "Você tem uma equipe ou trabalha individualmente?",
      options: ["Trabalho individualmente", "Tenho ajuda pontual", "Tenho uma equipe pequena", "Tenho uma equipe estruturada"],
    },
    {
      id: "acompanhamento",
      kind: "single",
      title: "Você já investiu em algum acompanhamento estratégico?",
      options: ["Sim, mais de uma vez", "Sim, uma vez", "Ainda não"],
    },
    {
      id: "acompanhamento_falta",
      kind: "text",
      title: "O que faltou nessa experiência?",
      hint: "Isso nos ajuda a entender o que faria diferença para você.",
      optional: true,
      maxLength: 200,
      when: hasInvested,
    },
    {
      id: "tempo",
      kind: "single",
      title: "Quanto tempo você consegue dedicar aos seus projetos por semana?",
      options: ["Até 2 horas", "De 3 a 5 horas", "De 6 a 10 horas", "Mais de 10 horas", "Ainda preciso organizar esse tempo"],
    },
    {
      id: "resultado",
      kind: "textarea",
      title: "Ao final de seis meses, qual seria o principal resultado para você?",
      maxLength: 600,
    },
    {
      id: "investimento",
      kind: "single",
      title: "O acompanhamento exige investimento mensal. Você está considerando investir em um acompanhamento assim para desenvolver seus projetos?",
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
    },
  ],
};
