import Image from "next/image";
import { ContactButton } from "@/components/flow/ContactButton";
import { StepForm } from "@/components/flow/StepForm";
import { getSettings } from "@/lib/data";
import { SOLUCAO_DO_INTERESSE, SOLUCOES } from "@/lib/flows/studio";
import { pageMeta } from "@/lib/seo";
import { WA_PRODUCT, WA_SENT } from "@/lib/whatsapp-messages";
import "../studio.css";

export const generateMetadata = () =>
  pageMeta({
    title: "Solicitar orçamento | AEON Studio",
    absolute: true,
    description: "Conte o que você deseja construir e receba uma proposta da equipe da AEON Studio.",
    path: "/studio/orcamento",
    image: "/images/studio/og.jpg",
  });

export default async function Orcamento({ searchParams }: { searchParams: Promise<{ interesse?: string | string[] }> }) {
  const [s, { interesse }] = await Promise.all([getSettings(), searchParams]);
  const solucao = typeof interesse === "string" && Object.hasOwn(SOLUCAO_DO_INTERESSE, interesse) ? SOLUCOES[SOLUCAO_DO_INTERESSE[interesse]] : undefined;
  return (
    <div className="studio st-form">
      <aside aria-hidden>
        <Image src="/images/studio/projeto-mentoria.webp" alt="" fill sizes="(min-width: 1024px) 60vw, 1px" />
      </aside>
      <div className="st-form-area">
        <StepForm
          product="studio"
          initial={solucao ? { solucoes: [solucao] } : undefined}
          contact={
            <ContactButton product="studio" place="formulario_studio" number={s.whatsapp} message={WA_PRODUCT.studio} className="flow-link inline-flex! items-center">
              Prefiro conversar pelo WhatsApp
            </ContactButton>
          }
          success={
            <>
              <h1 className="flow-title flow-title--intro">Recebemos seu projeto!</h1>
              <p className="flow-text">
                Nossa equipe conhecerá melhor suas necessidades e entrará em contato para direcionar a melhor solução para você.
              </p>
              <p className="flow-text">Se preferir, você já pode começar a conversa.</p>
              <div className="flow-actions mt-8!">
                <ContactButton product="studio" place="pos_envio" number={s.whatsapp} message={WA_SENT.studio} withTopic>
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
