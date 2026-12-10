import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublishForm } from "@/components/forms/PublishForm";
import { FaqList, SectionLabel } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { FAQ, FRAGMENTS, METHOD } from "@/lib/content";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Comece seu projeto",
  description:
    "Você não precisa chegar com um livro pronto. Conte o que você carrega: ministrações, esboços, estudos, anotações ou uma mensagem que ainda não sabe definir.",
  alternates: { canonical: "/publique" },
};

export default async function Publique({ searchParams }: { searchParams: Promise<{ estacao?: string }> }) {
  const [s, { estacao }] = await Promise.all([getSettings(), searchParams]);
  const faq = (s.faq.length ? s.faq : FAQ).slice(0, 5);
  return (
    <>
      <section className="paper overflow-hidden border-b border-line">
        <div className="wrap grid gap-12 pt-10 pb-20 md:pt-20 lg:grid-cols-12 lg:pb-28">
          <div className="rise lg:col-span-7">
            <SectionLabel>Comece seu projeto</SectionLabel>
            <h1 className="display h-hero mt-7">
              Sua obra começa <em>antes</em> da primeira página.
            </h1>
            <p className="lead mt-8 max-w-xl">
              Não somos uma editora tradicional. Você pode chegar com o que tem, mesmo que ainda esteja espalhado ou sem nome. A
              gente escuta, organiza e caminha com você até a mensagem ganhar forma.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#formulario" className="btn btn-primary">
                Quero desenvolver meu livro
              </a>
              <WhatsAppLink number={s.whatsapp} message={s.wa_msg_publicacao} origin="publique_hero" className="btn btn-ghost">
                Vamos conversar pelo WhatsApp
              </WhatsAppLink>
            </div>
          </div>
          <div className="rise rise-delay relative hidden aspect-[4/5] overflow-hidden lg:col-span-4 lg:col-start-9 lg:block">
            <Image src="/images/marca/leveza.webp" alt="" fill priority sizes="30vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-sand-light">
        <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <SectionLabel>O que você pode trazer</SectionLabel>
            <h2 className="display h-section mt-8">
              Tudo isso já é <em>ponto de partida.</em>
            </h2>
            <p className="mt-6 text-muted">
              Não sabe em que momento está?{" "}
              <Link href="/#estacao" className="link-line text-ink">
                Descubra em qual estação está a sua mensagem
              </Link>
              .
            </p>
          </div>
          <ul className="reveal flex flex-wrap content-start gap-3 lg:col-span-7">
            {FRAGMENTS.map((f) => (
              <li key={f} className="serif rounded-full border border-ink/20 bg-paper px-5 py-2.5 text-[1.1rem] text-ink">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="paper">
        <div className="wrap py-20 md:py-28">
          <SectionLabel>O caminho</SectionLabel>
          <h2 className="display h-section mt-8 max-w-3xl">
            Cinco movimentos, do céu à <em>terra.</em>
          </h2>
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {METHOD.map((m) => (
              <li key={m.n} className="reveal border-t-2 pt-5" style={{ borderColor: m.tone }}>
                <span className="text-xs tracking-[0.2em] text-blue">
                  {m.n} · {m.element}
                </span>
                <h3 className="display mt-3 text-[1.4rem] leading-tight">{m.name}</h3>
                <p className="mt-2 text-sm text-muted">{m.lead}</p>
              </li>
            ))}
          </ol>
          <Link href="/metodo" className="link-line mt-12 inline-block text-sm tracking-[0.12em] text-ink uppercase">
            Conhecer o Método AEON
          </Link>
        </div>
      </section>

      <section id="formulario" className="bg-cream scroll-mt-20 border-t border-line">
        <div className="wrap grid gap-14 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionLabel>Sua mensagem</SectionLabel>
              <h2 className="display mt-8 text-[2.29rem] leading-tight md:text-[2.82rem]">Conte o que você carrega.</h2>
              <p className="mt-6 text-muted">
                Leva poucos minutos. Com essas respostas a nossa equipe entende o seu momento e prepara a primeira conversa.
              </p>
              <p className="mt-4 text-sm text-muted">Não precisa enviar nenhum texto agora.</p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <PublishForm whatsapp={s.whatsapp} waMessage={s.wa_msg_publicacao} station={estacao} />
          </div>
        </div>
      </section>

      <section className="paper border-t border-line">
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
