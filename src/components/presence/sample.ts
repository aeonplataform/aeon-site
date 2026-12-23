import type { ProductResult } from "@/lib/result";

/** Devolutiva de demonstração, com pessoa e respostas inventadas. Só abre fora do site oficial. */
const reading = {
  resumo:
    "Você já sabe o que carrega e com quem quer falar: mulheres que precisam se reorganizar depois de uma perda. A mentoria existe e tem gente chegando até ela. O que ainda não acompanha esse trabalho é o conteúdo, que aparece quando sobra tempo e não quando a sua mensagem precisa ser ouvida.",
  dimensoes: [
    { id: "clareza", nivel: "estruturado", leitura: "Sua frase diz a quem você serve e o que muda na vida dessa pessoa. É um bom ponto de partida para a bio, para as apresentações e para tudo o que vier depois." },
    { id: "narrativa", nivel: "direcionamento", leitura: "A mensagem está clara para você, mas ainda custa virar conteúdo. Falta um caminho que leve a ideia até o texto sem recomeçar do zero a cada publicação." },
    { id: "consistencia", nivel: "desenvolvimento", leitura: "As publicações acontecem algumas vezes por mês e dependem do seu fôlego na semana. Sem pauta definida, o tempo vai embora na decisão do que dizer." },
    { id: "conexao", nivel: "estruturado", leitura: "Você descreve com precisão o que essa mulher está vivendo. Quando esse olhar entra no conteúdo, ela se reconhece antes mesmo de saber o que você oferece." },
    { id: "autoridade", nivel: "estruturado", leitura: "A mentoria em andamento sustenta o que você ensina. O próximo cuidado é deixar esse trabalho mais visível para quem ainda não conhece você." },
    { id: "conversao", nivel: "direcionamento", leitura: "Existe algo a oferecer e um objetivo definido. O que falta é o trajeto entre a pessoa que lê e a pessoa que pergunta sobre a próxima turma." },
  ],
  fortes: [
    { titulo: "Uma mensagem que cabe em uma frase", texto: "Você consegue dizer em poucas palavras o que faz e para quem. Isso dá direção a todo o resto." },
    { titulo: "Um público que você conhece de perto", texto: "A descrição que você fez vem da convivência com essas mulheres, e é daí que nascem conteúdos com verdade." },
  ],
  gargalos: [
    { titulo: "Conteúdo sem pauta definida", texto: "Cada publicação começa do zero, e o esforço de decidir pesa mais do que o de escrever." },
    { titulo: "Ideias que ficam no rascunho", texto: "O que você ensina nos encontros ainda não chega ao digital em um formato que outras pessoas possam acompanhar." },
  ],
  oportunidades: [
    { titulo: "Reaproveitar o que já foi dito", texto: "Seus encontros e aulas podem dar origem a roteiros, carrosséis e textos sem que você precise criar tudo de novo." },
    { titulo: "Mostrar a jornada da mentoria", texto: "Explicar como o processo funciona ajuda quem está em dúvida a se imaginar dentro dele." },
    { titulo: "Um convite claro", texto: "Dizer com simplicidade qual é o próximo passo para quem quer caminhar com você." },
  ],
  direcionamento:
    "Comece por uma linha editorial pequena, com três temas que saiam direto da sua mensagem: o que essa mulher está sentindo, o que ela pode reorganizar agora e como é caminhar acompanhada. Com os temas definidos, a pergunta deixa de ser o que postar e passa a ser qual deles vem primeiro.",
  recomendacao: {
    caminho: "estrategia",
    texto: "Você pediu estratégia e direcionamento, e as suas respostas mostram que a base existe. O AEON Move Estratégia organiza posicionamento, pautas e roteiros para que você produza com clareza sobre o que dizer.",
  },
  confirmar: ["Como a sua bio e os seus destaques apresentam a mentoria hoje.", "Quais publicações já geraram conversa com possíveis alunas."],
};

export function sample(kind: string | undefined): ProductResult | null {
  if (process.env.VERCEL_ENV === "production" || !kind || !["pronta", "revisao", "processando"].includes(kind)) return null;
  return {
    firstName: "Marina",
    createdAt: "2026-12-22T15:00:00Z",
    status: kind as ProductResult["status"],
    result: kind === "pronta" ? reading : null,
    sources: ["Respostas do formulário", "2 imagens enviadas por você"],
  };
}
