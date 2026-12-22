/** Frentes comerciais da AEON com página e formulário próprios. Fonte única para rotas, CRM, medição e navegação. */
export const PRODUCT_KEYS = ["presence", "growth", "studio", "12vozes"] as const;
export type ProductKey = (typeof PRODUCT_KEYS)[number];

export type Product = {
  key: ProductKey;
  name: string;
  tagline: string;
  path: string;
  formPath: string;
  resultPath?: string;
  cta: string;
  /** Versão curta da chamada, para o cabeçalho em telas estreitas. */
  ctaShort: string;
  /** Texto curto usado na página Ecossistema. */
  summary: string;
};

export const PRODUCTS: Record<ProductKey, Product> = {
  presence: {
    key: "presence",
    name: "AEON Presence",
    tagline: "Gestão estratégica de presença digital",
    path: "/presence",
    formPath: "/presence/diagnostico",
    resultPath: "/presence/resultado",
    cta: "Fazer meu diagnóstico",
    ctaShort: "Diagnóstico",
    summary: "Posicionamento, narrativa e conteúdo para quem carrega uma mensagem e quer comunicá-la com clareza no digital.",
  },
  growth: {
    key: "growth",
    name: "AEON Growth",
    tagline: "Consultoria estratégica de expansão",
    path: "/growth",
    formPath: "/growth/analise-estrategica",
    resultPath: "/growth/resultado",
    cta: "Solicitar minha análise",
    ctaShort: "Análise",
    summary: "Acompanhamento para transformar visão em projetos, metodologias e produtos bem estruturados.",
  },
  studio: {
    key: "studio",
    name: "AEON Studio",
    tagline: "Soluções criativas e digitais",
    path: "/studio",
    formPath: "/studio/orcamento",
    cta: "Solicitar orçamento",
    ctaShort: "Orçamento",
    summary: "Sites, páginas de vendas, identidades visuais e plataformas à altura do que você entrega.",
  },
  "12vozes": {
    key: "12vozes",
    name: "12 Vozes",
    tagline: "Movimento de desenvolvimento autoral e coautoria",
    path: "/12vozes",
    formPath: "/12vozes/candidatura",
    cta: "Quero me candidatar",
    ctaShort: "Candidatura",
    summary: "Doze mulheres, uma obra coletiva e uma jornada para desenvolver a própria voz.",
  },
};

export const isProduct = (v: unknown): v is ProductKey => typeof v === "string" && (PRODUCT_KEYS as readonly string[]).includes(v);

/** Produto a que uma página pertence, a partir do endereço. */
export function productFromPath(pathname: string | null | undefined): Product | undefined {
  const first = (pathname || "").split("/")[1];
  return isProduct(first) ? PRODUCTS[first] : undefined;
}
