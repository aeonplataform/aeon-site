import Image from "next/image";
import { ContactButton } from "@/components/flow/ContactButton";
import { StepForm } from "@/components/flow/StepForm";
import { getSettings } from "@/lib/data";
import { WA_PRODUCT } from "@/lib/whatsapp-messages";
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

export default async function Diagnostico() {
  const { whatsapp } = await getSettings();
  return (
    <div className="pr-diag">
      <Image src="/images/marca/rasgo.webp" alt="" width={800} height={1199} priority className="pr-diag-art" />
      <div className="wrap">
        <p className="eyebrow pr-diag-name">Diagnóstico AEON Move</p>
        <StepForm
          product="presence"
          onDone="/move/resultado"
          className="pr-diag-form"
          contact={
            <ContactButton product="presence" place="formulario_presence" number={whatsapp} message={WA_PRODUCT.presence} className="flow-link inline-flex! items-center">
              Prefiro conversar pelo WhatsApp
            </ContactButton>
          }
        />
      </div>
    </div>
  );
}
