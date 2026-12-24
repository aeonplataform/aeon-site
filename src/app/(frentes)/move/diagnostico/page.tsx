import Image from "next/image";
import { StepForm } from "@/components/flow/StepForm";
import { pageMeta } from "@/lib/seo";
import "./diagnostico.css";

export const revalidate = 60;

export const generateMetadata = () =>
  pageMeta({
    title: "Diagnóstico AEON Move",
    absolute: true,
    description: "Em poucos minutos, conte sobre sua atuação, seu momento e a maneira como você tem se comunicado.",
    path: "/move/diagnostico",
    image: "/images/move/og.jpg",
  });

export default function Diagnostico() {
  return (
    <div className="pr-diag">
      <Image src="/images/marca/rasgo.webp" alt="" width={800} height={1199} priority className="pr-diag-art" />
      <div className="wrap">
        <p className="eyebrow pr-diag-name">Diagnóstico AEON Move</p>
        <StepForm product="presence" onDone="/move/resultado" className="pr-diag-form" />
      </div>
    </div>
  );
}
