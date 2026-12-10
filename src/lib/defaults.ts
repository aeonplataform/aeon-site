import type { Book, Coauthorship, Settings } from "./types";

export const DEFAULT_SETTINGS: Settings = {
  whatsapp: "5511982782617",
  instagram: "aeon.plataforma",
  email: "",
  company_name: "AEON",
  legal_name: "",
  cnpj: "",
  founder_name: "Larissa Juliana",
  founder_bio: "",
  founder_photo_url: "",
  hero_image_url: "",
  seo_title: "AEON | Ecossistema editorial",
  seo_description:
    "A AEON transforma histórias, conhecimentos e mensagens em livros, autoridade e legado. Desenvolvimento editorial, publicação e coautoria para autoras.",
  og_image_url: "",
  ga_id: "",
  meta_pixel_id: "",
  wa_msg_home: "Olá! Conheci a AEON pelo site e gostaria de conversar sobre meu projeto editorial.",
  wa_msg_publicacao: "Olá! Tenho interesse em desenvolver e publicar meu livro com a AEON.",
  wa_msg_coautoria: "Olá! Gostaria de receber informações sobre o próximo projeto de coautoria da AEON.",
  faq: [],
};

const b = (slug: string, title: string, file: string, author: string, sort: number, featured = false): Book => ({
  id: slug,
  slug,
  title,
  subtitle: null,
  category: null,
  synopsis: null,
  cover_url: `/images/livros/${file}.webp`,
  gallery: [],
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
  b("forte-diante-das-afrontas", "Forte diante das afrontas", "forte", "Priscila Gonzaga", 1, true),
  b("o-avesso-perfeito", "O Avesso Perfeito", "avesso", "Suallen Calábria", 2, true),
  b("despertar-da-noiva", "Despertar da Noiva", "despertar", "Larissa Juliana Borges", 3, true),
  b("do-meu-jeito-ou-do-dele", "Do meu jeito ou do Dele?", "do-meu-jeito", "Zetty Solidade", 4),
  b("corrida-da-vida", "Corrida da Vida", "corrida", "Andressa Rabello", 5),
  b("rainha-ovelha", "Rainha Ovelha", "rainha", "Andrea Moreira", 6),
];

export const FALLBACK_COAUTHORSHIP: Coauthorship = {
  id: "",
  slug: "2027",
  is_current: true,
  published: true,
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
