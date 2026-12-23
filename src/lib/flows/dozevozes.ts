import type { Flow } from "./types";

/** Candidatura ao 12 Vozes. A seleção é feita por pessoas da equipe AEON, nunca automaticamente. */
export const dozevozes: Flow = {
  product: "12vozes",
  version: "3",
  minutes: 6,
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
    { id: "email", kind: "email", title: "Qual é o seu e-mail?" },
    { id: "instagram", kind: "instagram", title: "Qual é o seu Instagram?", skip: "Não uso Instagram" },
    {
      id: "trajetoria",
      kind: "textarea",
      title: "Conte um pouco sobre você e o momento que está vivendo.",
      hint: "Alguns parágrafos são suficientes. Compartilhe apenas o que se sentir confortável em contar.",
    },
    { id: "mensagem", kind: "textarea", title: "Qual mensagem você sente que precisa compartilhar com outras mulheres?" },
    {
      id: "testemunho",
      kind: "textarea",
      title: "Existe alguma experiência ou testemunho que gostaria de transformar em um capítulo?",
      hint: "Basta indicar o tema. Você não precisa contar nada íntimo aqui.",
      skip: "Ainda não sei ou prefiro contar depois",
    },
    {
      id: "relacao_escrita",
      kind: "single",
      title: "Você já escreveu algum livro ou possui o desejo de escrever?",
      options: ["Já escrevi um livro", "Já participei de um livro com outras pessoas", "Ainda não escrevi, mas tenho esse desejo", "Nunca havia pensado nisso até agora"],
    },
    { id: "motivo", kind: "textarea", title: "O que despertou seu interesse pelo movimento Chamadas para Mais?" },
    {
      id: "disponibilidade",
      kind: "single",
      title:
        "Você tem disponibilidade para participar de um acompanhamento online durante os próximos meses e do encontro presencial previsto para abril ou maio de 2027?",
      options: ["Sim, para os dois", "Sim para o online, mas preciso da data do encontro", "Preciso conhecer as datas para confirmar", "Não neste momento"],
    },
    {
      id: "condicoes",
      kind: "single",
      title: "Caso seja selecionada, você está disposta a conhecer as condições de investimento para participar dessa experiência?",
      options: ["Sim, quero conhecer", "Tenho interesse, mas ainda tenho dúvidas", "Não neste momento"],
    },
  ],
};
