import Image from "next/image";
import Link from "next/link";
import { EcosystemOrbit } from "@/components/site/EcosystemOrbit";
import { FoundersLetter } from "@/components/site/FoundersLetter";
import { MessageMap } from "@/components/site/MessageMap";
import { Testimonials } from "@/components/site/Testimonials";
import { Transformation } from "@/components/site/Transformation";
import { ClosingPaths, FaqList, authorsOf } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { FAQ, FRAGMENTS, METHOD, TAGLINE } from "@/lib/content";
import { getBooks, getFronts, getSettings, getTestimonials } from "@/lib/data";

export const revalidate = 60;

const QUESTIONS = [
  "Você sente que carrega uma mensagem, mas ainda não sabe como organizá-la?",
  "Tem ministrações, esboços e anotações guardados há anos esperando o momento certo?",
  "Já começou a escrever, parou no meio e não sabe qual é o próximo passo?",
  "Sente que Deus confiou algo a você que precisa alcançar outras pessoas?",
];

const HERO_LAYOUT = [
  { cls: "left-[2%] top-[14%] w-[46%]", r: "-5deg", d: "0s" },
  { cls: "right-[0%] top-[0%] w-[44%]", r: "4deg", d: "1.2s" },
  { cls: "left-[30%] bottom-[0%] w-[42%]", r: "-1deg", d: "2.1s" },
];

/** Céu, mar profundo e terra: cores da paleta com contraste suficiente para o texto. */
const TILES: [string, boolean][] = [
  ["#8eaac4", true],
  ["#3f6f91", false],
  ["#254b64", false],
  ["#e1ccb3", true],
  ["#734221", false],
];

export default async function Home() {
  const [settings, books, testimonials, fronts] = await Promise.all([
    getSettings(),
    getBooks(),
    getTestimonials(),
    getFronts(),
  ]);
  const ordered = [...books].sort((a, b) => Number(b.featured) - Number(a.featured));
  const heroBooks = ordered.filter((b) => b.cover_url).slice(0, 3);
  const faq = settings.faq.length ? settings.faq : FAQ;
  const frontStatus = Object.fromEntries(fronts.map((f) => [f.key, f.status]));

  return (
    <>
      {/* 1. Primeira dobra */}
      <section className="sky relative overflow-hidden text-cream">
        <Image src="/images/marca/nuvens.webp" alt="" fill priority sizes="100vw" className="drift object-cover object-top opacity-80" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#254b64]/80 to-transparent" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#254b64]/55 via-[#254b64]/25 to-transparent lg:from-[#254b64]/35 lg:via-transparent" />
        <div className="wrap relative grid min-h-[100svh] items-center gap-12 pt-28 pb-24 lg:grid-cols-12 lg:gap-6 lg:pt-32">
          <div className="lg:col-span-7">
            <p className="rise eyebrow text-cream/85">{TAGLINE}</p>
            <h1 className="rise rise-delay display mt-6 text-[clamp(2.3rem,5.4vw,4.6rem)] leading-[1] text-cream">
              Existem mensagens que Deus confiou a você e que ainda precisam <em>ganhar forma.</em>
            </h1>
            <p className="rise rise-delay lead mt-8 max-w-xl text-cream/90">
              Transformamos suas ministrações, conhecimentos, histórias e experiências em livros, projetos autorais e obras que
              atravessam gerações.
            </p>
            <div className="rise rise-delay mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppLink number={settings.whatsapp} message={settings.wa_msg_home} origin="home_hero" className="btn btn-light">
                Quero desenvolver minha mensagem
              </WhatsAppLink>
              <a href="#mapa" className="btn btn-ghost-light">
                Fazer o Mapa da Sua Mensagem
              </a>
            </div>
            <p className="rise rise-delay mt-5 text-sm text-cream/80">Não precisa ter um manuscrito pronto.</p>
          </div>

          {heroBooks.length > 0 && (
            <div className="rise rise-delay relative mx-auto aspect-[5/6] w-full max-w-[520px] lg:col-span-5">
              {heroBooks.map((b, i) => (
                <Link
                  key={b.id}
                  href={`/livros/${b.slug}`}
                  className={`float-soft absolute block overflow-hidden shadow-[0_40px_80px_-30px_rgba(10,30,45,0.7)] ${HERO_LAYOUT[i].cls}`}
                  style={{ "--r": HERO_LAYOUT[i].r, "--d": HERO_LAYOUT[i].d } as React.CSSProperties}
                >
                  <span className="relative block aspect-[4/5]">
                    <Image
                      src={b.cover_url!}
                      alt={`${b.title}${b.authors.length ? `, de ${authorsOf(b)}` : ""}`}
                      fill
                      priority={i === 0}
                      sizes="(min-width:1024px) 20vw, 45vw"
                      className="object-cover"
                    />
                  </span>
                </Link>
              ))}
              <p className="absolute -bottom-8 left-0 text-xs tracking-[0.16em] text-cream/80 uppercase">Obras desenvolvidas com a AEON</p>
            </div>
          )}
        </div>
      </section>

      {/* 2. Obras em destaque */}
      {ordered.length > 0 && (
        <section className="paper overflow-hidden">
          <div className="wrap pt-24 md:pt-32">
            <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow">Obras</p>
                <h2 className="display h-section mt-6">
                  Mensagens que já ganharam <em>forma.</em>
                </h2>
              </div>
              <Link href="/livros" className="link-line shrink-0 text-sm tracking-[0.12em] text-ink uppercase">
                Ver o portfólio completo
              </Link>
            </div>
          </div>
          <ul className="reveal mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-24 [scrollbar-width:thin] md:gap-10 md:px-[max(1.25rem,calc((100vw_-_1240px)/2))] md:scroll-px-[max(1.25rem,calc((100vw_-_1240px)/2))] scroll-px-5 md:pb-32">
            {ordered.map((b, i) => (
              <li key={b.id} className={`w-[72vw] max-w-[360px] shrink-0 snap-start ${i % 2 ? "md:mt-16" : ""}`}>
                <Link href={`/livros/${b.slug}`} className="group block">
                  <span className="relative block aspect-[4/5] overflow-hidden bg-mist">
                    {b.cover_url && (
                      <Image
                        src={b.cover_url}
                        alt={`${b.title}${b.authors.length ? `, de ${authorsOf(b)}` : ""}`}
                        fill
                        sizes="360px"
                        className="object-cover transition-transform duration-[1.4s] group-hover:scale-[1.04]"
                      />
                    )}
                  </span>
                  <span className="mt-5 block">
                    <span className="display block text-[1.45rem] leading-tight">{b.title}</span>
                    {b.authors.length > 0 && <span className="mt-1 block text-sm text-muted">{authorsOf(b)}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 3. Identificação */}
      <section className="bg-cream">
        <div className="wrap grid gap-14 py-24 md:py-36 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <p className="eyebrow">Talvez seja você</p>
            <h2 className="display h-section mt-6">
              Algumas mensagens <em>insistem</em> em não ficar guardadas.
            </h2>
          </div>
          <ul className="reveal space-y-8 lg:col-span-6 lg:col-start-7">
            {QUESTIONS.map((q) => (
              <li key={q} className="serif border-b border-ink/15 pb-8 text-[1.45rem] leading-snug text-ink md:text-[1.75rem]">
                {q}
              </li>
            ))}
            <li className="pt-2 text-muted">
              Se alguma dessas perguntas tocou você, não é por acaso. Toda obra começa com alguém que decidiu levar a sério aquilo
              que recebeu.
            </li>
          </ul>
        </div>
      </section>

      {/* 4. Não somos uma editora tradicional */}
      <section className="bg-sand-light">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:items-center">
          <div className="reveal lg:col-span-6">
            <p className="eyebrow">Não somos uma editora tradicional</p>
            <h2 className="display h-section mt-6">
              Você não precisa chegar com um <em>livro pronto.</em>
            </h2>
            <p className="lead mt-8 text-muted">
              Uma editora tradicional espera o texto pronto. A AEON começa antes: escuta, encontra o fio que liga tudo e
              desenha a obra com você. Pode chegar com o que tem.
            </p>
          </div>
          <ul className="reveal flex flex-wrap content-start gap-2.5 lg:col-span-5 lg:col-start-8">
            {FRAGMENTS.map((f) => (
              <li key={f} className="serif rounded-full border border-ink/20 bg-paper px-4 py-2 text-[1.05rem] text-ink">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Transformação */}
      <Transformation books={ordered} />

      {/* 6. Método AEON (resumo) */}
      <section className="bg-cream">
        <div className="wrap py-24 md:py-32">
          <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="eyebrow">Método AEON</p>
              <h2 className="display h-section mt-6">
                Do céu à terra, em cinco <em>movimentos.</em>
              </h2>
            </div>
            <p className="text-muted lg:col-span-5 lg:col-start-8">
              Inspiração que vem do alto, profundidade que se encontra no mar, permanência que só a terra dá. Sempre nesta ordem,
              porque a forma nasce da mensagem.
            </p>
          </div>
          <ol className="reveal mt-14 grid overflow-hidden sm:grid-cols-2 lg:grid-cols-5">
            {METHOD.map((m, i) => {
              const [bg, dark] = TILES[i];
              return (
                <li key={m.n} className={`relative min-h-[15rem] p-7 ${dark ? "text-ink" : "text-cream"}`} style={{ background: bg }}>
                  <p className="text-xs tracking-[0.2em] uppercase opacity-80">
                    {m.n} · {m.element}
                  </p>
                  <p className="display mt-6 text-[1.9rem] leading-none text-current">{m.name}</p>
                  <p className="mt-4 text-[0.95rem]">{m.lead}</p>
                </li>
              );
            })}
          </ol>
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            <Link href="/metodo" className="link-line text-sm tracking-[0.12em] text-ink uppercase">
              Ver o método na prática
            </Link>
            <Link href="/metodo#arquitetura" className="link-line text-sm tracking-[0.12em] text-ink uppercase">
              O que é arquitetura editorial
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Mapa da Sua Mensagem */}
      <section id="mapa" className="relative scroll-mt-16 overflow-hidden bg-deep text-cream">
        <Image src="/images/marca/ceu-mar.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        <div className="wrap relative py-24 md:py-32">
          <div className="reveal mx-auto mb-14 max-w-3xl text-center">
            <p className="eyebrow text-sand">Mapa da Sua Mensagem · AEON</p>
            <h2 className="display h-section mt-6 text-cream">
              Três perguntas para enxergar o seu próximo <em>passo.</em>
            </h2>
            <p className="mt-6 text-cream/75">Leva menos de um minuto. No final, você recebe uma recomendação inicial de caminho.</p>
          </div>
          <MessageMap whatsapp={settings.whatsapp} frontStatus={frontStatus} />
        </div>
      </section>

      {/* 8. Experiências e depoimentos (só com material real) */}
      <Testimonials items={testimonials} />

      {/* 9. Ecossistema */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <div className="wrap py-24 md:py-36">
          <div className="reveal mb-14 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="eyebrow text-sand">Ecossistema</p>
              <h2 className="display h-section mt-6 text-cream">
                Uma mensagem no centro. Muitas formas de <em>alcançar.</em>
              </h2>
            </div>
            <p className="lead text-cream/80 lg:col-span-5 lg:col-start-8 lg:self-end">
              Uma mesma mensagem pode virar livro, conteúdo, curso ou projeto autoral. A AEON acompanha cada desdobramento com a
              frente certa para o momento.
            </p>
          </div>
          <EcosystemOrbit fronts={fronts} whatsapp={settings.whatsapp} />
          <Link href="/ecossistema" className="link-line mt-14 inline-block text-sm tracking-[0.12em] text-cream uppercase">
            Conhecer o ecossistema
          </Link>
        </div>
      </section>

      {/* 10. Fundadores */}
      <FoundersLetter settings={settings} />

      {/* 11. Perguntas frequentes */}
      <section className="bg-cream">
        <div className="wrap grid gap-12 py-24 md:py-36 lg:grid-cols-12">
          <div className="reveal lg:col-span-4">
            <p className="eyebrow">Perguntas frequentes</p>
            <h2 className="display mt-6 text-[2.11rem] leading-tight md:text-[2.64rem]">Antes da primeira conversa.</h2>
            <p className="mt-6 text-muted">Se a sua dúvida não estiver aqui, pergunte direto para a nossa equipe.</p>
          </div>
          <div className="reveal lg:col-span-7 lg:col-start-6">
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      {/* 12. Conversão final */}
      <ClosingPaths whatsapp={settings.whatsapp} message={settings.wa_msg_home} origin="home_final" />
    </>
  );
}
