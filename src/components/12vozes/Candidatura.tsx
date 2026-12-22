"use client";

import Link from "next/link";
import { StepForm } from "@/components/flow/StepForm";

export function Candidatura() {
  return <StepForm product="12vozes" className="vz-form" success={<Confirmation />} />;
}

function Confirmation() {
  return (
    <>
      <h1 className="vz-title text-[clamp(2.4rem,1.6rem+3.6vw,4rem)] text-[#2a1021]">Sua candidatura foi recebida.</h1>
      <p className="mt-6 text-[1.1rem] leading-relaxed">Obrigada por compartilhar um pouco da sua história e da mensagem que carrega.</p>
      <p className="mt-4 text-[1.1rem] leading-relaxed">
        Nossa equipe avaliará suas respostas e entrará em contato caso exista alinhamento com o projeto e disponibilidade para a primeira edição.
      </p>
      <p className="mt-10">
        <Link href="/livros" className="link-line font-semibold text-[#2a1021]">
          Conhecer as obras publicadas pela AEON
        </Link>
      </p>
    </>
  );
}
