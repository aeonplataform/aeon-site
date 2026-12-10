import type { Metadata } from "next";
import Image from "next/image";
import { PublishForm } from "@/components/forms/PublishForm";
import { FaqList, SectionLabel } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { FAQ, JOURNEY, MOMENTS } from "@/lib/content";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Publique seu livro",
  description:
    "Quer publicar um livro? A AEON acompanha autoras do primeiro esboço à publicação, inclusive quem ainda não começou a escrever. Conte sobre o seu projeto.",
  alternates: { canonical: "/publique" },
};

export default async function Publique() {
  const s = await getSettings();
  const faq = (s.faq.length ? s.faq : FAQ).slice(0, 5);
  return (
    <>
      <section className="paper overflow-hidden border-b border-line">
        <div className="wrap grid gap-12 pt-10 pb-20 md:pt-20 lg:grid-cols-12 lg:pb-28">
          <div className="rise lg:col-span-7">
            <SectionLabel>Publique conosco</SectionLabel>
            <h1 className="display h-hero mt-7">
              Seu livro começa <em className="italic text-blue">antes</em> da primeira página.
            </h1>
            <p className="lead mt-8 max-w-xl">
              Você não precisa ter um original pronto. Se existe uma mensagem, uma história ou um conhecimento que você deseja
              transformar em obra, começamos daqui.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#formulario" className="btn btn-primary">
                Contar sobre o meu projeto
              </a>
              <WhatsAppLink number={s.whatsapp} message={s.wa_msg_publicacao} origin="publique_hero" className="btn btn-ghost">
                Falar pelo WhatsApp
              </WhatsAppLink>
            </div>
          </div>
          <div className="rise rise-delay relative hidden aspect-[4/5] overflow-hidden lg:col-span-4 lg:col-start-9 lg:block">
            <Image src="/images/marca/writer.webp" alt="Mulher escrevendo no notebook" fill priority sizes="30vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section>
        <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <SectionLabel>Em qualquer estágio</SectionLabel>
            <h2 className="display h-section mt-8">Onde você está agora?</h2>
            <p className="mt-6 text-muted">
              Cada projeto chega em um momento diferente. Por isso, o acompanhamento é desenhado a partir do seu ponto de partida.
            </p>
          </div>
          <ul className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-7">
            {MOMENTS.map((m) => (
              <li key={m} className="reveal bg-paper p-6 sm:odd:last:col-span-2 md:p-7">
                <p className="display text-[1.19rem] leading-snug">{m}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream">
        <div className="wrap py-20 md:py-28">
          <SectionLabel>O caminho</SectionLabel>
          <h2 className="display h-section mt-8 max-w-3xl">Da mensagem ao legado, com acompanhamento em cada etapa.</h2>
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
            {JOURNEY.map((j) => (
              <li key={j.n} className="reveal border-t border-ink/20 pt-5">
                <span className="text-xs tracking-[0.2em] text-blue">{j.n}</span>
                <h3 className="display mt-3 text-[1.19rem] leading-tight">{j.title}</h3>
                <p className="mt-2 text-sm text-muted">{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="formulario" className="paper scroll-mt-20">
        <div className="wrap grid gap-14 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionLabel>Seu projeto</SectionLabel>
              <h2 className="display mt-8 text-[2.29rem] leading-tight md:text-[2.82rem]">Conte para nós o que você carrega.</h2>
              <p className="mt-6 text-muted">
                Leva poucos minutos. Com essas informações, nossa equipe entende o seu momento e prepara uma conversa sob medida.
              </p>
              <p className="mt-4 text-sm text-muted">Não é necessário enviar o texto do livro.</p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <PublishForm whatsapp={s.whatsapp} waMessage={s.wa_msg_publicacao} />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Dúvidas</SectionLabel>
            <h2 className="display mt-8 text-[2.11rem] leading-tight">Perguntas frequentes</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FaqList items={faq} />
          </div>
        </div>
      </section>
    </>
  );
}
