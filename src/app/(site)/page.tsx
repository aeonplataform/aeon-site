import Image from "next/image";
import Link from "next/link";
import { AuthorGallery } from "@/components/site/AuthorGallery";
import { EcosystemOrbit } from "@/components/site/EcosystemOrbit";
import { FoundersLetter } from "@/components/site/FoundersLetter";
import { MessageMap } from "@/components/site/MessageMap";
import { PhotoStrip } from "@/components/site/PhotoStrip";
import { Testimonials } from "@/components/site/Testimonials";
import { Transformation } from "@/components/site/Transformation";
import { ClosingPaths, FaqList } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { FAQ, FRAGMENTS, TAGLINE } from "@/lib/content";
import { DEFAULT_SETTINGS } from "@/lib/defaults";
import { getBooks, getFronts, getSettings, getTestimonials } from "@/lib/data";

export const revalidate = 60;

const QUESTIONS = [
  "Você sente que carrega uma mensagem, mas ainda não sabe como organizá-la?",
  "Tem ministrações, esboços e anotações guardados há anos esperando o momento certo?",
  "Já começou a escrever, parou no meio e não sabe qual é o próximo passo?",
  "Sente que Deus confiou algo a você que precisa alcançar outras pessoas?",
];

export default async function Home() {
  const [settings, books, testimonials, fronts] = await Promise.all([
    getSettings(),
    getBooks(),
    getTestimonials(),
    getFronts(),
  ]);
  const gallery = [...books].sort((a, b) => a.sort - b.sort).filter((b) => b.portrait_url);
  const faq = settings.faq.length ? settings.faq : FAQ;
  const strip = settings.home_strip?.length ? settings.home_strip : DEFAULT_SETTINGS.home_strip;
  const frontStatus = Object.fromEntries(fronts.map((f) => [f.key, f.status]));

  return (
    <>
      {/* 1. Primeira dobra: o céu, onde a mensagem é recebida */}
      <section data-wa-zone className="hero-sky relative isolate flex min-h-[100svh] items-center overflow-hidden text-cream">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="hero-light" />
          <Image src="/images/marca/nuvens-hero.webp" alt="" fill priority unoptimized className="cloud cloud-far object-cover" />
          <Image src="/images/marca/nuvens-hero.webp" alt="" fill priority unoptimized className="cloud cloud-near object-cover" />
          <div className="hero-veil" />
          <div className="hero-horizon" />
        </div>
        <div className="wrap relative pt-24 pb-16 text-center sm:pt-28 sm:pb-24 md:pt-32 md:pb-28">
          <p className="rise eyebrow text-cream/85">{TAGLINE}</p>
          <h1 className="rise rise-delay display hero-title mx-auto mt-5 text-cream sm:mt-7">
            Existem mensagens que Deus confiou a você e que ainda precisam
            <em className="hero-accent">ganhar forma.</em>
          </h1>
          <p className="rise rise-delay-2 mx-auto mt-5 max-w-[34rem] text-[0.98rem] sm:mt-7 sm:text-[1.02rem] leading-relaxed text-cream/90 md:text-[1.15rem]">
            Transformamos suas ministrações, conhecimentos, histórias e experiências em livros, projetos autorais e obras que
            atravessam gerações.
          </p>
          <div className="rise rise-delay-2 mx-auto mt-7 flex max-w-sm sm:mt-9 flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <WhatsAppLink number={settings.whatsapp} message={settings.wa_msg_home} origin="home_hero" className="btn btn-light">
              Quero desenvolver minha mensagem
            </WhatsAppLink>
            <a href="#mapa" className="btn btn-ghost-light">
              Fazer o Mapa da Sua Mensagem
            </a>
          </div>
          <p className="rise rise-delay-2 mt-5 text-[0.92rem] text-cream/90 sm:mt-6">Você não precisa ter um manuscrito pronto.</p>
        </div>
        <a href="#autoras" aria-label="Descer para as autoras" className="scroll-cue absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
          <span />
        </a>
      </section>

      {/* 2. As mulheres por trás das mensagens: a campanha */}
      {gallery.length > 0 && (
        <section id="autoras" data-view="view_portfolio" data-wa-zone className="paper scroll-mt-16 overflow-hidden pt-14 pb-8 md:pt-24 md:pb-16">
          <div className="wrap reveal mb-10 grid gap-6 md:mb-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow">01 · Obras e autoras</p>
              <h2 className="display h-section mt-5">
                As mulheres por trás das <em>mensagens.</em>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="serif text-[1.25rem] leading-snug text-ink md:text-[1.4rem]">
                Antes de existir uma obra, existia uma mulher carregando uma mensagem.
              </p>
              <Link href="/livros" className="link-line mt-5 inline-block text-sm tracking-[0.12em] text-ink uppercase">
                Ver todas as obras
              </Link>
            </div>
          </div>
          <AuthorGallery items={gallery} />
        </section>
      )}

      {/* 3. Identificação: mensagens que ainda não encontraram forma */}
      <section className="msg-paper relative isolate overflow-hidden">
        <div aria-hidden className="msg-word">mensagem</div>
        <svg aria-hidden className="msg-wave" viewBox="0 0 1200 240" preserveAspectRatio="none">
          <path d="M-20 150 C 160 40, 300 250, 520 130 S 860 40, 1020 140 S 1180 210, 1240 110" className="msg-wave-shadow" />
          <path d="M-20 150 C 160 40, 300 250, 520 130 S 860 40, 1020 140 S 1180 210, 1240 110" className="msg-wave-light" />
        </svg>
        <div className="wrap relative grid gap-8 pt-14 pb-24 md:pt-24 md:pb-36 lg:grid-cols-12 lg:gap-14">
          <div className="reveal lg:col-span-5">
            <p className="eyebrow">02 · Talvez seja você</p>
            <h2 className="display h-section mt-5">
              Algumas mensagens <em>insistem</em> em não ficar guardadas.
            </h2>
          </div>
          <ol className="msg-list lg:col-span-6 lg:col-start-7">
            {QUESTIONS.map((q, i) => (
              <li key={q} className="reveal msg-q" style={{ "--i": i } as React.CSSProperties}>
                <span className="msg-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="serif text-[1.3rem] leading-snug text-ink md:text-[1.6rem]">{q}</span>
              </li>
            ))}
          </ol>
          <p className="reveal text-muted lg:col-span-6 lg:col-start-7">
            Se alguma dessas perguntas tocou você, não é por acaso. Toda obra começa com alguém que decidiu levar a sério aquilo que
            recebeu.
          </p>
        </div>
      </section>

      {/* 4. Não somos uma editora tradicional */}
      <section className="join-sand bg-sand-light">
        <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="reveal lg:col-span-6">
            <p className="eyebrow">03 · Não somos uma editora tradicional</p>
            <h2 className="display h-section mt-5">
              Você não precisa chegar com um <em>livro pronto.</em>
            </h2>
            <p className="lead mt-7 text-muted">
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
      <Transformation />

      {/* 7. Mapa da Sua Mensagem */}
      <section id="mapa" data-wa-zone className="join-sea relative scroll-mt-16 overflow-hidden bg-deep text-cream">
        <Image src="/images/marca/ceu-mar.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        <div className="wrap relative py-20 md:py-28">
          <div className="reveal mx-auto mb-12 max-w-3xl text-center">
            <p className="eyebrow text-sand">05 · Mapa da Sua Mensagem</p>
            <h2 className="display h-section mt-6 text-cream">
              Três perguntas para enxergar o seu próximo <em>passo.</em>
            </h2>
            <p className="mt-6 text-cream/75">Leva menos de um minuto. No final, você recebe uma recomendação inicial de caminho.</p>
          </div>
          <MessageMap whatsapp={settings.whatsapp} frontStatus={frontStatus} />
          <div className="reveal mx-auto mt-12 flex max-w-3xl flex-col items-center gap-4 border-t border-cream/15 pt-10 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="serif text-[1.25rem] leading-snug text-cream md:text-[1.4rem]">
              Quer uma leitura mais completa? Faça o <em>Diagnóstico AEON</em>.
            </p>
            <a href="/diagnostico" className="btn btn-light shrink-0">
              Fazer o diagnóstico
            </a>
          </div>
        </div>
      </section>

      {/* 8. Experiências e depoimentos (só com material real) */}
      <Testimonials items={testimonials} />

      {/* 9. Ecossistema */}
      <section id="ecossistema" data-view="view_ecosystem" className="relative overflow-hidden bg-ink text-cream">
        <div className="wrap py-20 md:py-28">
          <div className="reveal mb-12 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="eyebrow text-sand">06 · Ecossistema</p>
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
          <Link href="/ecossistema" className="link-line mt-10 inline-block text-sm tracking-[0.12em] text-cream uppercase">
            Conhecer o ecossistema
          </Link>
        </div>
      </section>

      {/* 10. Fundadores */}
      <FoundersLetter settings={settings} index="07" />

      {/* 11. Perguntas frequentes */}
      <section className="bg-cream">
        <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
          <div className="reveal lg:col-span-4">
            <p className="eyebrow">08 · Perguntas frequentes</p>
            <h2 className="display mt-6 text-[2.11rem] leading-tight md:text-[2.64rem]">Antes da primeira conversa.</h2>
            <p className="mt-6 text-muted">Se a sua dúvida não estiver aqui, pergunte direto para a nossa equipe.</p>
          </div>
          <div className="reveal lg:col-span-7 lg:col-start-6">
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      {/* 12. Esteira: mensagens encontrando forma (só fotos reais, administráveis no painel) */}
      {strip.length > 2 && <PhotoStrip images={strip} />}

      {/* 13. Conversão final */}
      <ClosingPaths whatsapp={settings.whatsapp} message={settings.wa_msg_home} origin="home_final" />
    </>
  );
}
