import { cache } from "react";
import { publicClient } from "./supabase/public";
import { DEFAULT_SETTINGS, FALLBACK_BOOKS, FALLBACK_COAUTHORSHIP } from "./defaults";
import type { Book, Coauthorship, Settings, Testimonial } from "./types";

const BOOK_SELECT =
  "id,slug,title,subtitle,category,synopsis,cover_url,gallery,purchase_url,status,featured,published,release_date,sort,site_book_authors(site_authors(id,name,slug,bio,photo_url))";

type BookRow = Omit<Book, "authors"> & {
  site_book_authors: { site_authors: Book["authors"][number] | null }[];
};

function mapBook(row: BookRow): Book {
  const { site_book_authors, ...rest } = row;
  return {
    ...rest,
    gallery: Array.isArray(rest.gallery) ? rest.gallery : [],
    authors: (site_book_authors ?? []).map((x) => x.site_authors).filter(Boolean) as Book["authors"],
  };
}

export const getSettings = cache(async (): Promise<Settings> => {
  const db = publicClient();
  if (!db) return DEFAULT_SETTINGS;
  const { data } = await db.from("site_settings").select("data").eq("id", 1).maybeSingle();
  return { ...DEFAULT_SETTINGS, ...((data?.data as Partial<Settings>) ?? {}) };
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
  if (!db) return FALLBACK_COAUTHORSHIP;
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
  if (!db) return slug === FALLBACK_COAUTHORSHIP.slug ? FALLBACK_COAUTHORSHIP : null;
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
  if (!db) return [FALLBACK_COAUTHORSHIP];
  const { data } = await db.from("site_coauthorship_projects").select("*").eq("published", true);
  return (data as Coauthorship[]) ?? [];
});
