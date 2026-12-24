import Image from "next/image";
import { Candidatura } from "@/components/12vozes/Candidatura";
import { img } from "@/components/12vozes/data";
import { getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import "../vozes.css";

export const generateMetadata = () =>
  pageMeta({
    title: "Candidatura | Chamadas para Mais",
    description: "Envie sua candidatura para Chamadas para Mais, projeto de coautoria do Movimento 12 Vozes, da AEON. A seleção é feita pela nossa equipe.",
    path: "/12vozes/candidatura",
    image: "/og/12vozes.jpg",
  });

export default async function CandidaturaPage() {
  const { whatsapp } = await getSettings();
  return (
    <div className="vz lg:grid lg:grid-cols-12">
      <aside className="relative hidden overflow-hidden bg-[#2a1021] text-[#f8f1e8] lg:sticky lg:top-20 lg:col-span-4 lg:block lg:h-[calc(100svh-5rem)]">
        <Image src={img("microfones-celular")} alt="" fill sizes="(min-width: 1024px) 34vw, 1px" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,12,24,0)_45%,rgba(31,12,24,0.92)_88%)]" />
        <div className="absolute inset-x-10 bottom-10">
          <p className="vz-title text-[2.2rem]">Chamadas para Mais</p>
          <p className="vz-note mt-3 max-w-xs text-[#eadde2]">A participação no programa é paga. O envio da candidatura não garante a seleção.</p>
        </div>
      </aside>
      <div className="px-5 md:px-12 lg:col-span-8">
        <Candidatura whatsapp={whatsapp} />
        <p className="vz-note mx-auto max-w-[40rem] pb-10 text-[#6b584e] lg:hidden">A participação no programa é paga. O envio da candidatura não garante a seleção.</p>
      </div>
    </div>
  );
}
