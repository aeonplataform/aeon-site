import type { Metadata, Viewport } from "next";
import { BioTracker } from "@/components/links/BioTracker";
import { BioView } from "@/components/links/BioView";
import { Consent } from "@/components/site/Consent";
import { getBio } from "@/lib/bio";
import { getSettings } from "@/lib/data";
import "./links.css";

/** Campanhas com data de início e término entram e saem sozinhas: a página se atualiza a cada minuto. */
export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "AEON | Links" },
  description: "O que vem do alto pede forma. Converse com a equipe da AEON, faça seu Diagnóstico AEON e conheça nossas obras.",
  alternates: { canonical: "/links" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "AEON",
    url: "/links",
    title: "AEON | Aquilo que atravessa o tempo",
    description: "Um ecossistema para transformar mensagens em projetos, livros e legados.",
    images: [{ url: "/og/links.jpg", width: 1200, height: 630, alt: "AEON, aquilo que atravessa o tempo" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/links.jpg"] },
};

export const viewport: Viewport = { themeColor: "#fff6f6" };

export default async function Links() {
  const [{ page, links }, s] = await Promise.all([getBio(), getSettings()]);
  return (
    <>
      <main id="conteudo">
        <BioView page={page} links={links} whatsapp={s.whatsapp} instagram={s.instagram} />
      </main>
      <BioTracker />
      <Consent gaId={s.ga_id} pixelId={s.meta_pixel_id} gtmId={s.gtm_id} adsId={s.google_ads_id} adsLabel={s.google_ads_label} />
    </>
  );
}
