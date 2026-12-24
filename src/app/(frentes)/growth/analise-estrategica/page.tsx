import Image from "next/image";
import { ContactButton } from "@/components/flow/ContactButton";
import { StepForm } from "@/components/flow/StepForm";
import { getSettings } from "@/lib/data";
import { WA_PRODUCT } from "@/lib/whatsapp-messages";
import { pageMeta } from "@/lib/seo";
import "../growth.css";

export const generateMetadata = () =>
  pageMeta({
    title: "Análise estratégica Growth",
    description: "Conte sua trajetória, seus projetos e o que deseja construir. A equipe da AEON analisa cada resposta.",
    path: "/growth/analise-estrategica",
    image: "/images/growth/og.jpg",
    index: false,
  });

export default async function GrowthFormPage() {
  const { whatsapp } = await getSettings();
  return (
    <div className="gr gr-form">
      <div aria-hidden className="gr-form-art">
        <Image src="/images/growth/mensagem.webp" alt="" fill sizes="(min-width: 1024px) 36vw, 1px" />
      </div>
      <div className="gr-form-in">
        <StepForm
          product="growth"
          onDone="/growth/resultado"
          className="gr-form-flow"
          contact={
            <ContactButton product="growth" place="formulario_growth" number={whatsapp} message={WA_PRODUCT.growth} className="flow-link inline-flex! items-center">
              Prefiro conversar pelo WhatsApp
            </ContactButton>
          }
        />
      </div>
    </div>
  );
}
