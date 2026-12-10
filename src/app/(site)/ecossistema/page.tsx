import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta, PageHero } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { getFronts, getSettings } from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Ecossistema AEON",
  description:
    "Método AEON, Editora, Consultoria, Mentorias, Plataforma e Serviços especializados: as frentes que acompanham a sua mensagem da ideia ao legado.",
  alternates: { canonical: "/ecossistema" },
};

export default async function Ecossistema() {
  const [s, fronts] = await Promise.all([getSettings(), getFronts()]);
  return (
    <>
      <PageHero
        label="Ecossistema"
        title={
          <>
            Cada frente serve a mensagem em um <em>momento</em> diferente.
          </>
        }
      >
        <p>
          A AEON não é um serviço isolado. É um conjunto de caminhos que se conectam pelo Método AEON, para que a sua mensagem
          seja acompanhada da primeira ideia até o que ela pode se tornar depois do livro.
        </p>
      </PageHero>

      <section className="paper">
        <div className="wrap py-16 md:py-24">
          <ol className="border-t border-ink/15">
            {fronts.map((f, i) => (
              <li key={f.key} id={f.key} className="reveal grid scroll-mt-24 gap-8 border-b border-ink/15 py-14 md:py-20 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-xs tracking-[0.2em] text-blue">
                    {String(i + 1).padStart(2, "0")} · {f.short}
                  </p>
                  <h2 className="display mt-4 text-[2.2rem] leading-tight md:text-[2.8rem]">{f.name}</h2>
                  <p className="accent mt-3 text-[1.35rem] text-blue">{f.promise}</p>
                  {f.status === "em_breve" && (
                    <p className="eyebrow mt-6 inline-block border border-brown/40 px-3 py-1.5 text-brown">Em desenvolvimento</p>
                  )}
                </div>
                <div className="lg:col-span-6 lg:col-start-7">
                  <p className="text-lg text-muted">{f.text}</p>
                  {f.items && (
                    <div className="mt-8">
                      {f.items.title && <p className="eyebrow text-ink">{f.items.title}</p>}
                      <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                        {f.items.list.map((it) => (
                          <li key={it} className="flex gap-3 text-muted">
                            <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sand" />
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="mt-10">
                    {f.key === "metodo" ? (
                      <Link href="/metodo" className="btn btn-ghost">
                        {f.cta}
                      </Link>
                    ) : (
                      <WhatsAppLink number={s.whatsapp} message={f.whatsapp} origin={`ecossistema_${f.key}`} className="btn btn-ghost">
                        {f.cta}
                      </WhatsAppLink>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinalCta
        title="Não sabe por onde entrar?"
        text="Responda uma pergunta simples e veja o caminho sugerido para o momento da sua mensagem."
        cta="Em qual estação estou?"
        href="/metodo#estacao"
      />
    </>
  );
}
