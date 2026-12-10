import Image from "next/image";
import Link from "next/link";
import { Testimonials } from "@/components/site/Testimonials";
import { BookCard, FaqList, FinalCta, SectionLabel } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { ECOSYSTEM, FAQ, JOURNEY, MOMENTS } from "@/lib/content";
import { getBooks, getCurrentCoauthorship, getSettings, getTestimonials } from "@/lib/data";

export const revalidate = 60;

const PILLARS = ["Propósito", "Estratégia", "Profundidade", "Excelência editorial", "Identidade", "Autoridade", "Legado", "Intencionalidade"];

export default async function Home() {
  const [settings, books, testimonials, coauthorship] = await Promise.all([
    getSettings(),
    getBooks(),
    getTestimonials(),
    getCurrentCoauthorship(),
  ]);
  const featured = (books.some((b) => b.featured) ? books.filter((b) => b.featured) : books).slice(0, 4);
  const heroBook = featured[0];
  const faq = settings.faq.length ? settings.faq : FAQ;

  return (
    <>
      {/* 01 Hero */}
      <section className="paper relative overflow-hidden">
        <div className="wrap grid gap-14 pt-8 pb-20 md:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-28">
          <div className="rise flex flex-col justify-center lg:col-span-7 lg:pr-6">
            <p className="eyebrow">AEON · Ecossistema editorial</p>
            <h1 className="display h-hero mt-7">
              Existem mensagens que nasceram para <em className="text-blue italic">atravessar</em> gerações.
            </h1>
            <p className="lead mt-8 max-w-xl">
              A AEON é um ecossistema editorial que transforma histórias, conhecimentos e mensagens em livros, autoridade e
              legado.
            </p>
            <p className="mt-4 max-w-xl text-muted">
              Da primeira ideia à publicação, desenvolvemos projetos que carregam identidade, profundidade e propósito.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/publique" className="btn btn-primary">
                Quero publicar meu livro
              </Link>
              <Link href="/ecossistema" className="btn btn-ghost">
                Conheça nosso ecossistema
              </Link>
            </div>
          </div>

          <div className="rise rise-delay relative lg:col-span-5">
            <div className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden lg:w-[88%]">
              <Image
                src={settings.hero_image_url || "/images/marca/reader.webp"}
                alt="Mulher segurando um livro aberto"
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 80vw"
                className="object-cover"
              />
            </div>
            {heroBook?.cover_url && (
              <Link
                href={`/livros/${heroBook.slug}`}
                className="absolute bottom-[-6%] left-0 w-[46%] shadow-[0_30px_60px_-25px_rgba(23,60,86,0.55)] lg:left-[-8%] lg:w-[48%]"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={heroBook.cover_url}
                    alt={`Capa do livro ${heroBook.title}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 20vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </Link>
            )}
            <p className="absolute top-4 right-0 hidden origin-top-right translate-x-full -rotate-90 pr-4 text-[0.65rem] tracking-[0.3em] text-muted uppercase md:block">
              O que vem do alto pede forma
            </p>
          </div>
        </div>

        <div className="border-y border-line">
          <ul className="wrap flex gap-x-8 gap-y-2 overflow-x-auto py-5 text-[0.7rem] tracking-[0.22em] whitespace-nowrap text-muted uppercase [scrollbar-width:none] md:flex-wrap md:justify-between">
            {PILLARS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 Manifesto */}
      <section className="bg-cream">
        <div className="wrap grid gap-14 py-24 md:py-36 lg:grid-cols-12">
          <div className="reveal lg:col-span-7">
            <SectionLabel n="01">Manifesto</SectionLabel>
            <h2 className="display h-section mt-8">
              Não publicamos apenas livros. <span className="italic text-blue">Construímos legados.</span>
            </h2>
            <div className="prose-aeon mt-10 grid gap-x-10 gap-y-5 text-muted md:grid-cols-2">
              <p>
                Antes de existir um livro, existe uma mensagem. Antes de existir uma obra, existe uma história, uma experiência, um
                conhecimento ou algo que precisa encontrar expressão.
              </p>
              <p>A AEON nasceu para dar estrutura, identidade e materialidade a essas mensagens.</p>
              <p className="md:col-span-2">
                Não acreditamos em processos editoriais impessoais. Cada obra possui uma essência, e nosso trabalho é desenvolver um
                projeto que seja fiel àquilo que seu autor deseja comunicar.
              </p>
            </div>
          </div>
          <div className="reveal relative min-h-[420px] lg:col-span-5">
            <div className="absolute top-0 right-0 aspect-[3/4] w-[62%] overflow-hidden">
              <Image src="/images/marca/waves.webp" alt="" fill sizes="(min-width:1024px) 25vw, 60vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 aspect-[3/4] w-[52%] overflow-hidden border-8 border-cream">
              <Image src="/images/marca/journal.webp" alt="Livro aberto sobre a mesa" fill sizes="(min-width:1024px) 20vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 03 Ecossistema */}
      <section>
        <div className="wrap py-24 md:py-36">
          <div className="reveal grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel n="02">Nosso ecossistema</SectionLabel>
              <h2 className="display h-section mt-8">Muito além da publicação.</h2>
            </div>
            <p className="lead self-end lg:col-span-6 lg:col-start-7">
              Trabalhamos da concepção da mensagem à sua materialização em livros, produtos, experiências e posicionamento de
              autoridade.
            </p>
          </div>

          <ol className="mt-16 border-t border-ink/15">
            {ECOSYSTEM.map((item, i) => (
              <li key={item.key} className="reveal border-b border-ink/15">
                <Link
                  href={"href" in item ? item.href : `/ecossistema#${item.key}`}
                  className="group grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10"
                >
                  <span className="text-xs tracking-[0.2em] text-blue md:col-span-1">0{i + 1}</span>
                  <h3 className="display text-[1.67rem] leading-tight transition-colors group-hover:text-blue md:col-span-5 md:text-[2.29rem]">
                    {item.name}
                  </h3>
                  <p className="text-muted md:col-span-5">{item.text}</p>
                  <span
                    aria-hidden
                    className="hidden text-right text-ink transition-transform duration-500 group-hover:translate-x-1 md:col-span-1 md:block"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 Para quem */}
      <section className="bg-ink text-cream">
        <div className="wrap grid gap-14 py-24 md:py-36 lg:grid-cols-12">
          <div className="reveal lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <SectionLabel n="03" light>
              Para quem é a AEON
            </SectionLabel>
            <h2 className="display h-section mt-8 text-cream">Talvez o seu livro já exista dentro de você.</h2>
            <p className="mt-8 max-w-md text-cream/75">
              Acompanhamos projetos em diferentes estágios de maturidade: da mensagem que ainda não tem palavras ao original pronto
              para ganhar o mundo.
            </p>
            <Link href="/publique" className="btn btn-light mt-10">
              Vamos conversar sobre o seu projeto
            </Link>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {MOMENTS.map((m) => (
              <li key={m} className="reveal border-b border-cream/15 py-6 first:pt-0 md:py-8">
                <p className="display text-[1.36rem] leading-snug text-cream md:text-[1.76rem]">“{m}”</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 Catálogo */}
      {books.length > 0 && (
        <section className="paper">
          <div className="wrap py-24 md:py-36">
            <div className="reveal flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <SectionLabel n="04">Nosso catálogo</SectionLabel>
                <h2 className="display h-section mt-8">Mensagens que ganharam forma.</h2>
              </div>
              <Link href="/livros" className="link-line self-start text-sm tracking-[0.12em] text-ink uppercase md:self-auto">
                Ver todas as obras
              </Link>
            </div>
            <div className="mt-14 -mr-5 flex snap-x snap-mandatory gap-5 overflow-x-auto pr-5 pb-4 [scrollbar-width:none] md:mr-0 md:grid md:grid-cols-4 md:gap-8 md:overflow-visible md:pr-0">
              {featured.map((book, i) => (
                <div key={book.id} className={`reveal w-[70%] shrink-0 snap-start md:w-auto ${i % 2 === 1 ? "md:mt-16" : ""}`}>
                  <BookCard book={book} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 06 Experiência */}
      <section className="bg-sand-light/60">
        <div className="wrap py-24 md:py-36">
          <div className="reveal max-w-3xl">
            <SectionLabel n="05">A experiência AEON</SectionLabel>
            <h2 className="display h-section mt-8">Da mensagem ao legado.</h2>
          </div>
          <ol className="mt-16 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
            {JOURNEY.map((step, i) => (
              <li key={step.n} className={`reveal border-t border-ink/20 pt-6 pb-12 ${i % 3 === 1 ? "lg:mt-14" : i % 3 === 2 ? "lg:mt-28" : ""}`}>
                <span className="display block text-[3.17rem] leading-none text-blue/70 italic">{step.n}</span>
                <h3 className="display mt-5 text-[1.54rem]">{step.title}</h3>
                <p className="mt-3 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 07 Histórias reais (só aparece com material real publicado) */}
      {testimonials.length > 0 && <Testimonials items={testimonials} n="06" />}

      {/* 08 Fundadora */}
      <section className="paper">
        <div className="wrap grid gap-14 py-24 md:py-36 lg:grid-cols-12 lg:items-center">
          <div className="reveal relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-mist">
              <Image
                src={settings.founder_photo_url || "/images/marca/cartoes.webp"}
                alt={settings.founder_photo_url ? `${settings.founder_name}, fundadora da AEON` : "Cartões de visita da AEON"}
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="reveal lg:col-span-6 lg:col-start-7">
            <SectionLabel n={testimonials.length ? "07" : "06"}>Conheça a fundadora</SectionLabel>
            <h2 className="display h-section mt-8">{settings.founder_name}</h2>
            <p className="eyebrow mt-3 text-muted">Fundadora da AEON</p>
            <div className="prose-aeon mt-8 text-muted">
              {settings.founder_bio ? (
                settings.founder_bio.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)
              ) : (
                <>
                  <p>
                    A AEON nasceu da convicção de que algumas mensagens não podem se perder no tempo. Histórias, conhecimentos e
                    experiências que, quando ganham forma, alcançam pessoas e gerações.
                  </p>
                  <p>
                    À frente da AEON, Larissa Juliana conduz cada projeto com escuta, estratégia e cuidado editorial, para que a
                    obra seja fiel àquilo que a autora carrega e chegue a quem precisa dela.
                  </p>
                </>
              )}
            </div>
            <Link href="/sobre" className="link-line mt-10 inline-block text-sm tracking-[0.12em] text-ink uppercase">
              Sobre a AEON
            </Link>
          </div>
        </div>
      </section>

      {/* 09 Coautoria */}
      {coauthorship && (
        <section className="relative overflow-hidden bg-deep text-cream">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[340px] lg:order-2 lg:min-h-[640px]">
              <Image
                src={coauthorship.cover_url || "/images/marca/ondas-recorte.webp"}
                alt=""
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="reveal flex flex-col justify-center px-5 py-20 md:px-16 lg:py-28 xl:pl-[max(4rem,calc((100vw-1240px)/2))]">
              <SectionLabel light>Coautoria {coauthorship.launch_forecast ? `· ${coauthorship.launch_forecast}` : ""}</SectionLabel>
              <h2 className="display h-section mt-8 text-cream">Uma nova obra. Muitas vozes. Um legado em comum.</h2>
              <p className="mt-8 max-w-lg text-cream/80">{coauthorship.description}</p>
              <Link href="/coautoria" className="btn btn-light mt-10 self-start">
                Conheça o projeto de coautoria
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 10 FAQ */}
      <section>
        <div className="wrap grid gap-12 py-24 md:py-36 lg:grid-cols-12">
          <div className="reveal lg:col-span-4">
            <SectionLabel>Perguntas frequentes</SectionLabel>
            <h2 className="display mt-8 text-[2.11rem] leading-tight md:text-[2.64rem]">Antes de começar.</h2>
            <p className="mt-6 text-muted">Se a sua dúvida não estiver aqui, fale com a nossa equipe.</p>
            <WhatsAppLink
              number={settings.whatsapp}
              message={settings.wa_msg_home}
              origin="home_faq"
              className="link-line mt-6 inline-block text-sm tracking-[0.12em] text-ink uppercase"
            >
              Conversar pelo WhatsApp
            </WhatsAppLink>
          </div>
          <div className="reveal lg:col-span-7 lg:col-start-6">
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      {/* 11 Conversão final */}
      <FinalCta
        secondary={
          <WhatsAppLink number={settings.whatsapp} message={settings.wa_msg_home} origin="home_final" className="btn btn-ghost-light">
            Falar no WhatsApp
          </WhatsAppLink>
        }
      />
    </>
  );
}
