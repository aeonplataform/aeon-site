import { PRODUCTS } from "@/lib/products";
import type { Answers, Flow } from "./types";

/**
 * Diagnóstico AEON Move. Perguntas em dados: o navegador e o servidor validam por este mesmo arquivo.
 * A análise (aeon-gestao, supabase/functions/aeon-lead-analysis/products/presence.js) lê estas frases: mudou aqui, muda lá e na versão.
 */
const SEM_PERFIL = "Ainda não tenho um perfil profissional";
const temPerfil = (a: Answers) => a.instagram !== SEM_PERFIL;

const MODALIDADES = {
  estrategia: "Estratégia: a AEON direciona e eu cuido da execução",
  gestao: "Gestão: a AEON direciona e também produz",
} as const;

export const presence: Flow = {
  product: "presence",
  version: "presence-3",
  minutes: 3,
  intro: {
    title: "Vamos conhecer a sua mensagem?",
    text: "Responda a algumas perguntas rápidas sobre o seu momento e receba, logo em seguida, uma primeira leitura estratégica da sua presença digital.",
    button: "Começar meu diagnóstico",
  },
  consent:
    "Autorizo a AEON a tratar minhas respostas e as imagens que eu enviar para preparar minha análise, que pode ter apoio de inteligência artificial e revisão da equipe, e para entrar em contato comigo sobre o resultado, conforme a Política de Privacidade. Posso revogar este consentimento a qualquer momento.",
  submit: "Ver meu diagnóstico",
  interest: {
    answer: (key) => (Object.hasOwn(MODALIDADES, key) ? { modalidade: MODALIDADES[key as keyof typeof MODALIDADES] } : {}),
    key: (a) => Object.entries(MODALIDADES).find(([, v]) => v === a.modalidade)?.[0],
  },
  topic: (a) => {
    const key = Object.entries(MODALIDADES).find(([, v]) => v === a.modalidade)?.[0];
    return key && `Modalidade de interesse: ${PRODUCTS.presence.interests![key]}.`;
  },
  steps: [
    { id: "nome", kind: "name", title: "Como podemos chamar você?", hint: "Escreva seu nome completo." },
    {
      id: "instagram",
      kind: "instagram",
      title: "Qual é o seu perfil no Instagram?",
      hint: "Usamos só para saber quem você é. Informar o perfil não nos dá acesso à sua conta, e nunca pedimos senha.",
      skip: SEM_PERFIL,
    },
    {
      id: "area",
      kind: "single",
      title: "Qual é sua área de atuação?",
      options: [
        "Mentoria",
        "Terapia ou psicologia",
        "Saúde",
        "Igreja ou ministério",
        "Autoria",
        "Educação",
        "Comunicação e palestras",
        "Empreendedorismo",
        "Outra",
      ],
      other: true,
    },
    {
      id: "mensagem",
      kind: "textarea",
      title: "Em uma frase, o que você comunica e para quem?",
      hint: "Não precisa ser perfeita. Escreva como falaria para alguém próximo.",
      skip: "Ainda não tenho clareza sobre isso",
      maxLength: 300,
    },
    {
      id: "frequencia",
      kind: "single",
      title: "Com que frequência você publica?",
      options: ["Toda semana", "Algumas vezes por mês", "Raramente", "Ainda não publico"],
      when: temPerfil,
    },
    {
      id: "funciona",
      kind: "multi",
      title: "O que já é verdade na sua comunicação?",
      hint: "Marque tudo o que fizer sentido hoje.",
      options: [
        "As pessoas entendem com facilidade o que eu faço",
        "Meu visual combina com o meu trabalho",
        "Sei o que publicar nas próximas semanas",
        "As pessoas respondem e conversam comigo",
        "Tenho um serviço, produto ou projeto definido",
        "Quem se interessa sabe qual é o próximo passo",
        "Nenhuma dessas, por enquanto",
      ],
      exclusive: "Nenhuma dessas, por enquanto",
    },
    {
      id: "dificuldades",
      kind: "multi",
      max: 3,
      title: "E o que mais tem sido difícil?",
      hint: "Escolha até três.",
      options: [
        "Explicar com clareza o que eu faço",
        "Ter um visual que represente meu trabalho",
        "Saber o que publicar",
        "Encontrar tempo ou equipe para produzir",
        "Gravar vídeos ou aparecer",
        "Criar conexão com o público",
        "Transformar interesse em oportunidades",
      ],
    },
    {
      id: "objetivo",
      kind: "single",
      title: "O que você mais deseja construir nos próximos meses?",
      options: [
        "Ter mais reconhecimento na minha área",
        "Atrair clientes, alunos ou pacientes",
        "Lançar um projeto, livro ou produto",
        "Reunir e fortalecer uma comunidade",
        "Publicar com constância e direção",
        "Outro",
      ],
      other: true,
    },
    {
      id: "modalidade",
      kind: "single",
      title: "Como você imagina a AEON ao seu lado?",
      hint: "Se você já escolheu uma modalidade na página, ela aparece marcada. Pode mudar.",
      options: [MODALIDADES.estrategia, MODALIDADES.gestao, "Ainda não sei, quero uma orientação"],
    },
    {
      id: "materiais",
      kind: "files",
      title: "Quer enviar imagens do seu perfil?",
      hint: "Até três capturas de tela ajudam a nossa equipe a aprofundar a análise. Envie só o que for seu e evite conversas, nomes ou dados de outras pessoas.",
      optional: true,
      max: 3,
      when: temPerfil,
    },
    { id: "whatsapp", kind: "phone", title: "Qual é o seu melhor WhatsApp?", hint: "Com o código de área. É por ele que a nossa equipe continua essa conversa." },
    { id: "email", kind: "email", title: "Qual é o seu e-mail?" },
  ],
};
