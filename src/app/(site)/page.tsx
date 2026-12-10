import Image from "next/image";
import Link from "next/link";
import { EcosystemOrbit } from "@/components/site/EcosystemOrbit";
import { MethodJourney } from "@/components/site/MethodJourney";
import { StationMap } from "@/components/site/StationMap";
import { Testimonials } from "@/components/site/Testimonials";
import { BookCard, FaqList, FinalCta, SectionLabel } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { FAQ, FRAGMENTS, SIGNATURE, TAGLINE } from "@/lib/content";
import { getBooks, getFronts, getSettings, getTestimonials } from "@/lib/data";

export const revalidate = 60;

const QUESTIONS = [
  "Você sente que carrega uma mensagem, mas ainda não sabe como organizá-la?",
  "Tem ministrações, esboços e anotações guardados há anos esperando o momento certo?",
  "Já começou a escrever, parou no meio e não sabe qual é o próximo passo?",
  "Sente que Deus confiou algo a você que precisa alcançar outras pessoas?",
];

/** Posição inicial de cada fragmento antes de se organizar. */
const SCATTER = [
  { x: "-18px", y: "26px", r: "-6deg" },
  { x: "34px", y: "-14px", r: "5deg" },
  { x: "-40px", y: "8px", r: "3deg" },
  { x: "22px", y: "30px", r: "-4deg" },
  { x: "-12px", y: "-28px", r: "7deg" },
  { x: "46px", y: "12px", r: "-3deg" },
  { x: "-30px", y: "-10px", r: "-7deg" },
  { x: "16px", y: "-30px", r: "4deg" },
  { x: "-44px", y: "20px", r: "6deg" },
  { x: "28px", y: "-6px", r: "-5deg" },
  { x: "-8px", y: "34px", r: "2deg" },
];

export default async function Home() {
  const [settings, books, testimonials, fronts] = await Promise.all([
    getSettings(),
    getBooks(),
    getTestimonials(),
    getFronts(),
  ]);
  const works = (books.some((b) => b.featured) ? [...books].sort((a, b) => Number(b.featured) - Number(a.featured)) : books).slice(0, 6);
  const faq = settings.faq.length ? settings.faq : FAQ;
  const frontStatus = Object.fromEntries(fronts.map((f) => [f.key, f.status]));

  return (
    <>
      {/* 01 Céu: abertura */}
      <section className="sky relative flex min-h-[100svh] items-end overflow-hidden text-cream">
        <Image
          src="/images/marca/nuvens.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="drift object-cover object-top opacity-90"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#254b64]/70 to-transparent" />
        <div className="wrap relative pt-40 pb-28 md:pb-24">
          <p className="rise eyebrow text-cream/85">{TAGLINE}</p>
          <h1 className="rise rise-delay display h-hero mt-6 max-w-5xl text-cream">
            O que Deus confiou a você pode <em>atravessar gerações.</em>
          </h1>
          <div className="rise rise-delay mt-8 grid gap-10 md:grid-cols-12 md:items-end">
            <p className="lead max-w-xl text-cream/90 md:col-span-7">
              A AEON ajuda você a discernir, estruturar e materializar a mensagem que carrega, para que ela ganhe forma e
              alcance pessoas para além do seu tempo.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
              <WhatsAppLink number={settings.whatsapp} message={settings.wa_msg_home} origin="home_hero" className="btn btn-light">
                Quero dar forma à minha mensagem
              </WhatsAppLink>
              <a href="#estacao" className="btn btn-ghost-light">
                Em qual estação estou?
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Identificação */}
      <section className="paper">
        <div className="wrap grid gap-14 py-24 md:py-36 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <SectionLabel n="01">Talvez seja você</SectionLabel>
            <h2 className="display h-section mt-8">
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
              Se alguma dessas perguntas tocou você, não é por acaso. Toda obra começa com alguém que decidiu levar a sério
              aquilo que recebeu.
            </li>
          </ul>
        </div>
      </section>

      {/* 03 Diferencial */}
      <section className="bg-sand-light">
        <div className="wrap grid gap-16 py-24 md:py-36 lg:grid-cols-12 lg:items-center">
          <div className="reveal lg:col-span-5">
            <SectionLabel n="02">Não somos uma editora tradicional</SectionLabel>
            <h2 className="display h-section mt-8">
              Você não precisa chegar com um <em>livro pronto.</em>
            </h2>
            <p className="lead mt-8 text-muted">
              Pode chegar com o que tem. Nosso trabalho começa antes da escrita: escutamos, encontramos o fio que liga tudo e
              damos forma ao que ainda está espalhado.
            </p>
            <WhatsAppLink
              number={settings.whatsapp}
              message="Olá! Tenho materiais guardados (ministrações, esboços, anotações) e quero entender o que dá para construir com eles."
              origin="home_diferencial"
              className="btn btn-primary mt-10"
            >
              Quero discernir o que carrego
            </WhatsAppLink>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-muted">Você pode trazer</p>
            <ul className="reveal fragments mt-6 flex flex-wrap gap-3">
              {FRAGMENTS.map((f, i) => {
                const s = SCATTER[i % SCATTER.length];
                return (
                  <li
                    key={f}
                    style={{ "--x": s.x, "--y": s.y, "--r": s.r, "--i": i } as React.CSSProperties}
                    className="serif rounded-full border border-ink/20 bg-paper px-5 py-2.5 text-[1.1rem] text-ink md:text-[1.25rem]"
                  >
                    {f}
                  </li>
                );
              })}
            </ul>
            <p className="mt-10 max-w-md text-muted">
              O que parece desorganizado para você costuma ser a matéria-prima de uma obra. A gente ajuda a enxergar.
            </p>
          </div>
        </div>
      </section>

      {/* 04 Método */}
      <section className="paper">
        <div className="wrap pt-24 md:pt-36">
          <div className="reveal grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionLabel n="03">Método AEON</SectionLabel>
              <h2 className="display h-section mt-8">
                Do céu à terra: o caminho de uma <em>mensagem.</em>
              </h2>
            </div>
            <p className="lead text-muted lg:col-span-5 lg:col-start-8 lg:self-end">
              Inspiração que vem do alto, profundidade que se aprende no mar, permanência que só a terra dá. Cinco movimentos,
              sempre nesta ordem.
            </p>
          </div>
        </div>
        <div className="wrap py-16 md:py-24">
          <MethodJourney />
          <div className="mt-16 flex justify-center">
            <Link href="/metodo" className="link-line text-sm tracking-[0.12em] text-ink uppercase">
              Conhecer o método em detalhes
            </Link>
          </div>
        </div>
      </section>

      {/* 05 Estação */}
      <section id="estacao" className="relative scroll-mt-20 overflow-hidden bg-deep text-cream">
        <Image src="/images/marca/ceu-mar.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        <div className="wrap relative py-24 md:py-36">
          <div className="reveal mb-14 max-w-3xl">
            <SectionLabel n="04" light>
              Mapeamento
            </SectionLabel>
            <h2 className="display h-section mt-8 text-cream">
              Em qual estação está a sua <em>mensagem?</em>
            </h2>
            <p className="lead mt-6 text-cream/80">
              Não existe resposta certa. Existe o seu momento, e ele já diz muito sobre o próximo passo.
            </p>
          </div>
          <StationMap whatsapp={settings.whatsapp} frontStatus={frontStatus} />
        </div>
      </section>

      {/* 06 Fundadora */}
      <section className="paper">
        <div className="wrap grid gap-14 py-24 md:py-36 lg:grid-cols-12 lg:items-center">
          <div className="reveal lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-mist">
              <Image
                src={settings.founder_photo_url || "/images/larissa-juliana.webp"}
                alt={`${settings.founder_name}, fundadora da AEON`}
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="reveal lg:col-span-6 lg:col-start-7">
            <SectionLabel n="05">Uma palavra da fundadora</SectionLabel>
            <h2 className="display h-section mt-8">
              Existe uma convicção que deu origem a <em>tudo isso.</em>
            </h2>
            <div className="prose-aeon serif mt-8 text-[1.2rem] leading-relaxed text-ink md:text-[1.35rem]">
              <p>
                Uma mensagem pode alcançar lugares onde a nossa presença física jamais vai chegar, e continuar dando fruto
                depois do nosso tempo.
              </p>
              <p>
                Foi por isso que a AEON nasceu: para ajudar você a discernir, estruturar e materializar aquilo que Deus confiou
                a você.
              </p>
            </div>
            <p className="mt-8 font-semibold text-ink">{settings.founder_name}</p>
            <p className="text-sm text-muted">
              Autora, comunicadora e mentora. Fundou a AEON{settings.cofounder_name ? ` com ${settings.cofounder_name}` : ""} e criou o movimento Amigas na Sala.
            </p>
            <Link href="/sobre" className="link-line mt-10 inline-block text-sm tracking-[0.12em] text-ink uppercase">
              Conheça a nossa história
            </Link>
          </div>
        </div>
      </section>

      {/* 07 Ecossistema */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <div className="wrap py-24 md:py-36">
          <div className="reveal mb-14 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionLabel n="06" light>
                Ecossistema
              </SectionLabel>
              <h2 className="display h-section mt-8 text-cream">
                Uma mensagem no centro. <em>Caminhos</em> ao redor.
              </h2>
            </div>
            <p className="lead text-cream/80 lg:col-span-5 lg:col-start-8 lg:self-end">
              Cada frente da AEON existe para servir a mensagem em um momento diferente da jornada. Você entra por onde fizer
              sentido.
            </p>
          </div>
          <EcosystemOrbit fronts={fronts} whatsapp={settings.whatsapp} />
        </div>
      </section>

      {/* 08 Obras */}
      {works.length > 0 && (
        <section className="paper">
          <div className="wrap py-24 md:py-36">
            <div className="reveal grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <SectionLabel n="07">Obras</SectionLabel>
                <h2 className="display h-section mt-8">
                  Mensagens que já ganharam <em>forma.</em>
                </h2>
              </div>
              <p className="lead text-muted lg:col-span-5 lg:col-start-8 lg:self-end">
                Cada livro começou como algo que alguém carregava. Hoje são obras que seguem alcançando pessoas.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-3 lg:gap-x-10">
              {works.map((b, i) => (
                <div key={b.id} className="reveal">
                  <BookCard book={b} priority={i < 2} />
                </div>
              ))}
            </div>
            <div className="mt-16 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/livros" className="link-line text-sm tracking-[0.12em] text-ink uppercase">
                Ver todas as obras
              </Link>
              <WhatsAppLink number={settings.whatsapp} message={settings.wa_msg_publicacao} origin="home_obras" className="btn btn-primary">
                Quero desenvolver meu livro
              </WhatsAppLink>
            </div>
          </div>
        </section>
      )}

      {/* 09 Histórias (só aparece com conteúdo real cadastrado) */}
      {testimonials.length > 0 && <Testimonials items={testimonials} n="08" />}

      {/* 10 Perguntas */}
      <section className="bg-cream">
        <div className="wrap grid gap-12 py-24 md:py-36 lg:grid-cols-12">
          <div className="reveal lg:col-span-4">
            <SectionLabel>Perguntas frequentes</SectionLabel>
            <h2 className="display mt-8 text-[2.11rem] leading-tight md:text-[2.64rem]">Antes da primeira conversa.</h2>
            <p className="mt-6 text-muted">Se a sua dúvida não estiver aqui, pergunte direto para a nossa equipe.</p>
            <WhatsAppLink
              number={settings.whatsapp}
              message={settings.wa_msg_home}
              origin="home_faq"
              className="link-line mt-6 inline-block text-sm tracking-[0.12em] text-ink uppercase"
            >
              Vamos conversar sobre meu projeto
            </WhatsAppLink>
          </div>
          <div className="reveal lg:col-span-7 lg:col-start-6">
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      {/* 11 Fechamento */}
      <FinalCta
        title="O que você deseja deixar para as próximas gerações?"
        text={`Toda obra começa com uma conversa. Conte o que você carrega e a gente mostra o caminho. ${SIGNATURE}`}
        cta="Quero conhecer meu próximo passo"
        href="/publique"
        secondary={
          <WhatsAppLink number={settings.whatsapp} message={settings.wa_msg_home} origin="home_final" className="btn btn-ghost-light">
            Conversar pelo WhatsApp
          </WhatsAppLink>
        }
      />
    </>
  );
}
