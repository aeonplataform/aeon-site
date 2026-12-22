/** Alturas das doze linhas: o mesmo desenho de onda aparece na página inteira. */
export const WAVE = [34, 62, 84, 58, 100, 74, 92, 48, 80, 66, 88, 38];

export const img = (name: string) => `/images/12vozes/${name}.webp`;

/** Fotos conceituais do brandbook, vistas através das doze linhas da abertura. */
export const SCENES = [
  { src: img("ceu"), position: "50% 38%" },
  { src: img("pausa"), position: "54% 40%" },
];

export type Stage = {
  title: string;
  image: { src: string; alt: string; position?: string };
  items: string[];
};

export const EXPERIENCE: Stage[] = [
  {
    title: "A mensagem",
    image: { src: img("caderno"), alt: "Mão de uma mulher segurando um caderno e uma xícara de café", position: "50% 50%" },
    items: ["Desenvolvimento da mensagem", "Acompanhamento estratégico", "Escrita e desenvolvimento do capítulo"],
  },
  {
    title: "A voz",
    image: { src: img("movimento"), alt: "Mulher de perfil, com o cabelo em movimento, contra um fundo claro", position: "62% 50%" },
    items: ["Formação em posicionamento", "Workshop de branding autoral", "Comunidade de autoras"],
  },
  {
    title: "A obra e o encontro",
    image: { src: img("paginas"), alt: "Mulher de blazer folheando um livro aberto", position: "50% 40%" },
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
