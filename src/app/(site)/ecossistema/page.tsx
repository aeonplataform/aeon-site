import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinalCta, PageHero, SectionLabel } from "@/components/site/ui";
import { ECOSYSTEM, JOURNEY } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ecossistema editorial",
  description:
    "Desenvolvimento editorial, arquitetura de mensagens, consultoria para autoras, posicionamento, produtos e coautoria. Conheça as frentes da AEON.",
  alternates: { canonical: "/ecossistema" },
};

const IMAGES = ["/images/marca/pages.webp", "/images/marca/journal.webp", "/images/marca/writer.webp", "/images/marca/bookblue.webp", "/images/marca/bookhands.webp", "/images/marca/waves.webp"];

export default function Ecossistema() {
  return (
    <>
      <PageHero label="Ecossistema" title="Muito além da publicação.">
        <p>
          Seis frentes que se conectam para acompanhar a mensagem em toda a sua extensão: da primeira ideia ao livro, e do livro ao
          que ele pode se tornar.
        </p>
      </PageHero>

      <div>
        {ECOSYSTEM.map((item, i) => (
          <section key={item.key} id={item.key} className={`scroll-mt-24 ${i % 2 ? "bg-cream" : ""}`}>
            <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
              <div className={`reveal relative aspect-[4/5] w-2/3 overflow-hidden md:w-1/2 lg:col-span-4 lg:w-full ${i % 2 ? "lg:order-2 lg:col-start-9" : ""}`}>
                <Image src={IMAGES[i]} alt="" fill sizes="(min-width:1024px) 30vw, 60vw" className="object-cover" />
              </div>
              <div className={`reveal lg:col-span-7 ${i % 2 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-6"}`}>
                <SectionLabel n={`0${i + 1}`}>Frente</SectionLabel>
                <h2 className="display h-section mt-7">{item.name}</h2>
                <p className="lead mt-6">{item.text}</p>
                <p className="mt-5 max-w-xl text-muted">{item.detail}</p>
                <Link
                  href={"href" in item ? item.href : "/publique"}
                  className="link-line mt-8 inline-block text-sm tracking-[0.12em] text-ink uppercase"
                >
                  {"href" in item ? "Conheça a coautoria" : "Conversar sobre o meu projeto"}
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-ink text-cream">
        <div className="wrap py-24 md:py-32">
          <SectionLabel light>Como trabalhamos</SectionLabel>
          <h2 className="display h-section mt-8 text-cream">Da mensagem ao legado.</h2>
          <ol className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {JOURNEY.map((s) => (
              <li key={s.n} className="reveal border-t border-cream/20 pt-6">
                <span className="display text-[2.6rem] text-pale italic">{s.n}</span>
                <h3 className="display mt-4 text-[1.5rem] text-cream">{s.title}</h3>
                <p className="mt-3 text-cream/70">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 max-w-2xl text-sm text-cream/60">
            As etapas incluídas em cada projeto, os entregáveis e os prazos são definidos na proposta de trabalho.
          </p>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
