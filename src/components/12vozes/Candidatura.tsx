"use client";

import Link from "next/link";
import { StepForm } from "@/components/flow/StepForm";

export function Candidatura() {
  return <StepForm product="12vozes" className="vz-form" success={<Confirmation />} />;
}

function Confirmation() {
  return (
    <>
      <h1 className="vz-title text-[clamp(2.4rem,1.6rem+3.6vw,4rem)] text-[#2a1021]">Sua história merece ser ouvida.</h1>
      <p className="mt-6 text-[1.1rem] leading-relaxed">
        Recebemos sua candidatura. Nossa equipe irá conhecer suas respostas e entrar em contato para conversar sobre a possibilidade de construirmos essa
        história juntas.
      </p>
      <p className="mt-4 text-[1.1rem] leading-relaxed">Obrigada por compartilhar um pouco daquilo que você carrega.</p>
      <p className="mt-10">
        <Link href="/12vozes" className="link-line font-semibold text-[#2a1021]">
          Voltar para a página do movimento
        </Link>
      </p>
    </>
  );
}
