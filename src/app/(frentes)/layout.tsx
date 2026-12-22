import { FrontHeader } from "@/components/flow/FrontHeader";
import { ClientEffects } from "@/components/site/ClientEffects";
import { Consent } from "@/components/site/Consent";
import { Footer } from "@/components/site/Footer";
import { getSettings } from "@/lib/data";

/** Páginas das frentes comerciais: funcionam sozinhas em campanhas, sem o menu completo do site. */
export default async function FrontsLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <FrontHeader />
      <main id="conteudo">{children}</main>
      <Footer settings={s} />
      <Consent gaId={s.ga_id} pixelId={s.meta_pixel_id} gtmId={s.gtm_id} adsId={s.google_ads_id} adsLabel={s.google_ads_label} />
      <ClientEffects />
    </>
  );
}
