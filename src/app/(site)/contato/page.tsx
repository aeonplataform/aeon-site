import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero, SectionLabel } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a AEON pelo WhatsApp, Instagram ou formulário. Conte sobre o seu projeto editorial.",
  alternates: { canonical: "/contato" },
};

export default async function Contato() {
  const s = await getSettings();
  const ig = s.instagram.replace(/^@/, "");
  return (
    <>
      <PageHero label="Contato" title="Vamos conversar.">
        <p>Para falar sobre o seu livro, sobre a coautoria ou sobre qualquer projeto editorial, escolha o canal que preferir.</p>
      </PageHero>
      <section className="paper">
        <div className="wrap grid gap-16 py-20 md:py-28 lg:grid-cols-12">
          <aside className="space-y-10 lg:col-span-4">
            <div>
              <SectionLabel>WhatsApp</SectionLabel>
              <p className="mt-4 text-muted">O caminho mais rápido para falar com a nossa equipe.</p>
              <WhatsAppLink number={s.whatsapp} message={s.wa_msg_home} origin="contato" className="btn btn-primary mt-5">
                Iniciar conversa
              </WhatsAppLink>
            </div>
            {ig && (
              <div>
                <SectionLabel>Instagram</SectionLabel>
                <a
                  href={`https://www.instagram.com/${ig}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="display mt-4 block text-[1.58rem] text-ink hover:text-blue"
                >
                  @{ig}
                </a>
              </div>
            )}
            {s.email && (
              <div>
                <SectionLabel>E-mail</SectionLabel>
                <a href={`mailto:${s.email}`} className="display mt-4 block text-[1.41rem] break-all text-ink hover:text-blue">
                  {s.email}
                </a>
              </div>
            )}
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <h2 className="display mb-10 text-[1.94rem]">Envie uma mensagem</h2>
            <ContactForm whatsapp={s.whatsapp} waMessage={s.wa_msg_home} />
          </div>
        </div>
      </section>
    </>
  );
}
