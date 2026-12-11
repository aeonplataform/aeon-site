import type { Book, Coauthorship, Settings } from "./types";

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
  cofounder_bio: "",
  cofounder_photo_url: "",
  founders_photo_url: "/images/fundadores/larissa-e-thierry.webp",
  founder_video_url: "",
  hero_image_url: "",
  seo_title: "AEON | Aquilo que atravessa o tempo",
  seo_description:
    "Ecossistema cristão de discernimento, estruturação e materialização de mensagens. Você não precisa chegar com um livro pronto: começamos pela sua mensagem.",
  og_image_url: "",
  ga_id: "",
  meta_pixel_id: "",
  wa_msg_home: "Olá! Conheci a AEON pelo site e gostaria de conversar sobre meu projeto editorial.",
  wa_msg_publicacao: "Olá! Tenho interesse em desenvolver e publicar meu livro com a AEON.",
  wa_msg_coautoria: "Olá! Gostaria de receber informações sobre o próximo projeto de coautoria da AEON.",
  faq: [],
  fronts: {},
};

const b = (slug: string, title: string, file: string, author: string, sort: number, featured = false, portrait?: string): Book => ({
  id: slug,
  slug,
  title,
  subtitle: null,
  category: null,
  synopsis: null,
  cover_url: `/images/livros/${file}.webp`,
  portrait_url: portrait ? `/images/autoras/${portrait}.webp` : null,
  portrait_alt: portrait ? `${author} com o livro ${title}` : null,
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

/** Usado apenas quando o banco não está configurado (desenvolvimento local). */
export const FALLBACK_BOOKS: Book[] = [
  b("forte-diante-das-afrontas", "Forte diante das afrontas", "forte", "Priscila Gonzaga", 1, true, "priscila-gonzaga"),
  b("o-preco-do-florescer", "O Preço do Florescer", "florescer", "Juliana Úngaro", 2, true, "juliana-ungaro"),
  b("do-meu-jeito-ou-do-dele", "Do meu jeito ou do Dele?", "do-meu-jeito", "Zetty Solidade", 3, false, "zetty-solidade"),
  b("organizar-por-dentro", "Organizar por Dentro para elas", "organizar-por-dentro", "Regina Vilela", 4, true, "regina-vilela"),
  b("rainha-ovelha", "Rainha Ovelha", "rainha", "Andrea Moreira", 5, false, "andrea-moreira"),
  b("despertar-da-noiva", "Despertar da Noiva", "despertar", "Larissa Juliana Borges", 6, true, "larissa-despertar"),
  b("o-avesso-perfeito", "O Avesso Perfeito", "avesso", "Suallen Calábria", 7, true),
  b("corrida-da-vida", "Corrida da Vida", "corrida", "Andressa Rabello", 8),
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
