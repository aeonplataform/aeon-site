import type { Metadata } from "next";
import { ContactButton } from "@/components/flow/ContactButton";
import { CtaLink } from "@/components/flow/CtaLink";
import { AiPreview } from "@/components/presence/AiPreview";
import { ContentLab } from "@/components/presence/ContentLab";
import { Hero } from "@/components/presence/Hero";
import { Journey } from "@/components/presence/Journey";
import { Organize } from "@/components/presence/Organize";
import { Paths } from "@/components/presence/Paths";
import { Pillars } from "@/components/presence/Pillars";
import { Team } from "@/components/presence/Team";
import { getSettings } from "@/lib/data";
import "./move.css";

const title = "AEON Move: posicionamento e gestão estratégica de presença digital";
const description =
  "Agência de marketing digital para quem carrega uma mensagem: posicionamento, estratégia, criação de conteúdo e acompanhamento contínuo. Faça o Diagnóstico AEON Move.";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/move" },
  openGraph: { type: "website", locale: "pt_BR", siteName: "AEON", url: "/move", title, description, images: [{ url: "/images/move/og.jpg", width: 1200, height: 630, alt: "AEON Move" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/move/og.jpg"] },
};

const TALK = "Olá! Estou na página do AEON Move e gostaria de conversar com a equipe sobre a minha presença digital.";

export default async function Move() {
  const { whatsapp } = await getSettings();
  return (
    <div className="pr">
      <Hero />
      <Organize />
      <Pillars />
      <ContentLab />
      <Journey />
      <Team />
      <Paths
        talk={
          <ContactButton product="presence" place="move_modalidades" number={whatsapp} message={TALK} className="btn btn-ghost">
            Conversar pelo WhatsApp
          </ContactButton>
        }
      />
      <AiPreview />
      <section className="pr-final" aria-labelledby="presence-final">
        <div className="wrap reveal">
          <h2 id="presence-final" className="display">
            O que sua mensagem poderia alcançar se tivesse a <em>estratégia certa?</em>
          </h2>
          <p>
            Queremos conhecer seu perfil, compreender seus desafios e identificar as oportunidades que existem na sua comunicação.
          </p>
          <p>Faça nosso diagnóstico e descubra como podemos ajudar você a desenvolver sua presença digital.</p>
          <div className="pr-final-actions">
            <CtaLink product="presence" place="final" className="btn btn-light">
              Quero fazer meu diagnóstico
            </CtaLink>
            <ContactButton product="presence" place="move_final" number={whatsapp} message={TALK} className="btn btn-ghost-light">
              Conversar pelo WhatsApp
            </ContactButton>
          </div>
        </div>
      </section>
    </div>
  );
}
