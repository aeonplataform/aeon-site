import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoauthorshipLanding } from "@/components/site/CoauthorshipLanding";
import { getCoauthorship, getSettings } from "@/lib/data";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getCoauthorship(slug);
  if (!p) return {};
  const title = p.book_title ? `Coautoria: ${p.book_title}` : "Projeto de coautoria";
  return {
    title,
    description: p.hero_subtitle || p.description || undefined,
    alternates: { canonical: `/coautoria/${p.slug}` },
    openGraph: { title, images: p.cover_url ? [{ url: p.cover_url }] : undefined },
  };
}

export default async function CoautoriaProjeto({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [project, settings] = await Promise.all([getCoauthorship(slug), getSettings()]);
  if (!project) notFound();
  return <CoauthorshipLanding project={project} settings={settings} />;
}
