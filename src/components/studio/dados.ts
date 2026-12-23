const IMG = "/images/studio";

export type Projeto = {
  id: string;
  nome: string;
  tipo: string;
  texto: string;
  img: string;
  alt: string;
  link?: { href: string; label: string; externo?: boolean };
};

/** Projetos reais. O Amigas na Sala fica sem link de visita, a pedido da Larissa. */
export const PROJETOS: Projeto[] = [
  {
    id: "aeon",
    nome: "AEON",
    tipo: "Site institucional",
    texto: "Uma presença editorial completa: o método, o ecossistema, as obras e as autoras reunidos em um site que a própria equipe administra.",
    img: `${IMG}/projeto-aeon.webp`,
    alt: "Site da AEON aberto em um monitor e em um celular, sobre uma mesa clara com luz natural",
    link: { href: "/", label: "Visitar o site" },
  },
  {
    id: "mentoria",
    nome: "Mentoria Individual",
    tipo: "Página de vendas para Larissa Juliana",
    texto: "A imagem, a mensagem e a jornada da mentora em uma página de vendas. A mesma construção serve a mentoras, especialistas e líderes que precisam apresentar uma oferta.",
    img: `${IMG}/projeto-mentoria.webp`,
    alt: "Página de vendas da Mentoria Individual de Larissa Juliana em um notebook e em um celular",
    // O domínio larissajuliana.com.br ainda não está no ar. Troque aqui quando estiver.
    link: { href: "https://mentoria-individual-larissa.vercel.app/", label: "Visitar a página", externo: true },
  },
  {
    id: "amigas",
    nome: "Amigas na Sala",
    tipo: "Site de movimento",
    texto: "A história, os encontros e a identidade de uma comunidade de mulheres, contados com as imagens de quem faz parte dela.",
    img: `${IMG}/projeto-amigas.webp`,
    alt: "Site do movimento Amigas na Sala em um monitor, com fotos dos encontros, e em um celular, com a frase Cada casa, um altar",
  },
];

export type Solucao = { interesse: string; nome: string; texto: string; img: string; alt: string };

/** Vitrine com exemplos conceituais. As imagens foram fornecidas pela Larissa e não representam clientes. */
export const VITRINE: Solucao[] = [
  {
    interesse: "pagina-mentoria",
    nome: "Páginas de vendas para mentorias",
    texto: "Apresente sua metodologia, fortaleça seu posicionamento e transforme o interesse do seu público em novas oportunidades comerciais.",
    img: `${IMG}/vitrine/01-pagina-mentoria.webp`,
    alt: "Exemplo conceitual de página de vendas para mentoria",
  },
  {
    interesse: "pagina-evento",
    nome: "Páginas para eventos e conferências",
    texto: "Apresente sua programação, seus palestrantes e sua experiência em uma página preparada para receber inscrições.",
    img: `${IMG}/vitrine/02-eventos-conferencias.webp`,
    alt: "Exemplo conceitual de página para conferência",
  },
  {
    interesse: "site-igreja",
    nome: "Sites para igrejas e ministérios",
    texto: "Comunique sua visão, organize suas iniciativas e facilite a conexão de novas pessoas com sua comunidade.",
    img: `${IMG}/vitrine/03-igrejas-ministerios.webp`,
    alt: "Exemplo conceitual de site para igreja",
  },
  {
    interesse: "lancamento-livro",
    nome: "Páginas de lançamento de livros",
    texto: "Apresente sua obra, fortaleça sua identidade autoral e crie uma experiência digital que estimule novas vendas.",
    img: `${IMG}/vitrine/04-lancamento-livro.webp`,
    alt: "Exemplo conceitual de página de lançamento de livro",
  },
  {
    interesse: "pagina-curso",
    nome: "Páginas de vendas para cursos",
    texto: "Transforme seu conhecimento em uma oferta clara, atrativa e profissional.",
    img: `${IMG}/vitrine/05-pagina-curso.webp`,
    alt: "Exemplo conceitual de página de vendas para curso",
  },
  {
    interesse: "site-pessoal",
    nome: "Sites pessoais e profissionais",
    texto: "Apresente sua trajetória, seus serviços, sua mensagem e seus projetos em um ambiente digital próprio.",
    img: `${IMG}/vitrine/06-site-pessoal-profissional.webp`,
    alt: "Exemplo conceitual de site pessoal",
  },
  {
    interesse: "site-empresa",
    nome: "Sites institucionais para empresas",
    texto: "Construa uma presença digital que transmita credibilidade, profissionalismo e o valor da sua marca.",
    img: `${IMG}/vitrine/07-site-institucional.webp`,
    alt: "Exemplo conceitual de site institucional para empresa",
  },
  {
    interesse: "formulario",
    nome: "Formulários de candidatura e diagnóstico",
    texto: "Desenvolva experiências personalizadas para conhecer, selecionar e qualificar potenciais clientes.",
    img: `${IMG}/vitrine/08-formulario-candidatura.webp`,
    alt: "Exemplo conceitual de formulário de candidatura",
  },
  {
    interesse: "portfolio",
    nome: "Portfólios digitais",
    texto: "Apresente seus projetos, trabalhos e competências de maneira estratégica, organizada e visualmente impactante.",
    img: `${IMG}/vitrine/09-portfolio-digital.webp`,
    alt: "Exemplo conceitual de portfólio digital",
  },
  {
    interesse: "plataforma-de-membros",
    nome: "Plataformas de membros",
    texto: "Crie seu próprio ambiente digital para reunir aulas, materiais, alunos, mentorados e experiências exclusivas.",
    img: `${IMG}/vitrine/10-plataforma-membros.webp`,
    alt: "Exemplo conceitual de plataforma de membros",
  },
  {
    interesse: "plataforma-de-gestao",
    nome: "Plataformas de gestão",
    texto: "Centralize informações, clientes, projetos, tarefas e processos em uma estrutura personalizada para sua operação.",
    img: `${IMG}/vitrine/11-plataforma-gestao.webp`,
    alt: "Exemplo conceitual de plataforma de gestão",
  },
];

export type Oferta = {
  interesse: string;
  nome: string;
  para: string;
  /** Valor de entrada. Aparece sempre com "A partir de" e só existe nas ofertas autorizadas pela Larissa. */
  valor?: string;
  titulo: string;
  itens: string[];
  botao: string;
};

export const OFERTAS_COM_VALOR: Oferta[] = [
  {
    interesse: "pagina-de-vendas",
    nome: "Páginas de vendas",
    para: "Para mentorias, cursos, eventos, livros, programas, serviços e lançamentos.",
    valor: "997",
    titulo: "O que podemos desenvolver",
    itens: [
      "Estrutura estratégica da página",
      "Design personalizado",
      "Organização da oferta",
      "Desenvolvimento responsivo",
      "Botões de conversão",
      "Integração com WhatsApp, formulários ou checkout",
      "Publicação da página",
    ],
    botao: "Quero minha página de vendas",
  },
  {
    interesse: "site-institucional",
    nome: "Sites institucionais",
    para: "Para empresas, profissionais, igrejas, ministérios e marcas que desejam construir uma presença digital profissional.",
    valor: "1.997",
    titulo: "O que podemos desenvolver",
    itens: [
      "Estrutura institucional personalizada",
      "Apresentação dos serviços e projetos",
      "Design alinhado à identidade da marca",
      "Páginas e seções estratégicas",
      "Formulários de contato",
      "Integrações essenciais",
      "Desenvolvimento responsivo",
      "Publicação do site",
    ],
    botao: "Quero desenvolver meu site",
  },
];

export const OFERTAS_SOB_PROPOSTA: Oferta[] = [
  {
    interesse: "branding",
    nome: "Branding e identidade visual",
    para: "Para marcas, negócios, ministérios e profissionais que precisam construir ou transformar sua identidade.",
    titulo: "Possibilidades",
    itens: [
      "Direcionamento estratégico da marca",
      "Identidade visual",
      "Paleta de cores",
      "Tipografia",
      "Elementos gráficos",
      "Direção criativa",
      "Aplicações da identidade",
      "Brandbook, conforme o escopo contratado",
    ],
    botao: "Quero desenvolver minha marca",
  },
  {
    interesse: "plataforma",
    nome: "Plataformas personalizadas",
    para: "Para projetos que precisam de uma estrutura tecnológica própria.",
    titulo: "Possibilidades",
    itens: [
      "Plataformas de membros",
      "Portais de ensino",
      "Áreas exclusivas para mentorados",
      "Plataformas de gestão",
      "Dashboards",
      "CRM personalizado",
      "Formulários inteligentes",
      "Automações e integrações",
    ],
    botao: "Quero desenvolver minha plataforma",
  },
];

export const PUBLICOS = [
  "Mentoras e especialistas",
  "escritores e autoras",
  "pastores e líderes",
  "igrejas e ministérios",
  "terapeutas e profissionais liberais",
  "palestrantes e comunicadores",
  "empreendedores e empresas",
  "infoprodutores",
  "organizadores de eventos",
  "comunidades e movimentos",
];

export const DIFERENCIAIS = [
  { nome: "Estratégia", texto: "Pensamos na experiência, na mensagem e no objetivo antes de iniciar o desenvolvimento." },
  { nome: "Design personalizado", texto: "Construímos uma apresentação que respeita a personalidade de cada marca." },
  { nome: "Comunicação", texto: "Organizamos as informações para que o público compreenda o valor daquilo que está sendo oferecido." },
  { nome: "Tecnologia", texto: "Desenvolvemos soluções responsivas, funcionais e preparadas para integrações." },
  { nome: "Possibilidade de expansão", texto: "Seu projeto pode evoluir com novas páginas, funcionalidades, materiais e ferramentas." },
];

export const METODOLOGIA = [
  { nome: "Diagnóstico", texto: "Conhecemos sua visão, seu público, seus objetivos e as necessidades do projeto." },
  { nome: "Direção estratégica", texto: "Definimos a estrutura, a comunicação, as funcionalidades e a experiência que será desenvolvida." },
  { nome: "Desenvolvimento", texto: "Nossa equipe transforma a direção aprovada em uma solução visual e funcional." },
  { nome: "Validação", texto: "Apresentamos o projeto para revisão, ajustes e aprovação." },
  { nome: "Publicação", texto: "Preparamos a solução para entrar no ar e orientamos você sobre os próximos passos." },
];

export const COMPLEMENTARES = [
  "Copywriting estratégico",
  "Branding e identidade visual",
  "Desenvolvimento de novas páginas",
  "Integrações com CRM",
  "Integrações com ferramentas de pagamento",
  "Formulários de diagnóstico e candidatura",
  "Automações de processos",
  "Desenvolvimento de funcionalidades",
  "Manutenção e suporte técnico",
  "Atualização de conteúdos",
  "Acompanhamento e evolução digital",
];

export const ACOMPANHAMENTO = [
  "Manutenção e suporte",
  "Atualização de informações",
  "Pequenos ajustes visuais",
  "Melhorias de navegação",
  "Acompanhamento técnico",
  "Expansão da estrutura digital",
];
