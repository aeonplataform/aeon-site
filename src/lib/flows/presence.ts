import type { Answers, Flow } from "./types";

/** Diagnóstico AEON Move. Perguntas em dados: o navegador e o servidor validam por este mesmo arquivo. */
const SEM_PERFIL = "Ainda não tenho um perfil profissional";
const temPerfil = (a: Answers) => a.instagram !== SEM_PERFIL;
const jaProduz = (a: Answers) => a.producao !== "Ainda não comecei";

export const presence: Flow = {
  product: "presence",
  version: "presence-2",
  minutes: 6,
  intro: {
    title: "Vamos conhecer a sua mensagem?",
    text: "Em poucos minutos, queremos conhecer sua atuação, seu momento e a maneira como você tem se comunicado. A partir das suas respostas, vamos identificar oportunidades para desenvolver sua presença digital.",
    button: "Começar meu diagnóstico",
  },
  consent:
    "Autorizo a AEON a tratar minhas respostas e as imagens que eu enviar para preparar minha análise, com apoio de inteligência artificial e revisão da equipe, e para entrar em contato comigo sobre o resultado, conforme a Política de Privacidade. Posso revogar este consentimento a qualquer momento.",
  steps: [
    { id: "nome", kind: "name", title: "Como podemos chamar você?", hint: "Escreva seu nome completo." },
    { id: "whatsapp", kind: "phone", title: "Qual é o seu melhor WhatsApp?", hint: "Com o código de área." },
    { id: "email", kind: "email", title: "Qual é o seu e-mail?" },
    {
      id: "instagram",
      kind: "instagram",
      title: "Qual é o seu perfil no Instagram?",
      hint: "Pode ser o nome de usuário ou o link. Usamos só para saber quem você é: informar o perfil não nos dá acesso à sua conta, e nunca pedimos senha.",
      skip: SEM_PERFIL,
    },
    {
      id: "area",
      kind: "single",
      title: "Qual é sua área de atuação?",
      options: [
        "Liderança ministerial",
        "Pastoral",
        "Terapia ou psicologia",
        "Mentoria",
        "Autoria",
        "Educação",
        "Empreendedorismo",
        "Saúde",
        "Comunicação e palestras",
        "Igreja ou organização",
        "Outra",
      ],
      other: true,
    },
    {
      id: "mensagem",
      kind: "textarea",
      title: "Se você pudesse resumir aquilo que comunica em uma frase, o que diria?",
      hint: "Não precisa ser perfeita. Escreva como falaria para alguém próximo.",
      skip: "Ainda não tenho clareza sobre isso",
    },
    {
      id: "publico",
      kind: "textarea",
      title: "Quem você mais deseja alcançar?",
      hint: "Conte quem é essa pessoa e o que ela está vivendo.",
    },
    {
      id: "producao",
      kind: "single",
      title: "Como funciona sua produção de conteúdo atualmente?",
      options: ["Produzo tudo sozinha", "Tenho ajuda pontual", "Tenho uma equipe", "Produzo de maneira irregular", "Ainda não comecei"],
    },
    {
      id: "frequencia",
      kind: "single",
      title: "Com que frequência você publica?",
      options: ["Diariamente", "Algumas vezes por semana", "Algumas vezes por mês", "Raramente", "Ainda não publico"],
      when: jaProduz,
    },
    {
      id: "dificuldades",
      kind: "multi",
      max: 3,
      title: "O que mais dificulta sua comunicação hoje?",
      hint: "Escolha até três.",
      options: [
        "Falta de clareza sobre meu posicionamento",
        "Não sei o que publicar",
        "Tenho dificuldade para transformar ideias em conteúdos",
        "Não consigo criar conexão com meu público",
        "Tenho dificuldade para gravar vídeos",
        "Minha identidade visual não representa meu trabalho",
        "Não tenho tempo para produzir",
        "Não tenho uma equipe",
        "Produzo, mas não vejo resultados relevantes",
        "Não sei como transformar minha audiência em oportunidades",
      ],
    },
    {
      id: "ofertas",
      kind: "multi",
      title: "Quais serviços, produtos ou projetos você possui atualmente?",
      hint: "Escolha quantos quiser.",
      options: ["Atendimentos", "Mentorias", "Cursos", "Livros", "Palestras", "Ministério", "Comunidade", "Empresa", "Outro", "Ainda não possuo"],
      other: true,
      exclusive: "Ainda não possuo",
    },
    {
      id: "objetivo",
      kind: "textarea",
      title: "O que você gostaria de construir ou alcançar nos próximos seis meses?",
    },
    {
      id: "apoio",
      kind: "single",
      title: "Qual tipo de apoio faz mais sentido para você?",
      options: [
        "Preciso de estratégia e direcionamento",
        "Preciso de estratégia e produção de conteúdos",
        "Quero uma equipe cuidando da minha comunicação",
        "Ainda não sei. Quero entender as possibilidades",
      ],
    },
    {
      id: "investimento",
      kind: "single",
      title: "Como está seu planejamento de investimento mensal para desenvolver sua presença digital?",
      options: [
        "Já tenho um valor mensal definido",
        "Tenho uma ideia de valor e quero avaliar a proposta",
        "Quero conhecer a proposta antes de definir",
        "Estou avaliando possibilidades",
      ],
    },
    {
      id: "materiais",
      kind: "files",
      title: "Quer enviar imagens do seu perfil?",
      hint: "Até três capturas de tela do perfil ou dos insights do Instagram ajudam a deixar a análise mais precisa. Envie só o que for seu e evite conversas, nomes ou dados de outras pessoas.",
      optional: true,
      max: 3,
      when: temPerfil,
    },
  ],
};
