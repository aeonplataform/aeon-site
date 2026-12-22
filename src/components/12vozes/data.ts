/** Alturas das doze linhas: o mesmo desenho de onda aparece na página inteira. */
export const WAVE = [34, 62, 84, 58, 100, 74, 92, 48, 80, 66, 88, 38];

type Voice = { src: string; name: string; work: string; x: string };

/** Autoras já publicadas pela AEON, por posição na onda. As posições vazias são as vozes que ainda virão. */
export const VOICES: Record<number, Voice> = {
  1: { src: "voz-andressa-rabello", name: "Andressa Rabello", work: "Corrida da Vida", x: "48%" },
  2: { src: "voz-priscila-gonzaga", name: "Priscila Gonzaga", work: "Forte diante das afrontas", x: "42%" },
  4: { src: "voz-larissa-juliana", name: "Larissa Juliana", work: "Despertar da Noiva", x: "48%" },
  5: { src: "voz-zetty-solidade", name: "Zetty Solidade", work: "Do meu jeito ou do Dele?", x: "42%" },
  6: { src: "voz-juliana-ungaro", name: "Juliana Úngaro", work: "O Preço do Florescer", x: "48%" },
  8: { src: "voz-andrea-moreira", name: "Andrea Moreira", work: "Rainha Ovelha", x: "52%" },
  10: { src: "voz-regina-vilela", name: "Regina Vilela", work: "Organizar por Dentro", x: "48%" },
};

export const img = (name: string) => `/images/12vozes/${name}.webp`;

export type Stage = {
  title: string;
  image: { src: string; alt: string; caption?: string; position?: string };
  items: string[];
};

export const EXPERIENCE: Stage[] = [
  {
    title: "A mensagem",
    image: { src: img("escrita"), alt: "Mulher trabalhando em um texto no computador, em uma mesa clara", position: "50% 30%" },
    items: ["Desenvolvimento da mensagem", "Acompanhamento estratégico", "Escrita e desenvolvimento do capítulo"],
  },
  {
    title: "A voz",
    image: {
      src: "/images/autoras/andressa-rabello-leitura.webp",
      alt: "Andressa Rabello sorrindo com um livro aberto no colo",
      caption: "Andressa Rabello, autora publicada pela AEON",
      position: "50% 60%",
    },
    items: ["Formação em posicionamento", "Workshop de branding autoral", "Comunidade de autoras"],
  },
  {
    title: "A obra e o encontro",
    image: {
      src: "/images/autoras/organizar-por-dentro-lancamento.webp",
      alt: "Regina Vilela diante de uma mesa com exemplares do seu livro",
      caption: "Regina Vilela com o livro Organizar por Dentro, publicado pela AEON",
      position: "50% 20%",
    },
    items: [
      "Publicação do livro",
      "Summit presencial de lançamento",
      "Fotografia profissional",
      "Momento de palco",
      "Produção de conteúdo audiovisual",
      "Conversas gravadas com as autoras",
    ],
  },
];
