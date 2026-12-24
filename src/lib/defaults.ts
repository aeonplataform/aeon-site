import type { Book, Coauthorship, Settings } from "./types";
import { WA_AEON, WA_EDITORA, type SiteMessages } from "./whatsapp-messages";

export const FOUNDER_BIO = `Autora, comunicadora, mentora e idealizadora de projetos que conectam propósito, desenvolvimento e materialização de mensagens.

Ao longo de sua caminhada com Deus, Larissa desenvolveu um olhar sensível para identificar mensagens, conectar ideias e ajudar pessoas a compreenderem a profundidade daquilo que carregam.

Como escritora e fundadora do movimento Amigas na Sala, compreendeu que uma mensagem pode alcançar lugares onde nossa presença física jamais chegará e continuar produzindo frutos para além do nosso tempo.

Dessa convicção nasceu a AEON: um ecossistema dedicado a ajudar pessoas a discernir, estruturar e materializar aquilo que Deus confiou a elas.

Seu trabalho une sensibilidade espiritual, inteligência estratégica, arquitetura editorial e desenvolvimento de projetos autorais, com o propósito de transformar mensagens em obras que atravessam gerações.`;

export const DEFAULT_SETTINGS: Settings = {
  whatsapp: "5511982782617",
  instagram: "aeon.plataforma",
  email: "",
  company_name: "AEON",
  legal_name: "",
  cnpj: "",
  founder_name: "Larissa Juliana",
  founder_bio: FOUNDER_BIO,
  founder_photo_url: "/images/larissa-juliana.webp",
  cofounder_name: "Thierry",
  cofounder_bio:
    "Thierry compartilha da convicção de que grandes mensagens precisam de estruturas sólidas para alcançar seu propósito.\n\nAo lado de Larissa Juliana, participa da construção da AEON com uma visão que une propósito, estratégia e excelência, acreditando que aquilo que nasce no coração de Deus merece ser desenvolvido com intencionalidade, responsabilidade e cuidado.\n\nJuntos, carregam o desejo de construir um ecossistema que não apenas materialize mensagens, mas estabeleça legados capazes de atravessar gerações.",
  cofounder_photo_url: "",
  founders_photo_url: "/images/fundadores/larissa-e-thierry.webp",
  home_strip: [
    "/images/autoras/o-preco-do-florescer-livraria.webp",
    "/images/livros/forte-obra.webp",
    "/images/autoras/andressa-rabello-leitura.webp",
    "/images/livros/despertar-obra.webp",
    "/images/autoras/organizar-por-dentro-lancamento.webp",
    "/images/livros/avesso-obra.webp",
    "/images/livros/rainha-obra.webp",
    "/images/livros/do-meu-jeito-obra.webp",
  ],
  founder_video_url: "",
  hero_image_url: "",
  seo_title: "AEON | Aquilo que atravessa o tempo",
  seo_description:
    "Ecossistema cristão de discernimento, estruturação e materialização de mensagens. Você não precisa chegar com um livro pronto: começamos pela sua mensagem.",
  og_image_url: "",
  ga_id: "",
  meta_pixel_id: "",
  gtm_id: "",
  google_ads_id: "",
  google_ads_label: "",
  wa_msg_home: WA_AEON,
  wa_msg_publicacao: WA_EDITORA,
  wa_msg_coautoria: "Olá! Gostaria de receber informações sobre o próximo projeto de coautoria da AEON.",
  faq: [],
  fronts: {},
};

export const siteMessages = (s: Settings): SiteMessages => ({ home: s.wa_msg_home, publicacao: s.wa_msg_publicacao, coautoria: s.wa_msg_coautoria });

const b = (
  slug: string,
  title: string,
  file: string,
  author: string,
  sort: number,
  featured = false,
  portrait?: string,
  focus = "50% 40%",
): Book => ({
  id: slug,
  slug,
  title,
  subtitle: null,
  category: null,
  synopsis: null,
  cover_url: `/images/livros/${file}.webp`,
  portrait_url: portrait ? `/images/autoras/${portrait}.webp` : null,
  portrait_alt: portrait ? `${author} com o livro ${title}` : null,
  portrait_focus: portrait ? focus : null,
  gallery: [],
  story: null,
  process: null,
  design_notes: null,
  interior: [],
  backstage: [],
  launch: [],
  videos: [],
  purchase_url: null,
  status: null,
  featured,
  published: true,
  release_date: null,
  sort,
  authors: [{ id: author, name: author, slug: author, bio: null, photo_url: null }],
});

/** Usado apenas quando o banco não está configurado (desenvolvimento local). Espelha a ordem do banco. */
export const FALLBACK_BOOKS: Book[] = [
  b("despertar-da-noiva", "Despertar da Noiva", "despertar-obra", "Larissa Juliana Borges", 1, true, "larissa-despertar", "50% 50%"),
  b("corrida-da-vida", "Corrida da Vida", "corrida-obra", "Andressa Rabello", 2, true, "andressa-rabello", "50% 50%"),
  b("forte-diante-das-afrontas", "Forte diante das afrontas", "forte-obra", "Priscila Gonzaga", 3, true, "priscila-gonzaga", "50% 40%"),
  b("rainha-ovelha", "Rainha Ovelha", "rainha-obra", "Andrea Moreira", 4, false, "andrea-moreira", "50% 45%"),
  b("o-preco-do-florescer", "O Preço do Florescer", "florescer", "Juliana Úngaro", 5, true, "juliana-ungaro", "50% 60%"),
  b("do-meu-jeito-ou-do-dele", "Do meu jeito ou do Dele?", "do-meu-jeito-obra", "Zetty Solidade", 6, false, "zetty-solidade", "50% 30%"),
  b("organizar-por-dentro", "Organizar por Dentro para elas", "organizar-por-dentro", "Regina Vilela", 7, true, "regina-vilela", "50% 40%"),
  b("o-avesso-perfeito", "O Avesso Perfeito", "avesso-obra", "Suallen Calábria", 8, true),
];

export const FALLBACK_COAUTHORSHIP: Coauthorship = {
  id: "",
  slug: "2027",
  is_current: true,
  published: false,
  registrations_open: true,
  book_title: null,
  hero_title: "Sua história pode fazer parte de um legado maior.",
  hero_subtitle:
    "Uma experiência editorial coletiva para mulheres que desejam dar voz às suas histórias, desenvolver sua escrita e participar da construção de uma obra publicada pela AEON.",
  description:
    "Uma experiência editorial coletiva para mulheres que desejam transformar suas histórias, conhecimentos e mensagens em uma obra que ultrapasse suas próprias trajetórias.",
  theme: null,
  purpose: null,
  audience: null,
  editorial_vision: null,
  coauthor_count: null,
  launch_forecast: "Janeiro de 2027",
  schedule: [],
  included: [],
  show_investment: false,
  price_full: null,
  payment_terms: null,
  installments: null,
  spots: null,
  registration_deadline: null,
  payment_url: null,
  contract_terms: null,
  cover_url: null,
  accent_color: null,
};
