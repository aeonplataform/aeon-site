import type { MetadataRoute } from "next";
import { getBooks, getCoauthorships } from "@/lib/data";
import { SITE_URL } from "@/lib/env";
import { PRODUCTS } from "@/lib/products";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [books, projects] = await Promise.all([getBooks(), getCoauthorships()]);
  const now = new Date();
  const paths = ["", "/sobre", "/metodo", "/ecossistema", "/livros", "/publique", "/contato", "/privacidade", "/diagnostico", "/links", ...Object.values(PRODUCTS).map((p) => p.path)];
  if (projects.some((p) => p.is_current)) paths.push("/coautoria");
  const pages = paths.map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : p === "/publique" || p === "/metodo" ? 0.9 : 0.7,
  }));
  return [
    ...pages,
    ...books.map((b) => ({ url: `${SITE_URL}/livros/${b.slug}`, lastModified: now, priority: 0.6 })),
    ...projects.filter((p) => !p.is_current).map((p) => ({ url: `${SITE_URL}/coautoria/${p.slug}`, lastModified: now, priority: 0.7 })),
  ];
}
