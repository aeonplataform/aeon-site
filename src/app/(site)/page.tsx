import Image from "next/image";
import Link from "next/link";
import { AuthorGallery } from "@/components/site/AuthorGallery";
import { EcosystemOrbit } from "@/components/site/EcosystemOrbit";
import { FoundersLetter } from "@/components/site/FoundersLetter";
import { MessageMap } from "@/components/site/MessageMap";
import { Testimonials } from "@/components/site/Testimonials";
import { Transformation } from "@/components/site/Transformation";
import { ClosingPaths, FaqList } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { FAQ, FRAGMENTS, TAGLINE } from "@/lib/content";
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
        <a href="#autoras" aria-label="Descer para as obras" className="scroll-cue absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
          <span />
        </a>
      </section>

      {/* 2. As mulheres por trás das mensagens */}
      {gallery.length > 0 && (
        <section id="autoras" data-wa-zone className="paper scroll-mt-16 overflow-hidden pt-24 pb-24 md:pt-36 md:pb-32">
          <div className="wrap reveal mb-14 grid gap-8 md:mb-20 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow">Obras e autoras</p>
              <h2 className="display h-section mt-6">
                As mulheres por trás das <em>mensagens.</em>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="serif text-[1.3rem] leading-snug text-ink md:text-[1.45rem]">
                Antes de existir uma obra, existia uma mulher carregando uma mensagem.
              </p>
              <Link href="/livros" className="link-line mt-6 inline-block text-sm tracking-[0.12em] text-ink uppercase">
                Ver todas as obras
              </Link>
            </div>
          </div>
          <AuthorGallery items={gallery} />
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
      <Transformation />

      {/* 7. Mapa da Sua Mensagem */}
      <section id="mapa" data-wa-zone className="relative scroll-mt-16 overflow-hidden bg-deep text-cream">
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
      <section id="ecossistema" className="relative overflow-hidden bg-ink text-cream">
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
