import type { Metadata } from "next";
import Image from "next/image";
import { StepForm } from "@/components/flow/StepForm";
import "./diagnostico.css";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Diagnóstico AEON Move" },
  description: "Em poucos minutos, conte sobre sua atuação, seu momento e a maneira como você tem se comunicado.",
  alternates: { canonical: "/move/diagnostico" },
};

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
