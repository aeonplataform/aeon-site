import Image from "next/image";
import { CtaLink } from "@/components/flow/CtaLink";
import { HeroMotion } from "./HeroMotion";

/** Primeira dobra: uma pessoa, uma mensagem e as formas que essa mensagem encontra para chegar a alguém. */
export function Hero() {
  return (
    <section className="pr-hero" aria-labelledby="presence-titulo">
      <div aria-hidden className="pr-hero-set" />
      <div className="wrap pr-hero-grid">
        <div className="pr-hero-head">
          <p className="rise eyebrow pr-hero-eyebrow">
            AEON Presence <span aria-hidden>·</span> Gestão estratégica de presença digital
          </p>
          <h1 id="presence-titulo" className="rise rise-delay display pr-hero-title">
            Sua mensagem pode alcançar <em>muito mais pessoas.</em>
          </h1>
        </div>

        <div className="rise rise-delay-2 pr-hero-cta">
          <CtaLink product="presence" place="hero" className="btn btn-light">
            Quero analisar minha presença digital
          </CtaLink>
          <p>Conheça as oportunidades que podem estar passando despercebidas na sua comunicação.</p>
        </div>

        <HeroMotion>
          <div className="pr-scene" aria-hidden>
            {/* atrás dela */}
            <svg className="pr-ribbon" viewBox="0 0 900 900" preserveAspectRatio="none">
              <path d="M60 260 C 180 60, 420 40, 560 170 S 800 330, 860 180" />
              <path d="M120 760 C 260 640, 300 420, 520 430 S 880 560, 840 760" />
            </svg>
            <div className="pr-obj pr-obj-phone" data-depth="0.5">
              <div className="pr-phone">
                <div className="pr-phone-screen">
                  <Image src="/images/marca/leveza.webp" alt="" fill sizes="220px" className="object-cover" />
                  <span className="pr-play" />
                  <p>O que você viveu pode orientar alguém hoje.</p>
                  <i />
                </div>
              </div>
            </div>
            <div className="pr-obj pr-obj-profile" data-depth="0.8">
              <div className="pr-profile">
                <span className="pr-avatar">
                  <Image src="/images/marca/reader.webp" alt="" fill sizes="80px" className="object-cover" />
                </span>
                <b>Seu nome</b>
                <p>O que você faz, para quem e por que isso importa.</p>
                <span className="pr-profile-row">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </div>

            <div className="pr-person">
              <Image
                src="/images/presence/larissa-sentada.webp"
                alt=""
                width={980}
                height={1343}
                priority
                sizes="(min-width: 1024px) 44vw, 92vw"
              />
            </div>

            {/* na frente dela */}
            <div className="pr-obj pr-obj-story" data-depth="1.2">
              <div className="pr-story">
                <small>Narrativa</small>
                <p>
                  <span>Antes</span>
                  <span>A virada</span>
                  <span>Hoje</span>
                </p>
              </div>
            </div>
            <div className="pr-obj pr-obj-script" data-depth="1.5">
              <div className="pr-sheet">
                <small>Roteiro</small>
                <b>Quando recomeçar parece tarde</b>
                <p>
                  <span>Gancho</span>Não é atraso. É outra estação.
                </p>
                <p>
                  <span>História</span>O dia em que eu quase desisti.
                </p>
                <p>
                  <span>Convite</span>Me conta onde você está agora.
                </p>
              </div>
            </div>
            <div className="pr-obj pr-obj-carousel" data-depth="1.9">
              <div className="pr-fan">
                <div className="pr-card pr-card-a">
                  Recomeçar não é voltar <em>ao início.</em>
                </div>
                <div className="pr-card pr-card-b">2</div>
                <div className="pr-card pr-card-c">3</div>
              </div>
            </div>
          </div>
        </HeroMotion>

        <div className="pr-hero-text">
          <p>
            Talvez você tenha conhecimento, uma história, experiências e algo muito relevante para compartilhar. Mas ainda não
            encontrou uma maneira clara, estratégica e consistente de comunicar tudo isso.
          </p>
          <p>
            Nós ajudamos você a desenvolver seu posicionamento, organizar sua comunicação e transformar aquilo que carrega em
            conteúdos que geram conexão e abrem novas oportunidades.
          </p>
        </div>
      </div>
    </section>
  );
}
