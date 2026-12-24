import type { Metadata } from "next";
import Image from "next/image";
import { Pillars } from "@/components/12vozes/Pillars";
import { Strings } from "@/components/12vozes/Strings";
import { VoiceWave } from "@/components/12vozes/VoiceWave";
import { WAVE, img } from "@/components/12vozes/data";
import { CtaLink } from "@/components/flow/CtaLink";
import "./vozes.css";

const title = "Chamadas para Mais: projeto de coautoria do Movimento 12 Vozes";
const description =
  "Doze mulheres cristãs serão selecionadas para escrever um livro com Larissa Juliana. O despertar de mulheres para tudo aquilo que Deus as chamou a viver.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/12vozes" },
  openGraph: { title, description, url: "/12vozes", images: [{ url: "/og/12vozes.jpg", width: 1200, height: 630, alt: "Chamadas para Mais, Movimento 12 Vozes, AEON" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og/12vozes.jpg"] },
};

const FOR_YOU = [
  "Sente que Deus depositou uma mensagem em seu coração.",
  "Carrega uma história ou testemunho que deseja compartilhar.",
  "Sempre teve vontade de escrever um livro, mas não sabe por onde começar.",
  "Deseja desenvolver sua voz e comunicar aquilo que carrega.",
  "Sente que suas experiências podem contribuir com a vida de outras mulheres.",
  "Deseja crescer, se posicionar e viver novas possibilidades através da sua mensagem.",
];

const STEPS = [
  { title: "Envie sua candidatura.", text: "Conte um pouco sobre você e sobre a mensagem que deseja compartilhar." },
  { title: "Conheça o projeto.", text: "Nossa equipe entrará em contato para apresentar a experiência e compreender melhor seu momento." },
  { title: "Escreva essa história conosco.", text: "Após a seleção e a formalização da participação, iniciamos nossa jornada de desenvolvimento." },
];

export default function DozeVozes() {
  return (
    <div className="vz">
      {/* 01 · Abertura */}
      <section className="vz-hero relative overflow-hidden">
        <div className="wrap grid items-center gap-10 pt-9 pb-14 md:min-h-[calc(100svh-5rem)] md:grid-cols-12 md:gap-8 md:py-12">
          <div className="rise md:col-span-6">
            <p className="flex flex-wrap items-baseline gap-x-3 text-[0.95rem] text-[#dccbd2]">
              <span className="vz-title text-[1.45rem] text-[#d8bd94] md:text-[1.8rem]">Movimento 12 Vozes</span>
              <span aria-hidden className="h-4 w-px self-center bg-[#d8bd94]/50" />
              <span>AEON</span>
            </p>
            <h1 className="vz-title mt-4 md:mt-6">
              Chamadas <em>para Mais</em>
            </h1>
            <p className="vz-title vz-fine mt-6 max-w-lg text-[1.35rem] leading-[1.28] text-[#f8f1e8] italic md:mt-8 md:text-[1.65rem]">
              O despertar de mulheres para tudo aquilo que Deus as chamou a viver.
            </p>
            <p className="mt-6 inline-block border-y border-[#d8bd94]/60 py-3 text-[1.08rem] font-semibold text-[#d8bd94] md:mt-8 md:text-[1.2rem]">
              Projeto de coautoria com Larissa Juliana.
            </p>
            <div className="mt-7">
              <CtaLink product="12vozes" place="hero" className="vz-btn vz-btn-gold w-full sm:w-auto">
                Quero me candidatar
              </CtaLink>
            </div>
          </div>
          <div className="md:col-span-6 lg:pl-6">
            <VoiceWave />
          </div>
        </div>
      </section>

      <section className="bg-[#1d0a17] text-[#f8f1e8]">
        <div className="wrap pb-20 md:pb-28">
          <div className="grid gap-7 border-t border-[#d8bd94]/30 pt-12 md:grid-cols-12 md:gap-8 md:pt-16">
            <p className="vz-title text-[clamp(1.95rem,1.3rem+2.4vw,3.4rem)] leading-[1.12] md:col-span-7">
              12 mulheres. 12 vozes. <em className="text-[#d8bd94]">Uma mensagem que precisa alcançar outras vidas.</em>
            </p>
            <p className="text-[1.08rem] leading-relaxed text-[#eadde2] md:col-span-4 md:col-start-9 md:pt-2">
              Estamos reunindo mulheres cristãs que carregam histórias, experiências, testemunhos e mensagens capazes de despertar outras mulheres para
              aquilo que Deus as chamou a viver.
            </p>
          </div>
        </div>
      </section>

      {/* 02 · Identificação */}
      <section className="lg:grid lg:grid-cols-12">
        <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/11] lg:sticky lg:top-20 lg:col-span-5 lg:aspect-auto lg:h-[calc(100svh-5rem)]">
          <div className="absolute inset-0">
            <Image src={img("livro-aberto")} alt="Mãos de uma mulher segurando um livro aberto, na penumbra" fill sizes="(min-width: 1024px) 42vw, 100vw" className="vz-drift object-cover" />
          </div>
        </div>
        <div className="px-5 py-20 md:px-12 md:py-28 lg:col-span-7 lg:px-20 lg:py-32">
          <h2 className="vz-title vz-h2 max-w-2xl text-[#2a1021]">
            Talvez exista uma mensagem escondida <em>naquilo que você viveu.</em>
          </h2>
          <div className="mt-9 max-w-xl space-y-5 text-[1.1rem] leading-relaxed md:mt-12">
            <p>Existem experiências que nos marcam tão profundamente que, em algum momento, percebemos que elas não terminam em nós.</p>
            <p>
              Aquilo que você atravessou, aquilo que Deus ensinou a você, os processos que viveu e os testemunhos que carrega podem se tornar a resposta que
              outra mulher precisa encontrar.
            </p>
          </div>
          <div className="vz-title mt-12 space-y-7 text-[clamp(1.5rem,1.15rem+1.4vw,2.25rem)] leading-[1.22] text-[#5c3a4d] md:mt-16 md:space-y-10">
            <p className="vz-focus max-w-lg">Talvez você já tenha sentido o desejo de escrever um livro, mas nunca soube por onde começar.</p>
            <p className="vz-focus max-w-lg md:ml-16">Talvez exista uma mensagem dentro de você que ainda não encontrou forma.</p>
            <p className="vz-focus max-w-lg text-[#2a1021] italic md:ml-6">Talvez este seja o seu primeiro passo.</p>
          </div>
          <p className="mt-12 max-w-xl text-[1.1rem] leading-relaxed font-semibold text-[#2a1021] md:mt-16">
            Você não precisa ter escrito um livro antes. Nós vamos construir essa jornada juntas.
          </p>
          <CtaLink product="12vozes" place="identificacao" className="vz-btn vz-btn-plum mt-8 w-full sm:w-auto">
            Quero fazer parte dessa história
          </CtaLink>
        </div>
      </section>

      {/* 03 · A essência: de um só ponto, doze linhas se abrem */}
      <section className="relative overflow-hidden bg-[#2a1021] text-[#f8f1e8]">
        <Strings className="absolute inset-x-0 bottom-0 mx-auto h-full w-[170%] max-w-none -translate-x-[20%] md:w-full md:translate-x-0" />
        <div className="wrap relative py-28 md:py-44">
          <h2 className="vz-title mx-auto max-w-6xl text-center text-[clamp(3rem,1.3rem+7.4vw,8.4rem)] leading-[0.96]">
            Mais do que lançar livros, queremos <em className="text-[#d8bd94]">lançar vozes.</em>
          </h2>
          <div className="mx-auto mt-14 max-w-xl space-y-5 text-center text-[1.1rem] leading-relaxed text-[#f0e4e8] md:mt-20">
            <p>Chamadas para Mais nasce de uma visão que vai além da publicação de um livro.</p>
            <p>
              Queremos desenvolver mulheres que reconheçam o valor da mensagem que carregam, encontrem clareza para comunicá-la e tenham coragem de ocupar
              novos espaços através da sua voz.
            </p>
            <p>O livro será uma expressão dessa jornada. Mas o que estaremos construindo juntas poderá ir muito além das suas páginas.</p>
          </div>
        </div>
      </section>

      {/* 04 · Larissa Juliana */}
      <section className="overflow-hidden bg-[#ebdfd1]">
        <div className="wrap grid md:grid-cols-12 md:gap-8">
          <div className="relative mx-auto mt-14 w-full max-w-[26rem] self-end md:mt-16 md:col-span-6 md:max-w-none">
            <div aria-hidden className="vz-rays absolute inset-0">
              {WAVE.map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
            <Image src={img("larissa-juliana")} alt="Larissa Juliana sentada, sorrindo, com o rosto apoiado na mão" width={980} height={1343} sizes="(min-width: 768px) 46vw, 92vw" className="relative h-auto w-full" />
          </div>
          <div className="-mx-5 bg-[#f8f1e8] px-5 pt-14 pb-16 md:mx-0 md:bg-transparent md:px-0 md:col-span-6 md:self-center md:py-28 lg:pl-8">
            <h2 className="vz-title vz-h2 text-[#2a1021]">
              Vamos escrever esse livro <em>juntas?</em>
            </h2>
            <div className="mt-8 max-w-lg space-y-5 text-[1.08rem] leading-relaxed">
              <p>Eu acredito que existem mulheres carregando mensagens que ainda não encontraram uma forma de alcançar outras pessoas.</p>
              <p>Foi por isso que nasceu Chamadas para Mais.</p>
              <p>
                Durante os próximos meses, quero caminhar ao lado de 12 mulheres, ajudando cada uma a identificar a mensagem que carrega, desenvolver sua
                escrita e transformar sua história em uma contribuição que possa tocar outras vidas.
              </p>
              <p>
                Quero que essa experiência seja também o início de uma nova percepção sobre sua voz, sobre aquilo que Deus confiou a você e sobre tudo o que
                ainda pode ser construído a partir disso.
              </p>
            </div>
            <p className="vz-title mt-9 text-[1.9rem] text-[#2a1021] italic">Larissa Juliana</p>
            <p className="mt-1 text-[0.98rem] text-[#5a4a42]">Escritora, fundadora do Amigas na Sala e CEO da AEON.</p>
            <CtaLink product="12vozes" place="larissa" className="vz-btn vz-btn-plum mt-8 w-full sm:w-auto">
              Quero escrever com você
            </CtaLink>
          </div>
        </div>
      </section>

      {/* 05 · A jornada */}
      <section>
        <div className="wrap py-20 md:py-32">
          <div className="grid gap-7 md:grid-cols-12 md:gap-8">
            <h2 className="vz-title vz-h2 text-[#2a1021] md:col-span-7">
              Uma jornada para desenvolver <em>aquilo que você carrega.</em>
            </h2>
            <div className="space-y-4 text-[1.05rem] leading-relaxed md:col-span-4 md:col-start-9 md:pt-3">
              <p>Durante aproximadamente quatro meses, você fará parte de uma experiência de desenvolvimento autoral, estratégico e criativo.</p>
              <p>Vamos trabalhar juntas para transformar sua história em uma mensagem clara e desenvolver sua voz para alcançar novas pessoas.</p>
            </div>
          </div>
          <div className="mt-8 lg:mt-16">
            <Pillars />
          </div>
        </div>
      </section>

      {/* 06 · O encontro: as cortinas se abrem conforme a leitura */}
      <section className="relative overflow-hidden bg-[#1a0b14] text-[#f8f1e8]">
        <div className="wrap relative z-20 pt-20 md:grid md:grid-cols-12 md:gap-8 md:pt-32">
          <h2 className="vz-title vz-h2 md:col-span-7">
            Um dia para celebrar o que construímos e <em>amplificar sua voz.</em>
          </h2>
          <div className="mt-8 space-y-4 text-[1.05rem] leading-relaxed text-[#f0e4e8] md:col-span-4 md:col-start-9 md:mt-3">
            <p>Ao final da nossa jornada, viveremos uma experiência presencial exclusiva de lançamento do livro Chamadas para Mais.</p>
            <p>Um encontro pensado para celebrar as histórias, reunir as autoras, compartilhar mensagens e registrar o início de uma nova etapa.</p>
          </div>
        </div>
        <div className="vz-stage relative mt-8 aspect-[4/5] overflow-hidden md:-mt-6 md:aspect-[16/10]">
          <div className="vz-enter absolute inset-0">
            <Image src={img("encontro-celular")} alt="" fill sizes="(min-width: 768px) 1px, 100vw" className="object-cover md:hidden" />
            <Image src={img("encontro")} alt="" fill sizes="(min-width: 768px) 100vw, 1px" className="hidden object-cover md:block" />
          </div>
          <div aria-hidden className="vz-curtain vz-curtain-l">
            <Image src={img("cortina")} alt="" fill sizes="50vw" className="object-cover" />
          </div>
          <div aria-hidden className="vz-curtain vz-curtain-r">
            <Image src={img("cortina")} alt="" fill sizes="50vw" className="object-cover" />
          </div>
          <div aria-hidden className="absolute inset-0 z-10 bg-[linear-gradient(180deg,#1a0b14_0%,rgba(26,11,20,0)_26%,rgba(26,11,20,0)_70%,#1a0b14_100%)]" />
        </div>
        <div className="wrap relative z-20 -mt-10 pb-20 md:-mt-24 md:pb-28">
          <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <p className="vz-title text-[clamp(1.6rem,1.2rem+1.7vw,2.6rem)] leading-[1.2] md:col-span-7">
              Mais do que um lançamento editorial, será um encontro de mulheres que decidiram dar forma e voz àquilo que carregam.
            </p>
            <div className="md:col-span-4 md:col-start-9">
              <p className="text-[1.08rem] font-semibold text-[#d8bd94]">Previsão de lançamento: abril ou maio de 2027.</p>
              <p className="vz-note mt-3 text-[#dccbd2]">Cena conceitual do encontro, que ainda não aconteceu.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 07 · O começo como autora e para quem é */}
      <section>
        <div className="wrap grid gap-10 pt-20 md:grid-cols-12 md:gap-8 md:pt-32">
          <figure className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src={img("mesa")} alt="Folhas escritas à mão e uma caneta-tinteiro sobre uma mesa, com luz de fim de tarde" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            </div>
          </figure>
          <div className="md:col-span-6 md:col-start-7 md:self-center">
            <h2 className="vz-title vz-h2 text-[#2a1021]">
              E se este for apenas o começo da sua história <em>como autora?</em>
            </h2>
            <p className="vz-title mt-8 text-[1.5rem] leading-snug text-[#5c3a4d] italic">Há quanto tempo você pensa em escrever um livro?</p>
            <div className="mt-6 max-w-lg space-y-5 text-[1.08rem] leading-relaxed">
              <p>
                Talvez você já tenha anotações guardadas, mensagens que nunca publicou, testemunhos que deseja compartilhar ou palavras que sente que precisam
                alcançar outras mulheres.
              </p>
              <p>Chamadas para Mais pode ser a oportunidade de dar o primeiro passo, romper a insegurança e descobrir novas possibilidades através da escrita.</p>
              <p className="font-semibold text-[#2a1021]">Você não precisa chegar com tudo pronto. Nós vamos ajudar você a construir.</p>
            </div>
          </div>
        </div>

        <div className="wrap grid gap-8 py-20 md:grid-cols-12 md:py-32">
          <div className="md:col-span-5">
            <h2 className="vz-title text-[clamp(2.1rem,1.5rem+2.4vw,3.6rem)] text-[#2a1021] md:sticky md:top-32">
              Chamadas para Mais é para você, <em>mulher que...</em>
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ul className="border-t border-[#2a1021]/15">
              {FOR_YOU.map((w) => (
                <li key={w} className="reveal vz-title vz-fine border-b border-[#2a1021]/15 py-5 text-[clamp(1.3rem,1.1rem+0.9vw,1.8rem)] leading-[1.28] text-[#46323d]">
                  {w}
                </li>
              ))}
            </ul>
            <div className="mt-9 max-w-lg space-y-4 text-[1.08rem] leading-relaxed">
              <p>Você não precisa ser escritora, palestrante, influenciadora ou ter uma grande audiência.</p>
              <p className="font-semibold text-[#2a1021]">Estamos buscando mulheres dispostas a desenvolver aquilo que carregam.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 08 · Candidatura */}
      <section className="relative overflow-hidden bg-[#1f0c18] text-[#f8f1e8]">
        <div className="relative h-[62svh] md:absolute md:inset-y-0 md:-left-[12%] md:h-auto md:w-[92%]">
          <Image src={img("microfones-celular")} alt="" fill sizes="(min-width: 768px) 1px, 100vw" className="object-cover md:hidden" />
          <Image src={img("microfones")} alt="" fill sizes="(min-width: 768px) 100vw, 1px" className="hidden object-cover object-left md:block" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,12,24,0)_55%,#1f0c18_100%)] md:bg-[linear-gradient(90deg,rgba(31,12,24,0)_36%,rgba(31,12,24,0.92)_62%,#1f0c18_90%)]" />
        </div>
        <div className="wrap relative pb-20 md:grid md:min-h-[100svh] md:grid-cols-12 md:items-center md:py-28">
          <div className="-mt-20 md:col-span-6 md:col-start-7 md:mt-0">
            <h2 className="vz-title vz-h2">
              Estamos buscando <em className="text-[#d8bd94]">12 mulheres.</em>
            </h2>
            <div className="mt-7 space-y-4 text-[1.05rem] leading-relaxed text-[#f0e4e8]">
              <p>
                Queremos conhecer sua história, compreender aquilo que você carrega e descobrir se Chamadas para Mais faz sentido para o momento que você está
                vivendo.
              </p>
              <p>Para participar, o primeiro passo é enviar sua candidatura.</p>
            </div>
            <ol className="mt-9">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3.2rem_1fr] border-t border-[#d8bd94]/30 py-5">
                  <span aria-hidden className="vz-title text-[1.5rem] text-[#d8bd94]">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="vz-title vz-fine text-[1.5rem]">{s.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-[#eadde2]">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <CtaLink product="12vozes" place="candidatura" className="vz-btn vz-btn-gold mt-5 w-full sm:w-auto">
              Quero me candidatar ao movimento
            </CtaLink>
          </div>
        </div>
      </section>

      {/* 09 · Encerramento */}
      <section className="vz-end relative overflow-hidden text-center">
        <div className="wrap relative py-24 md:py-40">
          <h2 className="vz-title vz-h2 mx-auto max-w-5xl text-[#2a1021]">
            Aquilo que Deus construiu em você pode despertar algo <em>em outras mulheres.</em>
          </h2>
          <div className="mx-auto mt-9 max-w-md space-y-4 text-[1.1rem] leading-relaxed">
            <p>Talvez você ainda não consiga imaginar até onde sua mensagem pode chegar.</p>
            <p>Mas toda história começa quando alguém decide dar o primeiro passo.</p>
            <p>Estamos esperando para conhecer a sua.</p>
          </div>
          <div aria-hidden className="vz-meter vz-meter-end mx-auto mt-14">
            {WAVE.map((h, i) => (
              <span key={i} className="is-on" style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties} />
            ))}
          </div>
          <p className="vz-title mt-8 text-[2rem] text-[#2a1021] md:text-[2.5rem]">
            Chamadas <em>para Mais</em>
          </p>
          <p className="mt-2 text-[1.02rem]">12 mulheres. 12 vozes.</p>
          <CtaLink product="12vozes" place="final" className="vz-btn vz-btn-plum mt-9 w-full sm:w-auto sm:px-12">
            Quero me candidatar
          </CtaLink>
          <p className="vz-note mx-auto mt-5 max-w-md text-[#6b584e]">A participação no programa é paga. O envio da candidatura não garante a seleção.</p>
        </div>
      </section>
    </div>
  );
}
