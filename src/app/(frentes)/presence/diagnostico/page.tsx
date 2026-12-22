import type { Metadata } from "next";
import Image from "next/image";
import { StepForm } from "@/components/flow/StepForm";
import "./diagnostico.css";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Diagnóstico de presença digital | AEON Presence" },
  description: "Em poucos minutos, conte sobre sua atuação, seu momento e a maneira como você tem se comunicado.",
  alternates: { canonical: "/presence/diagnostico" },
};

export default function Diagnostico() {
  return (
    <div className="pr-diag">
      <Image src="/images/marca/rasgo.webp" alt="" width={800} height={1199} priority className="pr-diag-art" />
      <div className="wrap">
        <StepForm product="presence" onDone="/presence/resultado" className="pr-diag-form" />
      </div>
    </div>
  );
}
