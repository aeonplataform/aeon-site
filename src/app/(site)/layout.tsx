import { ClientEffects } from "@/components/site/ClientEffects";
import { Consent } from "@/components/site/Consent";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { getSettings } from "@/lib/data";
import { SITE_URL } from "@/lib/env";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AEON",
    alternateName: "AEON Ecossistema Editorial",
    url: SITE_URL,
    logo: `${SITE_URL}/images/aeon-logo.png`,
    description: s.seo_description,
    founder: [s.founder_name, s.cofounder_name].filter(Boolean).map((name) => ({ "@type": "Person", name })),
    sameAs: s.instagram ? [`https://www.instagram.com/${s.instagram.replace(/^@/, "")}/`] : undefined,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <Header />
      <main id="conteudo">{children}</main>
      <Footer settings={s} />
      <WhatsAppFloat
        number={s.whatsapp}
        messages={{ home: s.wa_msg_home, publicacao: s.wa_msg_publicacao, coautoria: s.wa_msg_coautoria }}
      />
      <Consent gaId={s.ga_id} pixelId={s.meta_pixel_id} gtmId={s.gtm_id} adsId={s.google_ads_id} adsLabel={s.google_ads_label} />
      <ClientEffects />
    </>
  );
}
