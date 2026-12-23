import { FRONTS } from "./content";
import { PRODUCTS, type ProductKey } from "./products";

/** As cinco frentes da AEON, na ordem em que aparecem no menu, no rodapé e no ecossistema. */
export type Area = {
  key: "editora" | ProductKey;
  name: string;
  /** Nome curto, para o círculo do ecossistema. */
  label: string;
  /** Linha do menu: o que a frente faz, em poucas palavras. */
  hint: string;
  /** Página própria da frente. */
  path: string;
  promise: string;
  /** Como a frente se relaciona com a mensagem central. */
  relation: string;
  text: string;
  items: { title: string; list: string[] };
  cta: string;
};

const editora = FRONTS.find((f) => f.key === "editora")!;

export const AREAS: Area[] = [
  {
    key: "editora",
    name: editora.name,
    label: "Editora",
    hint: "Livros e obras autorais",
    path: "/publique",
    promise: editora.promise,
    relation: "Dá à mensagem a forma de livro, com identidade própria e acabamento à altura.",
    text: editora.text,
    items: { title: "A editora oferece", list: editora.items!.list },
    cta: "Conhecer a AEON Editora",
  },
  {
    key: "presence",
    name: PRODUCTS.presence.name,
    label: "Move",
    hint: "Posicionamento e presença digital",
    path: PRODUCTS.presence.path,
    promise: "Colocamos sua mensagem em movimento.",
    relation: "Leva a mensagem ao digital, com clareza, estratégia e constância.",
    text: "Nossa agência de presença digital. Cuidamos do posicionamento, da narrativa e da estratégia de conteúdo, com acompanhamento contínuo da nossa equipe.",
    items: { title: "Duas modalidades", list: ["AEON Move Estratégia", "AEON Move Gestão"] },
    cta: "Conhecer a AEON Move",
  },
  {
    key: "growth",
    name: PRODUCTS.growth.name,
    label: "Growth",
    hint: "Consultoria de expansão",
    path: PRODUCTS.growth.path,
    promise: "Para expandir o que você já construiu.",
    relation: "Estrutura a mensagem em projetos, metodologias e produtos que podem crescer.",
    text: "Consultoria individual para líderes, especialistas e empreendedores que querem transformar conhecimento e visão em projetos bem estruturados.",
    items: { title: "A consultoria desenvolve", list: ["Mapa de expansão", "Projetos e produtos", "Metodologias", "Estratégia de implementação"] },
    cta: "Conhecer a AEON Growth",
  },
  {
    key: "studio",
    name: PRODUCTS.studio.name,
    label: "Studio",
    hint: "Sites, páginas e plataformas",
    path: PRODUCTS.studio.path,
    promise: "Sua visão merece ganhar forma.",
    relation: "Constrói os lugares digitais em que a mensagem é encontrada.",
    text: "Criamos sites, páginas de vendas, identidades visuais e plataformas personalizadas, à altura do que você entrega.",
    items: { title: "O Studio cria", list: ["Páginas de vendas", "Sites institucionais", "Branding e identidade visual", "Plataformas personalizadas"] },
    cta: "Conhecer a AEON Studio",
  },
  {
    key: "12vozes",
    name: "Movimento 12 Vozes",
    label: "12 Vozes",
    hint: "Coautoria entre mulheres",
    path: PRODUCTS["12vozes"].path,
    promise: "Doze mulheres, uma obra coletiva.",
    relation: "Reúne vozes diferentes em uma mesma obra.",
    text: "Um movimento de desenvolvimento autoral e coautoria. Doze mulheres serão selecionadas para escrever um livro com Larissa Juliana.",
    items: { title: "Projeto em andamento", list: ["Chamadas para Mais"] },
    cta: "Conhecer o Movimento 12 Vozes",
  },
];
