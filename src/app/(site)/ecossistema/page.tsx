import type { Metadata } from "next";
import Link from "next/link";
import { EcosystemOrbit } from "@/components/site/EcosystemOrbit";
import { ClosingPaths } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { getFronts, getSettings } from "@/lib/data";
import { PRODUCTS } from "@/lib/products";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Ecossistema AEON",
  description:
    "Uma mensagem no centro e tudo o que ela pode se tornar: livros, conteúdos, projetos autorais, metodologias e cursos. Conheça as frentes da AEON.",
  alternates: { canonical: "/ecossistema" },
};

const UNFOLD = [
  { from: "Uma ministração", to: ["um livro", "uma série de conteúdos", "um encontro"] },
  { from: "Um estudo bíblico", to: ["um devocional", "um estudo em grupo", "um curso"] },
  { from: "Uma experiência de vida", to: ["um testemunho publicado", "uma palestra", "um projeto autoral"] },
  { from: "Um conhecimento", to: ["uma metodologia", "uma consultoria", "um treinamento"] },
];

export default async function Ecossistema() {
  const [s, all] = await Promise.all([getSettings(), getFronts()]);
  const fronts = all.filter((f) => f.status === "disponivel");
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-cream">
        <div className="wrap pt-12 pb-24 md:pt-24 md:pb-32">
          <p className="rise eyebrow text-sand">Ecossistema</p>
          <h1 className="rise rise-delay display h-hero mt-7 max-w-5xl text-cream">
            Tudo começa com uma <em>mensagem.</em>
          </h1>
          <p className="rise rise-delay lead mt-8 max-w-2xl text-cream/80">
            O ecossistema AEON é uma estrutura de possibilidades. No centro está o que você carrega. Ao redor, os caminhos para
            que isso se desdobre em livros, conteúdos, projetos autorais, metodologias e cursos.
          </p>
          <div className="mt-16">
            <EcosystemOrbit fronts={all} whatsapp={s.whatsapp} />
          </div>
        </div>
      </section>

      <section className="paper">
        <div className="wrap py-24 md:py-32">
          <div className="reveal max-w-3xl">
            <p className="eyebrow">Desdobramentos</p>
            <h2 className="display h-section mt-6">
              Uma mesma mensagem pode alcançar de muitas <em>formas.</em>
            </h2>
          </div>
          <ul className="mt-16 border-t border-ink/15">
            {UNFOLD.map((u) => (
              <li key={u.from} className="reveal grid gap-4 border-b border-ink/15 py-8 md:grid-cols-12 md:items-center">
                <p className="display text-[1.6rem] md:col-span-4 md:text-[2rem]">{u.from}</p>
                <svg aria-hidden viewBox="0 0 120 20" className="hidden h-5 w-full text-pale md:col-span-2 md:block">
                  <path d="M0 10 C 20 0, 40 20, 60 10 S 100 0, 120 10" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                <p className="serif text-[1.3rem] text-blue italic md:col-span-6">{u.to.join(" · ")}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">Exemplos de caminhos possíveis. O formato de cada projeto é definido a partir da mensagem.</p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="wrap py-24 md:py-32">
          <div className="reveal max-w-3xl">
            <p className="eyebrow">Como a AEON acompanha</p>
            <h2 className="display h-section mt-6">As frentes do ecossistema.</h2>
          </div>
          <ol className="mt-14 border-t border-ink/15">
            {fronts.map((f, i) => (
              <li key={f.key} id={f.key} className="reveal grid scroll-mt-24 gap-8 border-b border-ink/15 py-14 md:py-16 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-xs tracking-[0.2em] text-blue uppercase">
                    {String(i + 1).padStart(2, "0")} · {f.short}
                  </p>
                  <h3 className="display mt-4 text-[2.2rem] leading-tight md:text-[2.8rem]">{f.name}</h3>
                  <p className="accent mt-3 text-[1.35rem] text-blue">{f.promise}</p>
                </div>
                <div className="lg:col-span-6 lg:col-start-7">
                  <p className="text-lg text-muted">{f.text}</p>
                  {f.items && (
                    <div className="mt-8">
                      {f.items.title && <p className="eyebrow text-ink">{f.items.title}</p>}
                      <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                        {f.items.list.map((it) => (
                          <li key={it} className="flex gap-3 text-muted">
                            <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brown/60" />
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

      <section aria-labelledby="novas-frentes" className="paper">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="reveal lg:col-span-4">
            <p className="eyebrow">Além do livro</p>
            <h2 id="novas-frentes" className="display mt-6 text-[2.2rem] leading-tight md:text-[2.8rem]">
              Outros caminhos para o que você <em>carrega.</em>
            </h2>
          </div>
          <ul className="border-t border-ink/15 lg:col-span-7 lg:col-start-6">
            {Object.values(PRODUCTS).map((p) => (
              <li key={p.key} className="reveal border-b border-ink/15">
                <Link href={p.path} className="group link-arrow grid gap-2 py-7 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline sm:gap-8">
                  <span className="display text-[1.45rem] leading-tight">{p.name}</span>
                  <span className="text-muted">{p.summary}</span>
                  <span aria-hidden className="hidden text-ink sm:block">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingPaths
        whatsapp={s.whatsapp}
        message={s.wa_msg_home}
        origin="ecossistema_final"
        title="Não sabe por onde entrar?"
        text="Conte o que você carrega. A gente mostra qual frente faz sentido para o seu momento."
      />
    </>
  );
}
