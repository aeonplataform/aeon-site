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
  /** Ofertas da página. O botão leva `?interesse=<chave>` e o formulário registra o nome junto com as respostas. */
  interests?: Record<string, string>;
  interestLabel?: string;
  /** Projeto em andamento dentro da frente, gravado em todo envio. */
  project?: string;
  cta: string;
  /** Versão curta da chamada, para o cabeçalho em telas estreitas. */
  ctaShort: string;
  /** Texto curto usado na página Ecossistema. */
  summary: string;
};

export const PRODUCTS: Record<ProductKey, Product> = {
  // A chave continua "presence", o primeiro nome desta frente: registros, acessos e contratos antigos usam essa chave.
  presence: {
    key: "presence",
    name: "AEON Move",
    tagline: "Programa de posicionamento e gestão estratégica de presença digital",
    path: "/move",
    formPath: "/move/diagnostico",
    resultPath: "/move/resultado",
    interests: { estrategia: "AEON Move Estratégia", gestao: "AEON Move Gestão" },
    interestLabel: "Modalidade de interesse",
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
    interests: {
      "pagina-de-vendas": "Página de vendas",
      "site-institucional": "Site institucional",
      branding: "Branding e identidade visual",
      plataforma: "Plataforma personalizada",
      acompanhamento: "Acompanhamento contínuo",
      complementares: "Serviços complementares",
      "pagina-mentoria": "Página de vendas para mentoria",
      "pagina-evento": "Página para evento ou conferência",
      "site-igreja": "Site para igreja ou ministério",
      "lancamento-livro": "Página de lançamento de livro",
      "pagina-curso": "Página de vendas para curso",
      "site-pessoal": "Site pessoal ou profissional",
      "site-empresa": "Site institucional para empresa",
      formulario: "Formulário de candidatura ou diagnóstico",
      portfolio: "Portfólio digital",
      "plataforma-de-membros": "Plataforma de membros",
      "plataforma-de-gestao": "Plataforma de gestão",
    },
    interestLabel: "Serviço em que clicou",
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
    project: "Chamadas para Mais",
    cta: "Quero me candidatar",
    ctaShort: "Candidatura",
    summary: "Doze mulheres, uma obra coletiva e uma jornada para desenvolver a própria voz.",
  },
};

export const isProduct = (v: unknown): v is ProductKey => typeof v === "string" && (PRODUCT_KEYS as readonly string[]).includes(v);

/** Produto a que uma página pertence, a partir do endereço. */
export function productFromPath(pathname: string | null | undefined): Product | undefined {
  const first = `/${(pathname || "").split("/")[1]}`;
  return Object.values(PRODUCTS).find((p) => p.path === first);
}

/** Nome da oferta indicada no endereço, se ela existir nesta frente. */
export function interestOf(product: Product, key: unknown): string | undefined {
  return typeof key === "string" && product.interests && Object.hasOwn(product.interests, key) ? product.interests[key] : undefined;
}
