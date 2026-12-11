import { cache } from "react";
import { publicClient } from "./supabase/public";

/** Página de links da bio (/links). Conteúdo administrado no AEON OS, em Links da Bio. */

export type BioKind = "whatsapp" | "destaque" | "caminho";

export type BioLink = {
  id: string;
  slug: string;
  kind: BioKind;
  eyebrow: string | null;
  title: string;
  subtitle: string | null;
  cta_label: string | null;
  href: string | null;
  wa_message: string | null;
  image_url: string | null;
  image_alt: string | null;
  image_focus: string | null;
  sort: number;
  active: boolean;
  starts_at: string | null;
  ends_at: string | null;
};

export type BioImage = { src: string; alt: string };

export type BioPage = {
  signature: string;
  tagline: string;
  intro: string;
  paths_title: string;
  gallery_title: string;
  closing: string;
  gallery: BioImage[];
};

export const DEFAULT_BIO_PAGE: BioPage = {
  signature: "Aquilo que atravessa o tempo.",
  tagline: "O que vem do alto pede forma.",
  intro: "Um ecossistema para transformar mensagens em projetos, livros e legados.",
  paths_title: "Outros caminhos",
  gallery_title: "Mensagens que encontraram forma",
  closing: "Toda mensagem carrega um potencial de eternidade.",
  gallery: [
    { src: "/images/livros/despertar-obra.webp", alt: "Livro Despertar da Noiva, de Larissa Juliana Borges" },
    { src: "/images/autoras/andressa-rabello-leitura.webp", alt: "Andressa Rabello lendo" },
    { src: "/images/livros/forte-obra.webp", alt: "Livro Forte diante das afrontas, de Priscila Gonzaga" },
    { src: "/images/autoras/zetty-solidade.webp", alt: "Zetty Solidade com o livro Do meu jeito ou do Dele?" },
    { src: "/images/livros/rainha-obra.webp", alt: "Livro Rainha Ovelha" },
    { src: "/images/autoras/regina-vilela.webp", alt: "Regina Vilela com o livro Organizar por Dentro" },
    { src: "/images/livros/avesso-obra.webp", alt: "Livro O Avesso Perfeito, de Suallen Calábria" },
    { src: "/images/autoras/priscila-gonzaga.webp", alt: "Priscila Gonzaga com o livro Forte diante das afrontas" },
    { src: "/images/livros/do-meu-jeito-obra.webp", alt: "Livro Do meu jeito ou do Dele?, de Zetty Solidade" },
    { src: "/images/livros/corrida-obra.webp", alt: "Livro Corrida da Vida, de Andressa Rabello" },
  ],
};

const l = (p: Partial<BioLink> & Pick<BioLink, "slug" | "kind" | "title" | "sort">): BioLink => ({
  id: p.slug,
  eyebrow: null,
  subtitle: null,
  cta_label: null,
  href: null,
  wa_message: null,
  image_url: null,
  image_alt: null,
  image_focus: "50% 50%",
  active: true,
  starts_at: null,
  ends_at: null,
  ...p,
});

/** Usado quando o banco não responde. Espelha o conteúdo inicial da migração 20261211_site_bio_links. */
export const DEFAULT_BIO_LINKS: BioLink[] = [
  l({ slug: "whatsapp", kind: "whatsapp", title: "Converse com nossa equipe", subtitle: "Atendimento direto pelo WhatsApp.", wa_message: "Olá! Vim pelo Instagram da AEON e gostaria de conversar com a equipe.", sort: 10 }),
  l({
    slug: "diagnostico",
    kind: "destaque",
    eyebrow: "Diagnóstico AEON",
    title: "Você carrega uma mensagem, mas ainda não sabe como dar forma a ela?",
    subtitle: "Descubra em qual estágio você está e conheça os próximos passos para materializar sua mensagem.",
    cta_label: "Faça seu Diagnóstico AEON",
    href: "/diagnostico",
    image_url: "/images/links/diagnostico.webp",
    image_alt: "Caderno AEON com as palavras Discernir, Organizar, Materializar, envelopes e caneta sobre a mesa",
    sort: 20,
  }),
  l({ slug: "conheca-a-aeon", kind: "caminho", title: "Conheça a AEON", subtitle: "Nossa visão, essência, metodologia e ecossistema.", href: "/", sort: 30 }),
  l({ slug: "publique-seu-livro", kind: "caminho", title: "Publique seu livro", subtitle: "Da arquitetura da mensagem à materialização da sua obra.", href: "/ecossistema#editora", sort: 40 }),
  l({ slug: "consultoria", kind: "caminho", title: "Consultoria estratégica", subtitle: "Clareza, posicionamento, estruturação e desenvolvimento de projetos.", href: "/ecossistema#consultoria", sort: 50 }),
  l({ slug: "apresente-seu-projeto", kind: "caminho", title: "Apresente seu projeto", subtitle: "Conte-nos o que você deseja construir. Queremos conhecer sua mensagem.", href: "/publique#formulario", sort: 60 }),
  l({ slug: "obras", kind: "caminho", title: "Conheça nossas obras", subtitle: "Descubra mensagens que já encontraram forma através da AEON.", href: "/livros", image_url: "/images/livros/do-meu-jeito-obra.webp", image_alt: "Livro Do meu jeito ou do Dele?", sort: 70 }),
];

/** Links no ar em um instante (ativos e dentro do período da campanha), na ordem definida no painel. */
export function liveLinks(links: BioLink[], at = new Date()): BioLink[] {
  const t = at.getTime();
  return links
    .filter((x) => x.active && (!x.starts_at || new Date(x.starts_at).getTime() <= t) && (!x.ends_at || new Date(x.ends_at).getTime() > t))
    .sort((a, b) => a.sort - b.sort);
}

/** Aceita só textos e imagens válidos; o que faltar usa o padrão. */
export function mergeBioPage(stored: unknown): BioPage {
  const o = (stored && typeof stored === "object" ? stored : {}) as Record<string, unknown>;
  const str = (k: keyof BioPage) => (typeof o[k] === "string" && (o[k] as string).trim() ? (o[k] as string).trim() : (DEFAULT_BIO_PAGE[k] as string));
  const gallery = Array.isArray(o.gallery)
    ? (o.gallery as unknown[])
        .filter((g): g is BioImage => !!g && typeof (g as BioImage).src === "string" && /^(\/|https:\/\/)/.test((g as BioImage).src))
        .map((g) => ({ src: g.src, alt: typeof g.alt === "string" ? g.alt : "" }))
        .slice(0, 16)
    : DEFAULT_BIO_PAGE.gallery;
  return {
    signature: str("signature"),
    tagline: str("tagline"),
    intro: str("intro"),
    paths_title: str("paths_title"),
    gallery_title: str("gallery_title"),
    closing: str("closing"),
    gallery,
  };
}

export const getBio = cache(async (): Promise<{ page: BioPage; links: BioLink[] }> => {
  const db = publicClient();
  if (!db) return { page: DEFAULT_BIO_PAGE, links: liveLinks(DEFAULT_BIO_LINKS) };
  const [p, ls] = await Promise.all([
    db.from("site_bio_page").select("data").eq("id", 1).maybeSingle(),
    db.from("site_bio_links").select("*").order("sort").order("created_at"),
  ]);
  // Se a tabela ainda não existir ou o banco falhar, a página continua de pé com o conteúdo inicial.
  const links = ls.error || !ls.data ? DEFAULT_BIO_LINKS : (ls.data as BioLink[]);
  return { page: mergeBioPage(p.data?.data), links: liveLinks(links) };
});

/** Destino interno ou externo seguro. */
export function safeHref(href: string | null): string | null {
  if (!href) return null;
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  if (/^https:\/\/[^\s]+$/i.test(href)) return href;
  return null;
}
