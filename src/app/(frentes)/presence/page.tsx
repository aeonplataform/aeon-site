import type { Metadata } from "next";
import Image from "next/image";
import { CtaLink } from "@/components/flow/CtaLink";
import { AiPreview } from "@/components/presence/AiPreview";
import { Cases } from "@/components/presence/Cases";
import { ContentLab } from "@/components/presence/ContentLab";
import { Hero } from "@/components/presence/Hero";
import { Journey } from "@/components/presence/Journey";
import { Organize } from "@/components/presence/Organize";
import { Pillars } from "@/components/presence/Pillars";
import { Plans } from "@/components/presence/Plans";
import "./presence.css";

const title = "AEON Presence: gestão estratégica de presença digital";
const description =
  "Posicionamento, narrativa e conteúdo para quem carrega uma mensagem e quer comunicá-la com clareza. Faça o diagnóstico da sua presença digital.";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/presence" },
  openGraph: { type: "website", locale: "pt_BR", siteName: "AEON", url: "/presence", title, description, images: [{ url: "/images/presence/og.jpg", width: 1200, height: 630, alt: "AEON Presence" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/presence/og.jpg"] },
};

export default function Presence() {
  return (
    <div className="pr">
      <Hero />
      <Organize />
      <Pillars />
      <ContentLab />
      <Journey />
      <Plans />
      <AiPreview />
      <Cases />
      <section className="pr-final" aria-labelledby="presence-final">
        <div className="wrap pr-final-grid">
          <div className="reveal pr-final-copy">
            <h2 id="presence-final" className="display h-section">
              O que sua mensagem poderia alcançar se tivesse a <em>estratégia certa?</em>
            </h2>
            <p>
              Queremos conhecer seu perfil, compreender o momento que você está vivendo e identificar oportunidades para fortalecer
              sua comunicação.
            </p>
            <p>Faça nosso diagnóstico de presença digital e descubra por onde começar.</p>
            <CtaLink product="presence" place="final" className="btn btn-light">
              Quero fazer meu diagnóstico
            </CtaLink>
          </div>
          <div className="pr-final-photo">
            <Image
              src="/images/presence/larissa-caminhando.webp"
              alt="Larissa Juliana, fundadora da AEON, com seu livro nas mãos"
              width={600}
              height={1260}
              sizes="(min-width: 1024px) 30vw, 60vw"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
