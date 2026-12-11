import type { Metadata } from "next";
import { BioPreview } from "@/components/links/BioPreview";
import { DEFAULT_BIO_LINKS, DEFAULT_BIO_PAGE } from "@/lib/bio";
import { getSettings } from "@/lib/data";
import "../links.css";

export const metadata: Metadata = { title: { absolute: "Prévia | Links da Bio" }, robots: { index: false, follow: false } };

/** Prévia usada dentro do AEON OS: recebe do painel o conteúdo ainda não salvo e não registra visitas. */
export default async function Previa() {
  const s = await getSettings();
  return <BioPreview initialPage={DEFAULT_BIO_PAGE} initialLinks={DEFAULT_BIO_LINKS} whatsapp={s.whatsapp} instagram={s.instagram} />;
}
