import Image from "next/image";
import { StepForm } from "@/components/flow/StepForm";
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

export default function GrowthFormPage() {
  return (
    <div className="gr gr-form">
      <div aria-hidden className="gr-form-art">
        <Image src="/images/growth/mensagem.webp" alt="" fill sizes="(min-width: 1024px) 36vw, 1px" />
      </div>
      <div className="gr-form-in">
        <StepForm product="growth" onDone="/growth/resultado" className="gr-form-flow" />
      </div>
    </div>
  );
}
