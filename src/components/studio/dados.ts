const IMG = "/images/studio";

export type Tela = { nome: string; origem: string; img: string; alt: string; formato: "larga" | "celular" };

const EXEMPLO = "Exemplo ilustrativo";

/** Galeria de possibilidades. `origem` diz sempre se a tela é de um projeto real ou um exemplo ilustrativo criado pela AEON. */
export const TELAS: Tela[] = [
  { nome: "Páginas de vendas para mentorias", origem: "Projeto real, mentoria de Larissa Juliana", img: `${IMG}/tela-vendas.webp`, alt: "Seção da página de vendas da mentoria individual", formato: "larga" },
  { nome: "Páginas para eventos e conferências", origem: EXEMPLO, img: `${IMG}/tela-evento.webp`, alt: "Estudo de página de evento no celular, em tom terracota", formato: "celular" },
  { nome: "Sites de igrejas e ministérios", origem: "Projeto real, Amigas na Sala", img: `${IMG}/tela-ministerio.webp`, alt: "Seção Território do site Amigas na Sala", formato: "larga" },
  { nome: "Páginas de lançamento de livros", origem: "Projeto real, site da AEON", img: `${IMG}/tela-livro.webp`, alt: "Página do livro Despertar da Noiva no celular", formato: "celular" },
  { nome: "Páginas de cursos", origem: EXEMPLO, img: `${IMG}/tela-curso.webp`, alt: "Estudo de página de curso de escrita", formato: "larga" },
  { nome: "Sites pessoais e profissionais", origem: EXEMPLO, img: `${IMG}/tela-pessoal.webp`, alt: "Estudo de site para uma profissional, no celular", formato: "celular" },
  { nome: "Sites institucionais para empresas", origem: "Projeto real, site da AEON", img: `${IMG}/tela-empresa.webp`, alt: "Página do Método AEON no computador", formato: "larga" },
  { nome: "Formulários de candidatura", origem: "Projeto real, mentoria de Larissa Juliana", img: `${IMG}/tela-candidatura.webp`, alt: "Primeira pergunta do formulário de candidatura da mentoria", formato: "celular" },
  { nome: "Portfólios digitais", origem: EXEMPLO, img: `${IMG}/tela-portfolio.webp`, alt: "Estudo de portfólio para um estúdio", formato: "larga" },
  { nome: "Plataformas de membros", origem: "Projeto real, dados fictícios", img: `${IMG}/tela-membros.webp`, alt: "Quadro de etapas do portal da cliente AEON", formato: "larga" },
  { nome: "Plataformas de gestão", origem: "Projeto real, dados fictícios", img: `${IMG}/tela-gestao.webp`, alt: "Lista de tarefas do painel AEON Gestão", formato: "larga" },
];

export type Projeto = {
  id: string;
  nome: string;
  tipo: string;
  texto: string;
  img: string;
  alt: string;
  w: number;
  h: number;
  links?: { href: string; label: string; externo?: boolean }[];
  aviso?: string;
};

export const PROJETOS: Projeto[] = [
  {
    id: "mentoria",
    nome: "Mentoria individual, Larissa Juliana",
    tipo: "Página de vendas",
    texto: "Apresenta a mentoria, explica como a jornada acontece e conduz cada pessoa a um diagnóstico de candidatura.",
    img: `${IMG}/cena-mentoria.webp`,
    alt: "Página da mentoria individual em um computador e em um celular",
    w: 2080,
    h: 1440,
    // O domínio larissajuliana.com.br ainda não está no ar. Troque aqui quando estiver.
    links: [{ href: "https://mentoria-individual-larissa.vercel.app/", label: "Visitar a página", externo: true }],
  },
  {
    id: "amigas",
    nome: "Amigas na Sala",
    tipo: "Site de movimento",
    texto: "Conta a história do movimento, mostra onde há Salas e orienta quem deseja participar ou abrir uma.",
    img: `${IMG}/cena-amigas.webp`,
    alt: "Três telas do site Amigas na Sala em celulares",
    w: 1600,
    h: 1760,
  },
  {
    id: "aeon",
    nome: "AEON",
    tipo: "Site institucional",
    texto: "Reúne o método, o ecossistema e o catálogo de obras e autoras, com conteúdo administrado pela própria equipe.",
    img: `${IMG}/cena-aeon.webp`,
    alt: "Site da AEON em um computador e em um celular",
    w: 2080,
    h: 1440,
    links: [{ href: "/", label: "Visitar o site" }],
  },
  {
    id: "portal",
    nome: "Portal da cliente",
    tipo: "Central de materiais",
    texto: "Cada cliente acompanha as etapas do seu projeto, encontra os materiais e envia arquivos em um só lugar.",
    img: `${IMG}/cena-portal.webp`,
    alt: "Portal da cliente AEON em um tablet e em um celular",
    w: 1920,
    h: 1376,
    aviso: "Telas com dados fictícios.",
  },
  {
    id: "diagnostico",
    nome: "Diagnóstico e Links",
    tipo: "Formulário interativo e página para a bio",
    texto: "Duas portas de entrada pelo celular: uma escuta a pessoa, a outra mostra os caminhos.",
    img: `${IMG}/cena-diag.webp`,
    alt: "Diagnóstico AEON e página de links em dois celulares",
    w: 1440,
    h: 1600,
    links: [
      { href: "/diagnostico", label: "Ver o Diagnóstico" },
      { href: "/links", label: "Ver a página de links" },
    ],
  },
  {
    id: "gestao",
    nome: "AEON Gestão",
    tipo: "Sistema próprio",
    texto: "O painel que organiza clientes, projetos, propostas e tarefas da AEON, desenhado para o nosso jeito de trabalhar.",
    img: `${IMG}/cena-painel.webp`,
    alt: "Painel AEON Gestão em um computador",
    w: 2080,
    h: 1440,
    aviso: "Tela com dados fictícios.",
  },
];

export const PAGINA_INCLUI = [
  "Briefing inicial",
  "Estrutura de comunicação",
  "Copywriting",
  "Design personalizado",
  "Desenvolvimento responsivo",
  "Até oito seções",
  "Integração básica com WhatsApp, formulário ou checkout externo",
  "Configuração básica de rastreamento, quando aplicável",
  "Publicação e configuração do domínio",
  "Duas rodadas de revisão",
];

export const SITE_INCLUI = [
  "Briefing estratégico",
  "Estrutura de comunicação",
  "Copywriting",
  "Design personalizado",
  "Até quatro páginas",
  "Otimização para dispositivos móveis",
  "Formulário ou WhatsApp",
  "Configurações básicas de SEO",
  "Publicação e configuração do domínio",
  "Duas rodadas de revisão",
];

export const SOLUCOES_MAIORES = [
  {
    nome: "Branding",
    slug: "identidade-visual",
    texto: "Desenvolvimento de marcas pessoais, empresariais, ministeriais e autorais.",
    img: "/images/marca/caixa2.webp",
    alt: "Caixa azul com a identidade visual da AEON",
    legenda: "Identidade da AEON aplicada em embalagem, do nosso brandbook.",
  },
  {
    nome: "Plataforma de membros",
    slug: "plataforma-de-membros",
    texto: "Ambientes digitais personalizados para mentorias, cursos e comunidades.",
    possibilidades: [
      "Área de boas-vindas",
      "Acesso individual",
      "Biblioteca de materiais",
      "Módulos de conteúdo",
      "Calendário de encontros",
      "Materiais para download",
      "Acompanhamento básico de progresso",
    ],
    img: `${IMG}/tela-membros.webp`,
    alt: "Quadro de etapas do portal da cliente AEON",
    legenda: "Portal da cliente AEON, com dados fictícios.",
  },
  {
    nome: "Plataformas de gestão",
    slug: "plataforma-de-gestao",
    texto: "Sistemas personalizados para organizar projetos, clientes, processos e operações.",
    possibilidades: ["Cadastro de clientes", "Gestão de projetos", "Painéis de acompanhamento", "CRM", "Checklists", "Formulários", "Biblioteca de documentos", "Organização de tarefas"],
    img: `${IMG}/tela-gestao.webp`,
    alt: "Lista de tarefas do painel AEON Gestão",
    legenda: "AEON Gestão, com dados fictícios.",
  },
];

/** Acompanhamento após a entrega. Planos, horas e valores ficam só no painel e nas propostas. */
export const CUIDADOS = [
  { nome: "Cuidar", texto: "Suporte, monitoramento básico e pequenas alterações, para que tudo continue funcionando." },
  { nome: "Atualizar", texto: "Textos, imagens e páginas acompanham as novidades do seu trabalho." },
  { nome: "Evoluir", texto: "Análise básica de desempenho para decidir, com você, o próximo passo do projeto." },
];

/** Projetos conceituais, sempre identificados como exemplo ilustrativo. Trocar pelos reais quando existirem. */
export const EXEMPLOS = [
  {
    id: "mentoria",
    nome: "Mentoria",
    texto: "Uma página que acolhe antes de explicar, mostra o caminho e leva à candidatura.",
    alt: "Exemplo de página de mentoria em computador e celular, em azul claro e verde escuro",
    solucao: "pagina-de-vendas",
    cta: "Quero uma página assim",
  },
  {
    id: "igreja",
    nome: "Igreja",
    texto: "Quem nunca visitou encontra horários, endereço e a sensação de já ser esperado.",
    alt: "Exemplo de site de igreja em computador e celular, com uma capela iluminada pelo fim da tarde",
    solucao: "site-institucional",
    cta: "Quero um site assim",
  },
  {
    id: "empresa",
    nome: "Empresa",
    texto: "O trabalho aparece grande, com espaço para ser visto, e o contato fica a um toque.",
    alt: "Exemplo de site de escritório de arquitetura em computador e celular, com uma casa ao entardecer",
    solucao: "site-institucional",
    cta: "Quero um site assim",
  },
  {
    id: "evento",
    nome: "Evento",
    texto: "A página já tem o clima do encontro, com programação e inscrição sempre à mão.",
    alt: "Exemplo de página de evento em computador e celular, com um palco diante de um grande sol laranja",
    solucao: "pagina-de-vendas",
    cta: "Quero uma página assim",
  },
] as const;
