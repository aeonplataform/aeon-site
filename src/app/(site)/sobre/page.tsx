import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinalCta, PageHero, SectionLabel } from "@/components/site/ui";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Sobre a AEON",
  description:
    "Conheça a AEON, ecossistema editorial que une propósito, estratégia e excelência para transformar mensagens em livros, autoridade e legado.",
  alternates: { canonical: "/sobre" },
};

const VALUES = [
  ["Propósito", "Toda obra começa com uma razão para existir. É ela que orienta cada decisão do projeto."],
  ["Estratégia", "Pensamos o livro dentro de um caminho: para quem ele fala, onde ele chega e o que ele abre."],
  ["Profundidade", "Escutamos antes de estruturar. A forma nasce da compreensão da mensagem, e não o contrário."],
  ["Excelência editorial", "Cuidado com o texto, com a revisão, com o projeto gráfico e com cada detalhe que o leitor vai tocar."],
  ["Identidade", "Cada autora tem uma voz. Nosso trabalho é que ela continue reconhecível em cada página."],
  ["Legado", "Construímos obras para durar e para alcançar pessoas que a autora talvez nunca conheça."],
];

export default async function Sobre() {
  const s = await getSettings();
  return (
    <>
      <PageHero label="Sobre a AEON" title={<>Mais do que uma editora. Um ecossistema para mensagens que precisam <em className="italic text-blue">permanecer</em>.</>}>
        <p>
          Acreditamos que existem mensagens que precisam ultrapassar o tempo, histórias que precisam ser registradas e conhecimentos
          que precisam alcançar outras gerações.
        </p>
      </PageHero>

      <section>
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12">
          <div className="reveal relative aspect-[4/5] overflow-hidden lg:col-span-5">
            <Image src="/images/marca/caixa.webp" alt="Embalagem com o logotipo da AEON" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="reveal prose-aeon text-lg text-muted lg:col-span-6 lg:col-start-7 lg:self-center">
            <SectionLabel>Quem somos</SectionLabel>
            <h2 className="display h-section mt-8 mb-10">Da concepção da mensagem à sua materialização.</h2>
            <p>
              A AEON é um ecossistema de desenvolvimento editorial, posicionamento, arquitetura de mensagens e construção de legado.
              Trabalhamos desde a concepção de uma mensagem até a sua materialização em livros, produtos, experiências e
              posicionamento de autoridade.
            </p>
            <p>
              Nosso diferencial é que não trabalhamos apenas com livros prontos. Ajudamos pessoas a identificar, organizar,
              desenvolver e materializar aquilo que carregam, mesmo quando ainda não começaram a escrever.
            </p>
            <p>
              Caminhamos ao lado de autoras, escritoras, comunicadoras, líderes cristãs, mentoras, especialistas e mulheres que
              desejam transformar suas histórias, conhecimentos e mensagens em obras relevantes.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="wrap py-24 md:py-32">
          <div className="reveal max-w-3xl">
            <SectionLabel>O que nos orienta</SectionLabel>
            <h2 className="display h-section mt-8">Princípios que atravessam cada obra.</h2>
            <p className="lead mt-6">
              Somos uma casa editorial com princípios cristãos. Eles aparecem menos em palavras e mais na forma como cuidamos das
              pessoas e das mensagens que nos confiam.
            </p>
          </div>
          <dl className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {VALUES.map(([t, d], i) => (
              <div key={t} className="reveal border-t border-ink/15 pt-6">
                <dt className="flex items-baseline gap-4">
                  <span className="text-xs tracking-[0.2em] text-blue">0{i + 1}</span>
                  <span className="display text-[1.58rem]">{t}</span>
                </dt>
                <dd className="mt-3 text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="paper">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:items-center">
          <div className="reveal lg:col-span-6">
            <SectionLabel>Fundadora</SectionLabel>
            <h2 className="display h-section mt-8">{s.founder_name}</h2>
            <div className="prose-aeon mt-8 text-muted">
              {s.founder_bio ? (
                s.founder_bio.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)
              ) : (
                <p>
                  Larissa Juliana é a fundadora da AEON. Sua visão é que cada mensagem encontre a forma que lhe é própria, com
                  estratégia, identidade e cuidado editorial, para que a obra alcance quem precisa dela.
                </p>
              )}
            </div>
            <Link href="/publique" className="btn btn-primary mt-10">
              Quero publicar meu livro
            </Link>
          </div>
          <div className="reveal relative aspect-[4/5] overflow-hidden lg:col-span-5 lg:col-start-8">
            <Image
              src={s.founder_photo_url || "/images/marca/cartoes.webp"}
              alt={s.founder_photo_url ? `${s.founder_name}, fundadora da AEON` : "Cartões de visita da AEON"}
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
