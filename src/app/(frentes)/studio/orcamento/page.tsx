import type { Metadata } from "next";
import Image from "next/image";
import { ContactButton } from "@/components/flow/ContactButton";
import { StepForm } from "@/components/flow/StepForm";
import { getSettings } from "@/lib/data";
import { SOLUCOES, type SolucaoSlug } from "@/lib/flows/studio";
import "../studio.css";

export const metadata: Metadata = {
  title: { absolute: "Solicitar orçamento | AEON Studio" },
  description: "Conte o que você deseja construir e receba uma proposta da equipe do AEON Studio.",
  alternates: { canonical: "/studio/orcamento" },
};

export default async function Orcamento({ searchParams }: { searchParams: Promise<{ solucao?: string | string[] }> }) {
  const [s, { solucao }] = await Promise.all([getSettings(), searchParams]);
  const escolha = typeof solucao === "string" && Object.hasOwn(SOLUCOES, solucao) ? SOLUCOES[solucao as SolucaoSlug] : undefined;
  return (
    <div className="studio st-form">
      <aside aria-hidden>
        <Image src="/images/studio/cena-mentoria.webp" alt="" width={2080} height={1440} sizes="(min-width: 1024px) 60vw, 1px" />
      </aside>
      <div className="st-form-area">
        <StepForm
          product="studio"
          initial={escolha ? { solucao: escolha } : undefined}
          success={
            <>
              <h1 className="flow-title flow-title--intro">Seu pedido foi recebido.</h1>
              <p className="flow-text">
                Obrigada por contar sobre o seu projeto. Nossa equipe vai ler suas respostas e entrar em contato pelo WhatsApp informado, com a
                solução mais adequada e os próximos passos.
              </p>
              <p className="flow-text">Se preferir, você já pode começar a conversa.</p>
              <div className="flow-actions mt-8!">
                <ContactButton product="studio" place="pos_envio" number={s.whatsapp} message="Olá! Acabei de solicitar um orçamento no AEON Studio e gostaria de conversar sobre o meu projeto.">
                  Conversar com a equipe
                </ContactButton>
              </div>
            </>
          }
        />
      </div>
    </div>
  );
}
