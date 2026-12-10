import type { Metadata } from "next";
import Image from "next/image";
import { MethodJourney } from "@/components/site/MethodJourney";
import { StationMap } from "@/components/site/StationMap";
import { FinalCta, SectionLabel } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { METHOD } from "@/lib/content";
import { getFronts, getSettings } from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Método AEON",
  description:
    "Discernir, organizar, estruturar, materializar e propagar. O caminho que leva uma mensagem do céu à terra, da inspiração ao legado.",
  alternates: { canonical: "/metodo" },
};

export default async function Metodo() {
  const [s, fronts] = await Promise.all([getSettings(), getFronts()]);
  const frontStatus = Object.fromEntries(fronts.map((f) => [f.key, f.status]));
  return (
    <>
      <section className="sky relative overflow-hidden text-cream">
        <Image src="/images/marca/nuvens.webp" alt="" fill priority sizes="100vw" className="drift object-cover object-top opacity-80" />
        <div className="wrap relative pt-16 pb-20 md:pt-28 md:pb-32">
          <p className="rise eyebrow text-cream/85">Método AEON</p>
          <h1 className="rise rise-delay display h-hero mt-6 max-w-4xl text-cream">
            Antes de dar forma, precisamos <em>compreender.</em>
          </h1>
          <p className="rise rise-delay lead mt-8 max-w-2xl text-cream/90">
            O Método AEON é o caminho que atravessa todas as nossas frentes. Ele começa no céu, onde a mensagem é recebida,
            passa pela profundidade do mar, onde ela é organizada e estruturada, e chega à terra, onde ganha forma e permanece.
          </p>
          <ol className="rise rise-delay mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm tracking-[0.14em] text-cream uppercase">
            {METHOD.map((m) => (
              <li key={m.n}>
                <span className="text-cream/60">{m.n}</span> {m.name}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="paper">
        <div className="wrap py-16 md:py-24">
          <MethodJourney />
        </div>
      </section>

      <section className="bg-sand-light">
        <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
          <div className="reveal lg:col-span-7">
            <SectionLabel>Por que nesta ordem</SectionLabel>
            <h2 className="display h-section mt-8">
              O formato vem <em>depois</em> da mensagem.
            </h2>
          </div>
          <div className="reveal prose-aeon text-lg text-muted lg:col-span-5">
            <p>
              Muita gente começa pelo título, pela capa ou pelo número de páginas. A gente começa pelo que você carrega. Só
              quando a mensagem está clara faz sentido decidir se ela vira livro, curso, conteúdo ou um projeto autoral.
            </p>
            <WhatsAppLink
              number={s.whatsapp}
              message="Olá! Li sobre o Método AEON e quero entender como ele se aplica à minha mensagem."
              origin="metodo_ordem"
              className="btn btn-primary mt-4"
            >
              Quero discernir o que carrego
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <section id="estacao" className="relative scroll-mt-20 overflow-hidden bg-deep text-cream">
        <Image src="/images/marca/ceu-mar.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        <div className="wrap relative py-24 md:py-36">
          <div className="reveal mb-14 max-w-3xl">
            <SectionLabel light>Mapeamento</SectionLabel>
            <h2 className="display h-section mt-8 text-cream">
              Em qual estação está a sua <em>mensagem?</em>
            </h2>
            <p className="lead mt-6 text-cream/80">Escolha a frase que mais se parece com você e veja por onde começar.</p>
          </div>
          <StationMap whatsapp={s.whatsapp} frontStatus={frontStatus} />
        </div>
      </section>

      <FinalCta
        title="O que vem do alto pede forma."
        text="Se você sente que é a hora, a primeira conversa é para escutar o que você carrega."
        cta="Quero dar forma à minha mensagem"
      />
    </>
  );
}
