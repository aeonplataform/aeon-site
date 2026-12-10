/** Textos fixos do site, construídos a partir do Brandbook AEON 2026 e do dossiê de copywriting. */

export const TAGLINE = "O que vem do alto pede forma.";
export const SIGNATURE = "Aquilo que atravessa o tempo.";

/** O que a pessoa pode trazer na primeira conversa. */
export const FRAGMENTS = [
  "Ministrações",
  "Esboços",
  "Estudos bíblicos",
  "Cadernos de anotações",
  "Áudios",
  "Reflexões",
  "Experiências com Deus",
  "Testemunhos",
  "Conhecimentos",
  "Ideias desorganizadas",
  "Uma mensagem que ainda não sei definir",
] as const;

export type MethodStep = {
  n: string;
  name: string;
  element: "Céu" | "Mar" | "Terra" | "Onda";
  meaning: string;
  lead: string;
  text: string;
  happens: string[];
  image: string;
  tone: string;
};

/** Método AEON: nomes e ordem oficiais do brandbook. */
export const METHOD: MethodStep[] = [
  {
    n: "01",
    name: "Discernir",
    element: "Céu",
    meaning: "inspiração",
    lead: "Antes de dar forma, precisamos compreender.",
    text: "Nem sempre percebemos a riqueza e as conexões entre aquilo que vivemos e aprendemos. Por meio de escuta, investigação e mapeamento, ajudamos você a identificar a mensagem central, sua origem, seu propósito e quem poderá ser servido por ela. Antes de decidir o nome do livro, queremos entender por que ele precisa existir.",
    happens: ["O que você realmente carrega", "Qual é a mensagem central", "De onde nasceu essa ideia", "Qual é o propósito do que deseja comunicar"],
    image: "/images/marca/nuvens.webp",
    tone: "#8eaac4",
  },
  {
    n: "02",
    name: "Organizar",
    element: "Mar",
    meaning: "profundidade",
    lead: "Existe uma conexão entre coisas que você ainda enxerga separadas.",
    text: "Reunimos esboços, ministrações, estudos e anotações. Identificamos os temas que sempre voltam, organizamos as ideias e alinhamos a narrativa. Aquilo que parecia fragmentado começa a encontrar sentido e direção.",
    happens: ["Reunião e leitura dos conteúdos", "Temas recorrentes identificados", "Ideias organizadas", "Narrativa alinhada"],
    image: "/images/marca/ceu-mar.webp",
    tone: "#5989aa",
  },
  {
    n: "03",
    name: "Estruturar",
    element: "Mar",
    meaning: "profundidade",
    lead: "Uma mensagem profunda precisa de uma estrutura que outras pessoas consigam percorrer.",
    text: "Desenvolvemos a arquitetura do projeto: formato, capítulos ou módulos, sequência e jornada do leitor. Cada capítulo precisa ter uma razão para existir. Não queremos apenas reunir informações, mas construir uma experiência de leitura intencional.",
    happens: ["Formato da obra: livro, curso, conteúdo ou projeto autoral", "Capítulos ou módulos", "Jornada da mensagem", "Forma de apresentação ao público"],
    image: "/images/marca/rasgo.webp",
    tone: "#254b64",
  },
  {
    n: "04",
    name: "Materializar",
    element: "Terra",
    meaning: "materialização e permanência",
    lead: "Aquilo que existia no campo das ideias ganha forma.",
    text: "Acompanhamos o desenvolvimento do conteúdo e, conforme o projeto, cuidamos da escrita orientada, revisão, identidade visual, capa, diagramação, produção editorial e preparação para publicação. Cada detalhe é pensado para comunicar a essência da obra.",
    happens: ["Escrita e desenvolvimento da obra", "Produção editorial", "Design e estrutura visual", "Preparação para publicação"],
    image: "/images/marca/areia-livro.webp",
    tone: "#b89878",
  },
  {
    n: "05",
    name: "Propagar",
    element: "Onda",
    meaning: "movimento e alcance",
    lead: "Uma mensagem não termina quando o livro fica pronto.",
    text: "A publicação é o início de uma nova jornada. Trabalhamos posicionamento, comunicação, divulgação e expansão. Um livro pode se desdobrar em cursos, mentorias, conteúdos, encontros e novos projetos. Nosso olhar está no potencial da mensagem que a obra carrega.",
    happens: ["Posicionamento da mensagem", "Divulgação da obra", "Alcance do público", "Desdobramentos da mensagem"],
    image: "/images/marca/caixa2.webp",
    tone: "#734221",
  },
];

export type FrontKey = "metodo" | "editora" | "consultoria" | "mentorias" | "plataforma" | "servicos";
export type FrontStatus = "disponivel" | "em_breve" | "oculto";

export type Front = {
  key: FrontKey;
  name: string;
  short: string;
  promise: string;
  text: string;
  items?: { title?: string; list: string[] };
  cta: string;
  whatsapp: string;
};

export const FRONTS: Front[] = [
  {
    key: "metodo",
    name: "Método AEON",
    short: "O caminho",
    promise: "O caminho que conecta tudo.",
    text: "Discernir, organizar, estruturar, materializar e propagar. É o percurso que atravessa todas as frentes da AEON e garante que cada projeto nasça da mensagem, e não de um formato pronto.",
    cta: "Conheça o Método AEON",
    whatsapp: "Olá! Quero entender como o Método AEON pode me ajudar com a minha mensagem.",
  },
  {
    key: "editora",
    name: "AEON Editora",
    short: "Obras",
    promise: "Para mensagens que precisam se tornar obras.",
    text: "O braço editorial da AEON cuida do desenvolvimento, da produção, da publicação e da distribuição de livros, conforme cada projeto. Cada obra deve carregar identidade própria, estrutura consistente e uma expressão visual à altura da mensagem.",
    items: { title: "A editora oferece", list: ["Estrutura editorial", "Produção gráfica", "Publicação de livros", "Distribuição"] },
    cta: "Quero desenvolver meu livro",
    whatsapp: "Olá! Tenho interesse em desenvolver e publicar meu livro com a AEON.",
  },
  {
    key: "consultoria",
    name: "Consultoria AEON",
    short: "Profundidade",
    promise: "Para construir com profundidade e direção.",
    text: "Uma parceria direta com a AEON para transformar uma ideia em uma obra estruturada e publicada. Caminhamos com você do discernimento da mensagem central à arquitetura da obra, ao posicionamento e às possibilidades de expansão.",
    items: {
      title: "A consultoria inclui",
      list: [
        "Discernimento da mensagem central",
        "Estrutura narrativa e conceitual do livro",
        "Organização de capítulos e conteúdo",
        "Estratégia de posicionamento da obra",
        "Definição de formatos e produtos derivados",
        "Preparação para publicação",
      ],
    },
    cta: "Quero conversar sobre a consultoria",
    whatsapp: "Olá! Gostaria de saber mais sobre a Consultoria AEON.",
  },
  {
    key: "mentorias",
    name: "Mentorias AEON",
    short: "Amadurecer",
    promise: "Para amadurecer aquilo que você carrega.",
    text: "Talvez ainda não seja o momento de publicar, mas de clarear a ideia, estruturar o pensamento e entender o caminho da materialização. As mentorias são espaços de desenvolvimento, clareza e construção.",
    items: {
      title: "Formatos",
      list: [
        "Mentoria para Criadores de Mensagem",
        "Mentoria para Escritores",
        "Acompanhamento AEON, com encontros coletivos",
      ],
    },
    cta: "Quero saber das mentorias",
    whatsapp: "Olá! Gostaria de receber informações sobre as mentorias da AEON.",
  },
  {
    key: "plataforma",
    name: "Plataforma AEON",
    short: "Aprender",
    promise: "Conhecimento para desenvolver sua mensagem.",
    text: "Um ambiente de aprendizado com cursos de escrita e estruturação de ideias, aulas sobre construção de projetos autorais e jornadas de desenvolvimento. Uma porta de entrada para quem quer avançar do pensamento à construção de algo concreto.",
    cta: "Quero ser avisada",
    whatsapp: "Olá! Quero ser avisada quando a Plataforma AEON estiver disponível.",
  },
  {
    key: "servicos",
    name: "Serviços especializados",
    short: "Expressão",
    promise: "Excelência em cada expressão.",
    text: "Uma estrutura de produção que respeita a identidade da mensagem em cada detalhe, para transformar a ideia em uma obra finalizada e pronta para alcançar pessoas.",
    items: {
      list: [
        "Copywriting estratégico",
        "Estratégia digital",
        "Tráfego pago",
        "Revisão de texto",
        "Diagramação editorial",
        "Design de capa",
        "Produção gráfica",
        "Produção de livros, cursos e conteúdos",
      ],
    },
    cta: "Quero conhecer as soluções",
    whatsapp: "Olá! Gostaria de conhecer os serviços especializados da AEON.",
  },
];

/** Disponibilidade padrão das frentes. Pode ser alterada no painel (Configurações). */
export const DEFAULT_FRONT_STATUS: Record<FrontKey, FrontStatus> = {
  metodo: "disponivel",
  editora: "disponivel",
  consultoria: "disponivel",
  mentorias: "oculto",
  plataforma: "oculto",
  servicos: "disponivel",
};

export type Station = {
  key: string;
  answer: string;
  name: string;
  reading: string;
  path: string;
  steps: string[];
  fronts: FrontKey[];
};

/** Mapeamento: "Em qual estação está a sua mensagem?" */
export const STATIONS: Station[] = [
  {
    key: "discernimento",
    answer: "Sinto que carrego uma mensagem, mas ainda não consigo defini-la.",
    name: "Estação do discernimento",
    reading:
      "Existe algo em você que insiste em ser dito, mesmo sem nome ainda. Isso não é falta de conteúdo. É uma mensagem pedindo para ser compreendida antes de ser escrita.",
    path: "O seu caminho começa pela escuta. Vamos investigar com você o que você carrega, de onde isso nasceu e a quem pode servir, até que a mensagem central fique clara.",
    steps: ["Discernir"],
    fronts: ["consultoria", "mentorias"],
  },
  {
    key: "organizacao",
    answer: "Tenho muitas ministrações, esboços e anotações.",
    name: "Estação da organização",
    reading:
      "Você já produziu muito. O que falta não é material, é enxergar o fio que conecta tudo aquilo que Deus foi construindo em você ao longo dos anos.",
    path: "Reunimos seus conteúdos, identificamos os temas que se repetem e desenhamos a arquitetura editorial. O que hoje está espalhado passa a ter sequência e direção.",
    steps: ["Organizar", "Estruturar"],
    fronts: ["consultoria", "editora"],
  },
  {
    key: "estrutura",
    answer: "Comecei a escrever, mas preciso de direção.",
    name: "Estação da estrutura",
    reading:
      "Você já deu os primeiros passos, e isso importa. Agora a mensagem precisa de uma estrutura que sustente a escrita até o fim e conduza o leitor com intenção.",
    path: "Revisamos o que já existe, definimos capítulos e jornada do leitor e acompanhamos o desenvolvimento do texto com orientação editorial.",
    steps: ["Estruturar", "Materializar"],
    fronts: ["consultoria", "mentorias"],
  },
  {
    key: "materializacao",
    answer: "Já tenho um manuscrito pronto.",
    name: "Estação da materialização",
    reading:
      "A mensagem já encontrou palavras. Agora ela merece uma forma à altura: um livro cuidado em cada detalhe, do texto à capa.",
    path: "Avaliamos o estágio do manuscrito e apresentamos o caminho editorial adequado: revisão, projeto gráfico, capa, diagramação, produção e publicação, conforme o projeto.",
    steps: ["Materializar"],
    fronts: ["editora", "servicos"],
  },
  {
    key: "propagacao",
    answer: "Já publiquei um livro e quero expandir minha mensagem.",
    name: "Estação da propagação",
    reading:
      "O livro foi o começo. A mensagem que ele carrega pode alcançar mais pessoas e se desdobrar em novos formatos.",
    path: "Trabalhamos posicionamento, comunicação e desdobramentos da obra: conteúdos, cursos, mentorias, encontros e novos projetos.",
    steps: ["Propagar"],
    fronts: ["servicos", "consultoria"],
  },
];

export const FAQ = [
  {
    q: "Preciso ter um livro escrito para procurar a AEON?",
    a: "Não. Nosso trabalho pode começar antes da escrita, ajudando você a discernir sua mensagem, organizar ideias e desenvolver a estrutura do projeto.",
  },
  {
    q: "Tenho ministrações e esboços. Vocês conseguem me ajudar?",
    a: "Sim. Esses materiais são um ótimo ponto de partida. Analisamos os conteúdos, identificamos conexões e ajudamos a construir uma estrutura coerente.",
  },
  {
    q: "Ainda não sei sobre o que escrever. Posso procurar vocês?",
    a: "Sim. O discernimento é a primeira etapa do Método AEON. Queremos compreender o que você carrega antes de definir o formato.",
  },
  {
    q: "Já tenho um livro escrito. Posso publicá-lo?",
    a: "Podemos avaliar o estágio do manuscrito e apresentar um caminho editorial adequado para ele.",
  },
  {
    q: "A AEON trabalha apenas com livros?",
    a: "Não. O ecossistema contempla projetos autorais, conteúdos, posicionamento e outros desdobramentos da mensagem. Não queremos encaixar sua mensagem em um formato, e sim encontrar o formato que melhor serve a ela.",
  },
  {
    q: "Quanto custa desenvolver um livro?",
    a: "Cada projeto tem necessidades particulares. Elaboramos a proposta de acordo com o estágio da mensagem, a complexidade da obra e os serviços necessários, depois de uma conversa.",
  },
  {
    q: "Como começo?",
    a: "Com uma conversa. Queremos conhecer sua história, compreender seu momento e apresentar possibilidades. Você pode chamar a equipe no WhatsApp ou enviar seu projeto pelo formulário.",
  },
] as const;

/* ---------- Segunda etapa ---------- */

/** O que pode nascer de uma mensagem. */
export const OUTCOMES = ["Livros", "Metodologias", "Cursos", "Conteúdos", "Projetos autorais"] as const;

/** Mapa da Sua Mensagem: três perguntas. */
export const MAP_MATERIALS = [
  "Ministrações ou pregações",
  "Esboços e anotações",
  "Estudos bíblicos",
  "Cadernos e diários",
  "Áudios, vídeos ou lives",
  "Textos já escritos",
  "Um manuscrito completo",
  "Um livro já publicado",
  "Por enquanto, só a mensagem",
] as const;

export const MAP_GOALS = [
  { key: "livro", label: "Um livro" },
  { key: "metodologia", label: "Uma metodologia ou um curso" },
  { key: "conteudos", label: "Conteúdos para alcançar mais pessoas" },
  { key: "projeto", label: "Um projeto autoral mais amplo" },
  { key: "nao-sei", label: "Ainda não sei, quero descobrir" },
] as const;

export const GOAL_NOTE: Record<(typeof MAP_GOALS)[number]["key"], string> = {
  livro: "Como você deseja um livro, a arquitetura editorial e o desenvolvimento da obra entram no centro da conversa.",
  metodologia:
    "Como você pensa em uma metodologia ou curso, vale estruturar primeiro a mensagem central. É ela que sustenta qualquer formato.",
  conteudos: "Para alcançar mais pessoas, a mensagem precisa de clareza e posicionamento antes de ganhar volume.",
  projeto: "Um projeto autoral mais amplo pede uma visão de conjunto: o que nasce primeiro e o que pode se desdobrar depois.",
  "nao-sei": "Não saber o formato ainda é um ótimo começo. É justamente o que o discernimento ajuda a responder.",
};

/** Carta dos fundadores (dossiê de comunicação, aprovada com a assinatura de Larissa e Thierry). */
export const FOUNDERS_LETTER = [
  "Ao longo da nossa caminhada, começamos a perceber quantas pessoas carregavam mensagens profundas, mas não conseguiam encontrar um caminho para desenvolvê-las.",
  "Pessoas que haviam vivido processos com Deus, recebido ensinamentos, desenvolvido conhecimentos e acumulado experiências que poderiam servir a tantas outras pessoas. Mas, muitas vezes, tudo isso permanecia guardado. Não por falta de conteúdo, mas por falta de clareza, estrutura e direção.",
  "Foi nesse lugar que nasceu a AEON. Nasceu do desejo de servir pessoas na construção daquilo que carregam. De ajudá-las a enxergar conexões que ainda não haviam percebido, organizar pensamentos e desenvolver mensagens com profundidade.",
  "Acreditamos que a excelência também é uma forma de honrar aquilo que nos foi confiado. Por isso, queremos cuidar de cada etapa, desde a primeira conversa até a materialização da obra.",
  "Nosso desejo é que você não encontre na AEON apenas uma empresa para executar um projeto, mas uma equipe disposta a compreender aquilo que você deseja construir.",
  "Será um privilégio conhecer a sua história.",
];

/** Frases da própria fundadora, retiradas dos textos enviados por ela. */
export const FOUNDER_QUOTES = [
  "Uma mensagem pode alcançar lugares onde a nossa presença física jamais chegará.",
  "A excelência também é uma forma de honrar aquilo que nos foi confiado.",
];
