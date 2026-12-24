"use client";

import Link from "next/link";
import { ContactButton } from "@/components/flow/ContactButton";
import { StepForm } from "@/components/flow/StepForm";
import { WA_PRODUCT, WA_SENT } from "@/lib/whatsapp-messages";

export function Candidatura({ whatsapp }: { whatsapp: string }) {
  return (
    <StepForm
      product="12vozes"
      className="vz-form"
      contact={
        <ContactButton product="12vozes" place="formulario_12vozes" number={whatsapp} message={WA_PRODUCT["12vozes"]} className="flow-link inline-flex! items-center">
          Prefiro conversar pelo WhatsApp
        </ContactButton>
      }
      success={<Confirmation whatsapp={whatsapp} />}
    />
  );
}

function Confirmation({ whatsapp }: { whatsapp: string }) {
  return (
    <>
      <h1 className="vz-title text-[clamp(2.4rem,1.6rem+3.6vw,4rem)] text-[#2a1021]">Sua história merece ser ouvida.</h1>
      <p className="mt-6 text-[1.1rem] leading-relaxed">
        Recebemos sua candidatura. Nossa equipe irá conhecer suas respostas e entrar em contato para conversar sobre a possibilidade de construirmos essa
        história juntas.
      </p>
      <p className="mt-4 text-[1.1rem] leading-relaxed">Obrigada por compartilhar um pouco daquilo que você carrega.</p>
      <p className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <ContactButton product="12vozes" place="12vozes_sucesso" number={whatsapp} message={WA_SENT["12vozes"]} className="vz-btn vz-btn-plum">
          Conversar com a equipe
        </ContactButton>
        <Link href="/12vozes" className="link-line font-semibold text-[#2a1021]">
          Voltar para a página do movimento
        </Link>
      </p>
    </>
  );
}
