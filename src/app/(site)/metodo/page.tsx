import Image from "next/image";
import { EditorialArchitecture } from "@/components/site/EditorialArchitecture";
import { MessageMap } from "@/components/site/MessageMap";
import { MethodPractice } from "@/components/site/MethodPractice";
import { ClosingPaths } from "@/components/site/ui";
import { METHOD } from "@/lib/content";
import { getFronts, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;

export const generateMetadata = () =>
  pageMeta({
    title: "Método AEON: do discernimento à obra",
    absolute: true,
    description: "Discernir, organizar, estruturar, materializar e propagar. Veja o que acontece na prática em cada etapa do Método AEON e o que é arquitetura editorial.",
    path: "/metodo",
  });

export default async function Metodo() {
  const [s, fronts] = await Promise.all([getSettings(), getFronts()]);
  const frontStatus = Object.fromEntries(fronts.map((f) => [f.key, f.status]));
  return (
    <>
      <section className="sky relative overflow-hidden text-cream">
        <Image src="/images/marca/nuvens.webp" alt="" fill priority sizes="100vw" className="drift object-cover object-top opacity-80" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#254b64]/70 to-transparent" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#254b64]/55 via-[#254b64]/30 to-transparent lg:from-[#254b64]/40 lg:via-transparent" />
        <div className="wrap relative pt-16 pb-20 md:pt-28 md:pb-32">
          <p className="rise eyebrow text-cream/85">Método AEON</p>
          <h1 className="rise rise-delay display h-hero mt-6 max-w-4xl text-cream">
            Do céu à terra. Da inspiração ao <em>legado.</em>
          </h1>
          <p className="rise rise-delay lead mt-8 max-w-2xl text-cream/90">
            O caminho que atravessa todas as frentes da AEON. Começa no céu, onde a mensagem é recebida, passa pela
            profundidade do mar, onde ela é organizada e estruturada, chega à terra, onde ganha forma, e volta ao mundo como
            onda.
          </p>
          <ol className="rise rise-delay mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm tracking-[0.14em] text-cream uppercase">
            {METHOD.map((m) => (
              <li key={m.n}>
                <a href={`#${m.name.toLowerCase()}`} className="hover:underline">
                  <span className="text-cream/70">{m.n}</span> {m.name}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream">
        <div className="wrap py-24 md:py-36">
          <div className="reveal mb-20 max-w-3xl">
            <p className="eyebrow">Na prática</p>
            <h2 className="display h-section mt-6">
              O que acontece em cada etapa, e o que ela busca <em>produzir.</em>
            </h2>
            <p className="lead mt-6 text-muted">
              Os materiais abaixo são exemplos ilustrativos, criados para mostrar o tipo de trabalho realizado. Não representam
              projetos de clientes.
            </p>
          </div>
          <MethodPractice />
          <div className="reveal mt-28 border-t border-ink/15 pt-10 md:grid md:grid-cols-12 md:gap-8">
            <p className="eyebrow md:col-span-3">Sobre as entregas</p>
            <p className="mt-4 text-muted md:col-span-8 md:col-start-5 md:mt-0">
              As etapas do método orientam todos os projetos, mas as entregas variam conforme a modalidade contratada. Uma
              consultoria, um desenvolvimento editorial completo e um serviço específico incluem coisas diferentes. Na conversa
              inicial apresentamos, por escrito, o que está incluído no seu projeto.
            </p>
          </div>
        </div>
      </section>

      <EditorialArchitecture />

      <section id="mapa" data-wa-zone className="relative scroll-mt-16 overflow-hidden bg-deep text-cream">
        <Image src="/images/marca/ceu-mar.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        <div className="wrap relative py-24 md:py-32">
          <div className="reveal mx-auto mb-14 max-w-3xl text-center">
            <p className="eyebrow text-sand">Mapa da Sua Mensagem · AEON</p>
            <h2 className="display h-section mt-6 text-cream">
              Por onde começa o <em>seu</em> caminho?
            </h2>
          </div>
          <MessageMap whatsapp={s.whatsapp} frontStatus={frontStatus} />
        </div>
      </section>

      <ClosingPaths
        whatsapp={s.whatsapp}
        message="Olá! Li sobre o Método AEON e quero entender como ele se aplica à minha mensagem."
        origin="metodo_final"
        title="O que vem do alto pede forma."
        text="Se você sente que é a hora, a primeira conversa é para escutar o que você carrega."
      />
    </>
  );
}
