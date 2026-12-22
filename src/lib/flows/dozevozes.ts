import type { Flow } from "./types";

/** Candidatura ao 12 Vozes. A seleção é feita por pessoas da equipe AEON, nunca automaticamente. */
export const dozevozes: Flow = {
  product: "12vozes",
  version: "1",
  minutes: 8,
  intro: {
    title: "Queremos conhecer a mulher por trás da mensagem.",
    text: "São 15 perguntas. Responda com calma, do seu jeito. Não existe resposta certa e você não precisa ter nada escrito.",
    button: "Começar minha candidatura",
  },
  consent:
    "Autorizo a AEON a tratar os dados desta candidatura, incluindo o que eu escolher contar sobre minha história e minha fé, para avaliar meu perfil e entrar em contato sobre o 12 Vozes, conforme a Política de Privacidade. Posso revogar esta autorização a qualquer momento.",
  submit: "Enviar minha candidatura",
  steps: [
    { id: "nome", kind: "name", title: "Qual é o seu nome completo?" },
    { id: "idade", kind: "number", title: "Qual é a sua idade?", hint: "A participação é para mulheres a partir de 18 anos.", min: 18, max: 110 },
    { id: "cidade", kind: "text", title: "Em que cidade e estado você mora?", placeholder: "Ex.: Campinas, SP" },
    { id: "whatsapp", kind: "phone", title: "Qual é o seu WhatsApp?" },
    { id: "email", kind: "email", title: "Qual é o seu e-mail?" },
    { id: "instagram", kind: "instagram", title: "Qual é o seu Instagram?", skip: "Não uso Instagram" },
    {
      id: "trajetoria",
      kind: "textarea",
      title: "Conte brevemente sobre você e sua trajetória.",
      hint: "Alguns parágrafos são suficientes. Compartilhe apenas o que se sentir confortável em contar.",
    },
    { id: "mensagem", kind: "textarea", title: "Qual mensagem você sente que deseja compartilhar com outras mulheres?" },
    {
      id: "escrita",
      kind: "single",
      title: "Você já teve alguma experiência com escrita?",
      options: [
        "Ainda não, seria a primeira vez",
        "Escrevo para mim: diários, reflexões, estudos",
        "Já compartilhei textos em redes, blogs ou devocionais",
        "Já participei de uma obra coletiva",
        "Já publiquei um livro",
      ],
    },
    {
      id: "tema",
      kind: "textarea",
      title: "Sobre qual tema você gostaria de escrever seu capítulo?",
      skip: "Ainda não defini o tema",
    },
    { id: "desenvolver", kind: "textarea", title: "O que você deseja desenvolver durante essa jornada?" },
    { id: "motivo", kind: "textarea", title: "Por que você gostaria de fazer parte do movimento 12 Vozes?" },
    {
      id: "disponibilidade_online",
      kind: "single",
      title: "Você tem disponibilidade para participar do acompanhamento online durante aproximadamente quatro meses?",
      options: ["Sim, tenho disponibilidade", "Preciso conhecer as datas para confirmar", "Não neste momento"],
    },
    {
      id: "disponibilidade_summit",
      kind: "single",
      title: "Você tem disponibilidade para participar de um evento presencial em São Paulo, previsto para abril ou maio de 2027?",
      options: ["Sim, tenho disponibilidade", "Preciso da data exata para confirmar", "Não neste momento"],
    },
    {
      id: "investimento",
      kind: "single",
      title: "Você está considerando investir em um programa de desenvolvimento autoral e coautoria na faixa de R$ 3.999 a R$ 4.999?",
      options: ["Sim, estou considerando", "Tenho interesse, mas preciso conhecer as condições", "Não neste momento"],
    },
  ],
};
