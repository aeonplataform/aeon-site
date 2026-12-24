import type { Flow } from "./types";

/** Candidatura ao 12 Vozes. A seleção é feita por pessoas da equipe AEON, nunca automaticamente. */
export const dozevozes: Flow = {
  product: "12vozes",
  version: "4",
  minutes: 4,
  intro: {
    title: "Queremos conhecer a mulher por trás da mensagem.",
    text: "Responda às próximas perguntas para que possamos conhecer sua história e compreender o que deseja construir através da sua voz.",
    button: "Começar minha candidatura",
  },
  consent:
    "Autorizo a AEON a tratar os dados desta candidatura, incluindo o que eu escolher contar sobre minha história e minha fé, para avaliar meu perfil e entrar em contato sobre o 12 Vozes, conforme a Política de Privacidade. Posso revogar esta autorização a qualquer momento.",
  submit: "Enviar minha candidatura",
  steps: [
    { id: "nome", kind: "name", title: "Qual é o seu nome completo?" },
    { id: "idade", kind: "number", title: "Qual é a sua idade?", hint: "A participação é para mulheres a partir de 18 anos.", min: 18, max: 110 },
    { id: "cidade", kind: "text", title: "Em qual cidade e estado você mora?", placeholder: "Ex.: Campinas, SP" },
    { id: "whatsapp", kind: "phone", title: "Qual é o seu WhatsApp?" },
    { id: "instagram", kind: "instagram", title: "Qual é o seu Instagram?", skip: "Não uso Instagram" },
    {
      id: "trajetoria",
      kind: "textarea",
      title: "Conte um pouco sobre você e o momento que está vivendo.",
      hint: "Poucas linhas já bastam. Compartilhe apenas o que se sentir confortável em contar.",
    },
    {
      id: "mensagem",
      kind: "textarea",
      title: "Qual mensagem ou história você deseja compartilhar com outras mulheres?",
      hint: "Basta indicar o tema. Você não precisa contar nada íntimo aqui.",
    },
    { id: "motivo", kind: "textarea", title: "Por que você deseja participar da coautoria de Chamadas para Mais?" },
    {
      id: "disponibilidade",
      kind: "single",
      title: "Você tem disponibilidade para o acompanhamento online e o lançamento presencial?",
      hint: "O acompanhamento dura cerca de quatro meses. O lançamento está previsto para abril ou maio de 2027.",
      options: ["Sim, para os dois", "Sim para o online, mas preciso da data do lançamento", "Preciso conhecer as datas para confirmar", "Não neste momento"],
    },
  ],
};
