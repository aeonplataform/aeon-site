import type { FrontKey, FrontStatus } from "./content";

export type Settings = {
  whatsapp: string;
  instagram: string;
  email: string;
  company_name: string;
  legal_name: string;
  cnpj: string;
  founder_name: string;
  founder_bio: string;
  founder_photo_url: string;
  cofounder_name: string;
  cofounder_bio: string;
  cofounder_photo_url: string;
  founders_photo_url: string;
  /** Esteira de fotografias reais no fim da home. */
  home_strip: string[];
  founder_video_url: string;
  hero_image_url: string;
  seo_title: string;
  seo_description: string;
  og_image_url: string;
  ga_id: string;
  meta_pixel_id: string;
  gtm_id: string;
  google_ads_id: string;
  google_ads_label: string;
  wa_msg_home: string;
  wa_msg_publicacao: string;
  wa_msg_coautoria: string;
  faq: { q: string; a: string }[];
  fronts: Partial<Record<FrontKey, FrontStatus>>;
};

export type BookStatus = "publicado" | "lancamento" | "desenvolvimento";

export type Author = {
  id: string;
  slug: string;
  name: string;
  bio: string | null;
  photo_url: string | null;
  instagram: string | null;
  published: boolean;
  sort: number;
};

export type BookVideo = { url: string; poster?: string; caption?: string };

export type Book = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  category: string | null;
  synopsis: string | null;
  cover_url: string | null;
  portrait_url: string | null;
  portrait_alt: string | null;
  /** Ponto focal da foto da autora (object-position), ex.: "50% 35%". */
  portrait_focus: string | null;
  gallery: string[];
  story: string | null;
  process: string | null;
  design_notes: string | null;
  interior: string[];
  backstage: string[];
  launch: string[];
  videos: BookVideo[];
  purchase_url: string | null;
  status: BookStatus | null;
  featured: boolean;
  published: boolean;
  release_date: string | null;
  sort: number;
  authors: Pick<Author, "id" | "name" | "slug" | "bio" | "photo_url">[];
};

export type Testimonial = {
  id: string;
  kind: "depoimento" | "video" | "foto" | "bastidores" | "lancamento";
  author_name: string;
  author_role: string | null;
  quote: string | null;
  video_url: string | null;
  image_url: string | null;
  poster_url: string | null;
  book_id: string | null;
  published: boolean;
  sort: number;
};

export type IncludedItem = { text: string; confirmed: boolean };
export type ScheduleItem = { label: string; date: string };

export type Coauthorship = {
  id: string;
  slug: string;
  is_current: boolean;
  published: boolean;
  registrations_open: boolean;
  book_title: string | null;
  hero_title: string | null;
  hero_subtitle: string | null;
  description: string | null;
  theme: string | null;
  purpose: string | null;
  audience: string | null;
  editorial_vision: string | null;
  coauthor_count: number | null;
  launch_forecast: string | null;
  schedule: ScheduleItem[];
  included: IncludedItem[];
  show_investment: boolean;
  price_full: string | null;
  payment_terms: string | null;
  installments: string | null;
  spots: string | null;
  registration_deadline: string | null;
  payment_url: string | null;
  contract_terms: string | null;
  cover_url: string | null;
  accent_color: string | null;
};

export const LEAD_STATUS = {
  novo: "Novo lead",
  em_atendimento: "Em atendimento",
  reuniao_agendada: "Reunião agendada",
  proposta_enviada: "Proposta enviada",
  negociacao: "Negociação",
  convertido: "Convertido",
  encerrado: "Encerrado",
} as const;
export type LeadStatus = keyof typeof LEAD_STATUS;

export const LEAD_KIND = {
  publicacao: "Publicação",
  mapeamento: "Mapeamento",
  coautoria: "Coautoria",
  contato: "Contato",
  presence: "Move",
  growth: "Growth",
  studio: "Studio",
  "12vozes": "Movimento 12 Vozes",
} as const;
export type LeadKind = keyof typeof LEAD_KIND;

/** Respostas legíveis de um lead, sem repetir os dados de contato. */
export function leadAnswers(l: Pick<Lead, "answers" | "answers_view">): [string, string][] {
  if (l.answers_view?.length) return l.answers_view.filter((v) => !["nome", "whatsapp", "email"].includes(v.id)).map((v) => [v.q, v.a]);
  return Object.entries(l.answers ?? {}).map(([k, v]) => [k, String(v)]);
}

export type Lead = {
  id: string;
  created_at: string;
  kind: LeadKind;
  name: string;
  email: string;
  whatsapp: string | null;
  instagram: string | null;
  city_state: string | null;
  answers: Record<string, unknown>;
  /** Perguntas e respostas na ordem do formulário (frentes comerciais). */
  answers_view?: { id: string; q: string; a: string }[];
  coauthorship_id: string | null;
  source_page: string | null;
  referrer: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  consent: boolean;
  consent_text: string;
  status: LeadStatus;
  notes: string | null;
};

export const BOOK_STATUS_LABEL: Record<BookStatus, string> = {
  publicado: "Publicado",
  lancamento: "Próximo lançamento",
  desenvolvimento: "Em desenvolvimento",
};
