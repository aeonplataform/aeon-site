import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta, PageHero, SectionLabel } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { SIGNATURE } from "@/lib/content";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Sobre a AEON",
  description:
    "AEON vem do grego Aión: eras, gerações, aquilo que atravessa o tempo. Conheça a história, o propósito e a fundadora do ecossistema.",
  alternates: { canonical: "/sobre" },
};

const PALETTE = [
  { name: "Céu", meaning: "Inspiração", text: "O que vem do alto e é recebido antes de ser compreendido.", color: "#5989aa" },
  { name: "Mar", meaning: "Profundidade", text: "O mergulho que organiza e dá sentido ao que foi recebido.", color: "#8eaac4" },
  { name: "Areia", meaning: "O que permanece", text: "Aquilo que fica depois que a onda passa.", color: "#e1ccb3" },
  { name: "Terra", meaning: "Materialização", text: "A mensagem que ganha corpo, peso e lugar no mundo.", color: "#734221" },
];

export default async function Sobre() {
  const s = await getSettings();
  return (
    <>
      <PageHero
        label="Sobre a AEON"
        title={
          <>
            Uma mensagem verdadeira não termina no momento em que <em>nasce.</em>
          </>
        }
      >
        <p>
          Ela continua gerando fruto ao longo do tempo. A AEON existe para ajudar pessoas a materializar mensagens profundas que
          não nasceram para ficar guardadas, mas para servir, ensinar e alcançar gerações.
        </p>
      </PageHero>

      {/* O nome */}
      <section className="bg-deep text-cream">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:items-center">
          <div className="reveal lg:col-span-6">
            <SectionLabel light>O nome</SectionLabel>
            <h2 className="display h-section mt-8 text-cream">
              Aión: eras, gerações, aquilo que <em>atravessa o tempo.</em>
            </h2>
            <div className="prose-aeon mt-8 text-lg text-cream/80">
              <p>
                Aión é a palavra grega usada nas Escrituras para falar de eras e de gerações.{" "}
                {s.cofounder_name
                  ? `Quando ${s.founder_name.split(" ")[0]} e ${s.cofounder_name} encontraram essa palavra, ela traduziu algo que já morava no coração dos dois:`
                  : "Quando a encontramos, ela traduziu algo que já morava no nosso coração:"}{" "}
                a certeza de que algumas mensagens foram feitas para durar.
              </p>
              <p>
                O círculo do nosso símbolo é uma das formas mais antigas para falar de eternidade, de ciclos, de algo que não
                tem começo nem fim visível.
              </p>
            </div>
          </div>
          <div className="reveal grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:col-start-8">
            <div className="border-t border-cream/25 pt-6">
              <p className="text-5xl font-bold tracking-tight lowercase">ae</p>
              <p className="eyebrow mt-4 text-sand">A origem da ideia</p>
              <p className="mt-3 text-cream/75">
                Letras minúsculas e sem serifa. O começo do pensamento, o discernimento. A ideia não nasce do ego, mas de algo
                que é recebido, discernido e cuidado.
              </p>
            </div>
            <div className="border-t border-cream/25 pt-6">
              <p className="accent text-5xl">ON</p>
              <p className="eyebrow mt-4 text-sand">A materialização</p>
              <p className="mt-3 text-cream/75">
                Aqui a ideia já não é só pensamento. O N tem a curva de uma onda: movimento, propagação, uma mensagem que se
                transmite.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Céu, mar e terra */}
      <section className="paper">
        <div className="wrap py-24 md:py-32">
          <div className="reveal max-w-3xl">
            <SectionLabel>Do invisível ao concreto</SectionLabel>
            <h2 className="display h-section mt-8">
              Céu, mar e <em>terra.</em>
            </h2>
            <p className="lead mt-6 text-muted">
              As cores da AEON contam uma travessia: do espiritual ao concreto, da ideia ao legado. É o mesmo caminho que
              percorremos com cada mensagem.
            </p>
          </div>
          <ul className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PALETTE.map((p) => (
              <li key={p.name} className="reveal">
                <div className="aspect-[4/3] w-full" style={{ backgroundColor: p.color }} />
                <p className="display mt-6 text-[1.6rem]">{p.name}</p>
                <p className="eyebrow mt-1 text-blue">{p.meaning}</p>
                <p className="mt-3 text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Essência */}
      <section className="bg-sand-light">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:items-center">
          <div className="reveal relative aspect-[4/5] overflow-hidden lg:col-span-5">
            <Image src="/images/marca/areia-livro.webp" alt="Livro aberto sobre a areia" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="reveal prose-aeon text-lg text-muted lg:col-span-6 lg:col-start-7">
            <SectionLabel>O que nos move</SectionLabel>
            <h2 className="display h-section mt-8 mb-10">
              Não encaixamos mensagens em <em>formatos.</em>
            </h2>
            <p>
              Somos um ecossistema cristão de discernimento, estruturação e materialização de mensagens. Isso quer dizer que o
              nosso trabalho começa antes do livro: na escuta, no cuidado com o que Deus colocou em você, na paciência de
              encontrar o fio que liga tudo.
            </p>
            <p>
              Depois vem a forma. Pode ser um livro, um curso, um conteúdo, um projeto autoral. A gente procura o formato que
              melhor serve à mensagem, e não o contrário.
            </p>
            <p className="serif text-[1.35rem] text-ink">{SIGNATURE}</p>
          </div>
        </div>
      </section>

      {/* Fundadora */}
      <section className="paper">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:items-center">
          <div className="reveal lg:col-span-6">
            <SectionLabel>{s.cofounder_name ? "Quem fundou a AEON" : "Fundadora"}</SectionLabel>
            <h2 className="display h-section mt-8">{s.founder_name}</h2>
            <p className="eyebrow mt-3 text-muted">
              {s.cofounder_name ? `Cofundadora da AEON, ao lado de ${s.cofounder_name}` : "Fundadora da AEON"}
            </p>
            <div className="prose-aeon mt-8 text-muted">
              {s.founder_bio.split(/\n{2,}/).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <WhatsAppLink number={s.whatsapp} message={s.wa_msg_home} origin="sobre_fundadora" className="btn btn-primary mt-10">
              Vamos conversar sobre meu projeto
            </WhatsAppLink>
          </div>
          <div className="reveal relative aspect-[4/5] overflow-hidden bg-mist lg:col-span-5 lg:col-start-8">
            <Image
              src={s.founder_photo_url || "/images/larissa-juliana.webp"}
              alt={`${s.founder_name}, fundadora da AEON`}
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <FinalCta
        title="O que você carrega pode atravessar o tempo."
        text="Conte para a gente em que momento a sua mensagem está. A primeira conversa é para escutar."
        cta="Quero dar forma à minha mensagem"
      />
    </>
  );
}
