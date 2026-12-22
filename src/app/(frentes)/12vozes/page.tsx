import type { Metadata } from "next";
import Image from "next/image";
import { Experience } from "@/components/12vozes/Experience";
import { Strings } from "@/components/12vozes/Strings";
import { VoiceWave } from "@/components/12vozes/VoiceWave";
import { img } from "@/components/12vozes/data";
import { CtaLink } from "@/components/flow/CtaLink";
import "./vozes.css";

const title = "12 Vozes: Chamadas para Mais";
const description =
  "Doze mulheres, selecionadas por candidatura, em uma jornada de desenvolvimento, escrita e posicionamento que resulta em uma obra coletiva. Um movimento AEON, primeira edição em 2027.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/12vozes" },
  openGraph: { title, description, url: "/12vozes", images: [{ url: "/og/12vozes.jpg", width: 1200, height: 630, alt: "12 Vozes, um movimento AEON" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og/12vozes.jpg"] },
};

const IDENTIFICATION = ["Experiências que você viveu.", "Processos que transformaram sua história.", "Verdades que Deus trabalhou em seu coração."];

const WANTS = [
  "Desenvolver sua comunicação.",
  "Organizar suas experiências em uma mensagem.",
  "Tornar-se autoras.",
  "Fortalecer sua identidade e posicionamento.",
  "Aprender a comunicar com mais clareza.",
  "Construir novas possibilidades a partir daquilo que carregam.",
];

export default function DozeVozes() {
  return (
    <div className="vz">
      {/* 01 · Abertura */}
      <section className="vz-hero relative overflow-hidden">
        <div className="wrap grid items-center gap-10 pt-10 pb-14 md:min-h-[calc(100svh-5rem)] md:grid-cols-12 md:gap-8 md:py-14">
          <div className="rise md:col-span-6">
            <p className="flex items-baseline gap-4">
              <span className="vz-title text-[1.9rem] text-[#d8bd94] md:text-[2.3rem]">12 Vozes</span>
              <span className="text-[0.95rem] text-[#dccbd2]">Um movimento AEON</span>
            </p>
            <h1 className="vz-title mt-5 md:mt-7">
              Chamadas <em>para Mais</em>
            </h1>
            <p className="mt-7 max-w-md text-[1.2rem] md:mt-10 leading-snug text-[#f8f1e8] md:text-[1.35rem]">
              O despertar de mulheres para tudo aquilo que Deus as chamou a viver.
            </p>
            <CtaLink product="12vozes" place="hero" className="vz-btn vz-btn-gold mt-8 w-full sm:w-auto">
              Quero me candidatar
            </CtaLink>
            <p className="vz-note mt-4 text-[#dccbd2]">12 participantes selecionadas. Processo de candidatura.</p>
          </div>
          <div className="md:col-span-6 lg:pl-6">
            <VoiceWave />
          </div>
        </div>
      </section>

      <section className="bg-[#1d0a17] text-[#f8f1e8]">
        <div className="wrap pb-20 md:pb-32">
          <p className="vz-title max-w-4xl border-t border-[#d8bd94]/30 pt-12 text-[clamp(1.6rem,1.2rem+1.9vw,2.9rem)] leading-[1.2] md:ml-auto md:pt-16">
            Existem mulheres que carregam mensagens que precisam ser compartilhadas. Em 2027, selecionaremos doze mulheres para uma jornada de
            desenvolvimento, escrita, posicionamento e ativação da sua voz.
          </p>
        </div>
      </section>

      {/* 02 · Identificação */}
      <section className="lg:grid lg:grid-cols-12">
        <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/11] lg:sticky lg:top-20 lg:col-span-5 lg:aspect-auto lg:h-[calc(100svh-5rem)]">
          <div className="absolute inset-0">
            <Image src={img("leitura")} alt="Mãos de uma mulher segurando um livro aberto, na penumbra" fill sizes="(min-width: 1024px) 42vw, 100vw" className="vz-drift object-cover" />
          </div>
        </div>
        <div className="px-5 py-20 md:px-12 md:py-32 lg:col-span-7 lg:px-20 lg:py-44">
          <h2 className="vz-title vz-h2 max-w-2xl text-[#2a1021]">
            Talvez exista uma mensagem em você que ainda não encontrou <em>sua voz.</em>
          </h2>
          <div className="mt-16 space-y-10 md:mt-28 md:space-y-16">
            {IDENTIFICATION.map((t, i) => (
              <p key={t} className={`vz-focus vz-title max-w-lg text-[clamp(1.6rem,1.2rem+1.6vw,2.5rem)] leading-[1.2] text-[#5c3a4d] ${["", "ml-8 md:ml-24", "ml-3 md:ml-10"][i]}`}>
                {t}
              </p>
            ))}
          </div>
          <p className="mt-16 max-w-xl text-[1.1rem] leading-relaxed md:mt-28">
            Uma mensagem que deseja compartilhar com outras mulheres, mas que talvez ainda não saiba como organizar, escrever ou comunicar.
          </p>
          <p className="mt-6 max-w-xl text-[1.1rem] leading-relaxed font-semibold text-[#2a1021]">
            E se essa for a oportunidade de começar a dar forma a tudo isso?
          </p>
        </div>
      </section>

      {/* 03 · O movimento: doze linhas se encontram em uma obra */}
      <section className="relative bg-[#2a1021] text-[#f8f1e8]">
        <div className="wrap relative pt-24 md:pt-36">
          <h2 className="vz-title mx-auto max-w-5xl text-center text-[clamp(2.7rem,1.4rem+6vw,7rem)] leading-[0.98]">
            Mais do que lançar livros, queremos <em className="text-[#d8bd94]">lançar vozes.</em>
          </h2>
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 text-[1.08rem] leading-relaxed text-[#eadde2] md:mt-20 md:grid-cols-2 md:gap-14">
            <p>O 12 Vozes nasceu para desenvolver mulheres que carregam mensagens relevantes para esta geração.</p>
            <p>
              Durante uma jornada de aproximadamente quatro meses, caminharemos juntas na construção de uma obra coletiva e no desenvolvimento da sua voz, da
              sua comunicação e do seu posicionamento.
            </p>
          </div>
        </div>
        <Strings className="mx-auto mt-6 h-[46svh] w-full max-w-5xl md:mt-10 md:h-[70svh]" />
        <div className="wrap grid items-end pb-24 md:grid-cols-12 md:pb-36">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden md:col-span-6 md:col-start-4 md:row-start-1 md:max-w-none">
            <Image src={img("obra-provisoria")} alt="Livro de capa lisa cor de ameixa, sem título, sobre uma base clara" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="relative z-10 -mt-16 mr-6 bg-[#f8f1e8] p-7 text-[#46323d] md:col-span-5 md:col-start-8 md:row-start-1 md:mt-0 md:mr-0 md:mb-16 md:p-10">
            <p className="text-[0.95rem]">A primeira expressão desse movimento</p>
            <h3 className="vz-title mt-2 text-[2.3rem] text-[#2a1021] md:text-[2.9rem]">Chamadas para Mais</h3>
            <p className="mt-4">Obra coletiva de doze autoras. Realização AEON Editora, primeira edição em 2027.</p>
            <p className="vz-note mt-5 border-t border-[#2a1021]/15 pt-4 text-[#6b584e]">A capa ainda está em criação. O volume da imagem é apenas uma representação.</p>
          </div>
        </div>
        <div className="wrap pb-24 md:pb-36">
          <p className="vz-title mx-auto max-w-3xl text-center text-[clamp(1.6rem,1.2rem+1.9vw,2.8rem)] leading-[1.22]">
            Não é apenas sobre escrever um capítulo. É sobre reconhecer aquilo que você carrega e encontrar novas formas de compartilhá-lo.
          </p>
        </div>
      </section>

      {/* 04 · A experiência */}
      <section className="bg-[#ebdfd1]">
        <div className="wrap py-24 md:py-36">
          <h2 className="vz-title vz-h2 max-w-3xl text-[#2a1021]">
            Uma jornada que vai <em>além das páginas.</em>
          </h2>
          <div className="mt-10 lg:mt-16">
            <Experience />
          </div>
          <CtaLink product="12vozes" place="experiencia" className="vz-btn vz-btn-plum mt-16 w-full sm:w-auto lg:mt-24">
            Quero me candidatar
          </CtaLink>
        </div>
      </section>

      {/* 05 · O Summit */}
      <section className="relative overflow-hidden bg-[#1a0b14] text-[#f8f1e8]">
        <div className="wrap relative z-10 pt-24 md:grid md:grid-cols-12 md:gap-8 md:pt-36">
          <h2 className="vz-title vz-h2 md:col-span-7">
            Um dia para celebrar o que construímos e <em>ampliar a sua voz.</em>
          </h2>
          <div className="mt-8 space-y-4 text-[1.05rem] leading-relaxed text-[#f0e4e8] md:col-span-4 md:col-start-9 md:mt-3">
            <p>Ao final da jornada, viveremos uma experiência presencial de formação, relacionamento e lançamento oficial do livro.</p>
            <p>Um encontro preparado para apresentar as autoras, suas mensagens e as possibilidades que nascem a partir dessa obra.</p>
            <p className="font-semibold text-[#d8bd94]">São Paulo, previsto para abril ou maio de 2027.</p>
          </div>
        </div>
        <div className="relative -mt-6 aspect-[4/5] md:-mt-40 md:aspect-[16/10]">
          <Image src={img("palco-celular")} alt="" fill sizes="(min-width: 768px) 1px, 100vw" className="object-cover md:hidden" />
          <Image src={img("palco")} alt="" fill sizes="(min-width: 768px) 100vw, 1px" className="hidden object-cover md:block" />
          <div aria-hidden className="vz-dim absolute inset-0 bg-[#14070f]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,#1a0b14_0%,rgba(26,11,20,0.7)_22%,rgba(26,11,20,0)_52%,rgba(26,11,20,0)_78%,rgba(26,11,20,0.85)_100%)]" />
          <p className="vz-note absolute inset-x-0 bottom-5">
            <span className="wrap block text-[#eadde2]">Imagem conceitual, criada como referência da experiência planejada. O evento ainda não aconteceu.</span>
          </p>
        </div>
      </section>

      {/* 06 · Para quem é */}
      <section>
        <div className="wrap py-24 md:py-40">
          <h2 className="vz-title vz-h2 max-w-4xl text-[#2a1021]">Para mulheres cristãs que carregam uma mensagem e desejam compartilhá-la.</h2>
          <div className="mt-14 gap-16 md:mt-24 lg:grid lg:grid-cols-12">
            <figure className="hidden lg:col-span-4 lg:block">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src="/images/autoras/zetty-solidade.webp" alt="Zetty Solidade sorrindo com o seu livro nas mãos" fill sizes="(min-width: 1024px) 30vw, 1px" className="object-cover object-[50%_35%]" />
              </div>
              <figcaption className="vz-note mt-3 text-[#6b584e]">Zetty Solidade, autora publicada pela AEON</figcaption>
            </figure>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="text-[1.05rem] font-semibold text-[#2a1021]">Mulheres que querem:</p>
              <ul className="mt-4">
                {WANTS.map((w) => (
                  <li key={w} className="reveal vz-title vz-fine border-b border-[#2a1021]/15 py-5 text-[clamp(1.35rem,1.1rem+1vw,1.95rem)] leading-[1.25] text-[#46323d]">
                    {w}
                  </li>
                ))}
              </ul>
              <p className="mt-10 max-w-lg text-[1.15rem] leading-relaxed text-[#2a1021]">
                Não é necessário possuir um livro pronto ou experiência anterior como escritora.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 07 · Candidatura */}
      <section className="relative overflow-hidden bg-[#1f0c18] text-[#f8f1e8]">
        <div className="relative h-[72svh] md:absolute md:inset-y-0 md:-left-[12%] md:h-auto md:w-[92%]">
          <Image src={img("microfones-celular")} alt="" fill sizes="(min-width: 768px) 1px, 100vw" className="object-cover md:hidden" />
          <Image src={img("microfones")} alt="" fill sizes="(min-width: 768px) 100vw, 1px" className="hidden object-cover object-left md:block" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,12,24,0)_55%,#1f0c18_100%)] md:bg-[linear-gradient(90deg,rgba(31,12,24,0)_42%,rgba(31,12,24,0.9)_70%,#1f0c18_96%)]" />
        </div>
        <div className="wrap relative pb-24 md:grid md:min-h-[100svh] md:grid-cols-12 md:items-center md:py-28">
          <div className="-mt-20 md:col-span-6 md:col-start-7 md:mt-0">
            <h2 className="vz-title vz-h2">
              Doze mulheres. Doze vozes. <em className="text-[#d8bd94]">Uma obra coletiva.</em>
            </h2>
            <div className="mt-8 space-y-4 text-[1.05rem] leading-relaxed text-[#f0e4e8]">
              <p>Queremos conhecer sua história, compreender sua mensagem e entender o que você deseja desenvolver.</p>
              <p>Se essa experiência faz sentido para o seu momento, envie sua candidatura.</p>
              <p>Nossa equipe avaliará cada perfil e entrará em contato com as mulheres selecionadas para apresentar o projeto e os próximos passos.</p>
            </div>
            <CtaLink product="12vozes" place="final" className="vz-btn vz-btn-gold mt-9 w-full sm:w-auto">
              Quero enviar minha candidatura
            </CtaLink>
            <p className="vz-note mt-5 max-w-md text-[#dccbd2]">A participação no programa é paga. O envio da candidatura não garante a seleção.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
