import type { Metadata } from "next";
import { CoauthorshipLanding } from "@/components/site/CoauthorshipLanding";
import { notFound } from "next/navigation";
import { getCurrentCoauthorship, getSettings } from "@/lib/data";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const p = await getCurrentCoauthorship();
  if (!p) return { robots: { index: false } };
  const title = p?.book_title ? `Coautoria: ${p.book_title}` : "Livro de coautoria para mulheres";
  const description =
    p?.hero_subtitle ||
    "Participe de uma obra coletiva publicada pela AEON. Uma experiência editorial para mulheres que desejam dar voz às suas histórias.";
  return {
    title,
    description,
    alternates: { canonical: "/coautoria" },
    openGraph: { title, description, images: p?.cover_url ? [{ url: p.cover_url }] : undefined },
  };
}

export default async function Coautoria() {
  const [project, settings] = await Promise.all([getCurrentCoauthorship(), getSettings()]);
  // Enquanto nenhum projeto estiver publicado no painel, a página não existe para o público.
  if (!project) notFound();
  return <CoauthorshipLanding project={project} settings={settings} />;
}
