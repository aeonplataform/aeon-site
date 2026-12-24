/** Alturas das doze linhas: o mesmo desenho de onda aparece na página inteira. */
export const WAVE = [34, 62, 84, 58, 100, 74, 92, 48, 80, 66, 88, 38];

export const img = (name: string) => `/images/12vozes/${name}.webp`;

/** Fotos conceituais do brandbook, vistas através das doze linhas da abertura. */
export const SCENES = [
  { src: img("ceu"), position: "50% 38%" },
  { src: img("pausa"), position: "54% 40%" },
];

export type Pillar = { title: string; text: string; image: { src: string; alt: string; position: string } };

export const PILLARS: Pillar[] = [
  {
    title: "Sua mensagem",
    text: "Identifique aquilo que você carrega, organize suas experiências e encontre clareza sobre a mensagem que deseja compartilhar.",
    image: { src: img("movimento"), alt: "Mulher de perfil, com o cabelo em movimento, contra um fundo claro", position: "62% 50%" },
  },
  {
    title: "Sua escrita",
    text: "Receba direcionamento para estruturar, desenvolver e aperfeiçoar seu capítulo, mesmo que nunca tenha escrito um livro.",
    image: { src: img("escrevendo"), alt: "Mulher escrevendo no computador, sentada entre lençóis claros", position: "50% 45%" },
  },
  {
    title: "Seu posicionamento",
    text: "Aprenda a comunicar sua mensagem com intencionalidade, fortalecer sua identidade autoral e reconhecer novas possibilidades para sua voz.",
    image: { src: img("juntas"), alt: "Duas mulheres lado a lado, de braços entrelaçados", position: "50% 40%" },
  },
  {
    title: "Sua publicação",
    text: "Viva a experiência de se tornar coautora de um livro, acompanhando o desenvolvimento da obra e celebrando sua publicação.",
    image: { src: img("paginas"), alt: "Mulher de blazer folheando um livro aberto", position: "50% 40%" },
  },
];
