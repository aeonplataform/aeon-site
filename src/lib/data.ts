import { cache } from "react";
import { publicClient } from "./supabase/public";
import { DEFAULT_FRONT_STATUS, FRONTS, type FrontStatus } from "./content";
import { DEFAULT_SETTINGS, FALLBACK_BOOKS } from "./defaults";
import type { Book, Coauthorship, Settings, Testimonial } from "./types";
import { currentMessage } from "./whatsapp-messages";

const BOOK_SELECT =
  "id,slug,title,subtitle,category,synopsis,cover_url,portrait_url,portrait_alt,portrait_focus,gallery,story,process,design_notes,interior,backstage,launch,videos,purchase_url,status,featured,published,release_date,sort,site_book_authors(site_authors(id,name,slug,bio,photo_url))";

type BookRow = Omit<Book, "authors"> & {
  site_book_authors: { site_authors: Book["authors"][number] | null }[];
};

function arr(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && !!x) : [];
}

function mapBook(row: BookRow): Book {
  const { site_book_authors, ...rest } = row;
  return {
    ...rest,
    gallery: arr(rest.gallery),
    interior: arr(rest.interior),
    backstage: arr(rest.backstage),
    launch: arr(rest.launch),
    videos: (Array.isArray(rest.videos) ? rest.videos : []).filter((v) => v && typeof v.url === "string" && v.url),
    authors: (site_book_authors ?? []).map((x) => x.site_authors).filter(Boolean) as Book["authors"],
  };
}

/** Campos vazios no banco usam o padrão do site. */
export function mergeSettings(stored: unknown): Settings {
  const obj = (stored ?? {}) as Record<string, unknown>;
  const clean = Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== "" && v !== null)) as Partial<Settings>;
  const s = { ...DEFAULT_SETTINGS, ...clean };
  return { ...s, wa_msg_home: currentMessage(s.wa_msg_home), wa_msg_publicacao: currentMessage(s.wa_msg_publicacao) };
}

export const getSettings = cache(async (): Promise<Settings> => {
  const db = publicClient();
  if (!db) return DEFAULT_SETTINGS;
  const { data } = await db.from("site_settings").select("data").eq("id", 1).maybeSingle();
  return mergeSettings(data?.data);
});

export const getBooks = cache(async (): Promise<Book[]> => {
  const db = publicClient();
  if (!db) return FALLBACK_BOOKS;
  const { data, error } = await db
    .from("site_books")
    .select(BOOK_SELECT)
    .eq("published", true)
    .order("sort")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return (data as unknown as BookRow[]).map(mapBook);
});

export const getBook = cache(async (slug: string): Promise<Book | null> => {
  const books = await getBooks();
  return books.find((b) => b.slug === slug) ?? null;
});

export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  const db = publicClient();
  if (!db) return [];
  const { data } = await db.from("site_testimonials").select("*").eq("published", true).order("sort");
  return (data as Testimonial[]) ?? [];
});

export const getCurrentCoauthorship = cache(async (): Promise<Coauthorship | null> => {
  const db = publicClient();
  if (!db) return null;
  const { data } = await db
    .from("site_coauthorship_projects")
    .select("*")
    .eq("published", true)
    .eq("is_current", true)
    .maybeSingle();
  return (data as Coauthorship) ?? null;
});

export const getCoauthorship = cache(async (slug: string): Promise<Coauthorship | null> => {
  const db = publicClient();
  if (!db) return null;
  const { data } = await db
    .from("site_coauthorship_projects")
    .select("*")
    .eq("published", true)
    .eq("slug", slug)
    .maybeSingle();
  return (data as Coauthorship) ?? null;
});

export const getCoauthorships = cache(async (): Promise<Coauthorship[]> => {
  const db = publicClient();
  if (!db) return [];
  const { data } = await db.from("site_coauthorship_projects").select("*").eq("published", true);
  return (data as Coauthorship[]) ?? [];
});

/** Frentes do ecossistema com a disponibilidade definida no painel. */
export async function getFronts() {
  const s = await getSettings();
  return FRONTS.map((f) => ({ ...f, status: (s.fronts?.[f.key] ?? DEFAULT_FRONT_STATUS[f.key]) as FrontStatus })).filter(
    (f) => f.status !== "oculto",
  );
}
