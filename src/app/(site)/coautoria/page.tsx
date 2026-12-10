import type { Metadata } from "next";
import { CoauthorshipLanding } from "@/components/site/CoauthorshipLanding";
import { FinalCta, PageHero } from "@/components/site/ui";
import { getCurrentCoauthorship, getSettings } from "@/lib/data";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const p = await getCurrentCoauthorship();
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
  if (!project) {
    return (
      <>
        <PageHero label="Coautoria" title="Uma nova obra. Muitas vozes. Um legado em comum.">
          <p>Em breve, novos projetos de coautoria. Fale conosco para ser avisada quando as inscrições abrirem.</p>
        </PageHero>
        <FinalCta title="Quer ser avisada da próxima coautoria?" cta="Falar com a AEON" href="/contato" />
      </>
    );
  }
  return <CoauthorshipLanding project={project} settings={settings} />;
}
