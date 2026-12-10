import Image from "next/image";
import { CoauthorForm } from "@/components/forms/CoauthorForm";
import { TrackedLink } from "@/components/site/TrackedLink";
import { SectionLabel } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import type { Coauthorship, Settings } from "@/lib/types";

const IDENTIFICATION = [
  "Deseja escrever, mas ainda não sabe por onde começar.",
  "Tem histórias e experiências que gostaria de compartilhar.",
  "Sonha em participar de uma publicação.",
  "Deseja desenvolver sua voz como escritora.",
  "Carrega conhecimentos e mensagens que podem contribuir com outras pessoas.",
];

const MEANING = [
  ["Sua mensagem, desenvolvida", "Um processo para encontrar o que você tem a dizer e dar a isso forma de capítulo."],
  ["Uma obra coletiva", "Sua voz ao lado de outras mulheres, em torno de um propósito editorial comum."],
  ["Orientação editorial", "Acompanhamento da equipe AEON para que o texto ganhe clareza, ritmo e profundidade."],
  ["Identidade como escritora", "A experiência de se reconhecer autora e de assumir a própria voz."],
  ["Experiência de publicação", "Viver por dentro o caminho de uma obra, da página em branco ao livro."],
  ["Conexão com outras autoras", "Um encontro com mulheres que também decidiram dar forma às suas mensagens."],
];

const STEPS = [
  "Manifestação de interesse",
  "Apresentação do projeto",
  "Confirmação da participação",
  "Desenvolvimento do capítulo",
  "Produção editorial",
  "Publicação e lançamento",
];

export function CoauthorshipLanding({ project, settings }: { project: Coauthorship; settings: Settings }) {
  const accent = project.accent_color || undefined;
  const confirmed = project.included.filter((i) => i.confirmed && i.text.trim());
  const presentation = [
    ["Nome do livro", project.book_title],
    ["Tema central", project.theme],
    ["Propósito da obra", project.purpose],
    ["Público leitor", project.audience],
    ["Visão editorial", project.editorial_vision],
    ["Número de coautoras", project.coauthor_count ? String(project.coauthor_count) : null],
    ["Previsão de lançamento", project.launch_forecast],
  ].filter(([, v]) => v) as [string, string][];
  const investment = [
    ["Investimento", project.price_full],
    ["Condições de pagamento", project.payment_terms],
    ["Parcelamento", project.installments],
    ["Vagas", project.spots],
    ["Inscrições até", project.registration_deadline],
  ].filter(([, v]) => v) as [string, string][];
  const showInvestment = project.show_investment && (investment.length > 0 || project.payment_url);
  const waMessage = settings.wa_msg_coautoria;

  return (
    <div style={accent ? ({ "--color-blue": accent } as React.CSSProperties) : undefined}>
      {/* Primeira dobra */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <div className="grid lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-12">
          <div className="rise flex flex-col justify-center px-5 pt-14 pb-16 md:px-12 lg:col-span-7 lg:py-24 xl:pl-[max(3rem,calc((100vw_-_1240px)/2))]">
            <p className="eyebrow text-pale">
              AEON · Coautoria{project.launch_forecast ? ` · ${project.launch_forecast}` : ""}
            </p>
            {project.book_title && <p className="display mt-6 text-[1.4rem] text-sand italic md:text-3xl">{project.book_title}</p>}
            <h1 className="display h-hero mt-6 text-cream">{project.hero_title || "Sua história pode fazer parte de um legado maior."}</h1>
            {project.hero_subtitle && <p className="mt-8 max-w-xl text-lg text-cream/80">{project.hero_subtitle}</p>}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#inscricao" className="btn btn-light">
                Quero ser coautora
              </a>
              <WhatsAppLink number={settings.whatsapp} message={waMessage} origin="coautoria_hero" className="btn btn-ghost-light">
                Tirar dúvidas no WhatsApp
              </WhatsAppLink>
            </div>
          </div>
          <div className="relative min-h-[380px] lg:col-span-5">
            <Image
              src={project.cover_url || "/images/marca/ondas-recorte.webp"}
              alt={project.cover_url ? `Capa do livro ${project.book_title ?? "de coautoria"}` : ""}
              fill
              priority
              sizes="(min-width:1024px) 42vw, 100vw"
              className={project.cover_url ? "object-contain p-10 md:p-16" : "object-cover"}
            />
          </div>
        </div>
      </section>

      {/* Identificação */}
      <section className="paper">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <SectionLabel>Para você que</SectionLabel>
            <h2 className="display h-section mt-8">Talvez esta obra também seja sua.</h2>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {IDENTIFICATION.map((t) => (
              <li key={t} className="reveal border-b border-line py-6 first:pt-0">
                <p className="display text-[1.32rem] leading-snug md:text-[1.63rem]">{t}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Apresentação da obra */}
      <section className="bg-cream">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <SectionLabel>A obra</SectionLabel>
            <h2 className="display h-section mt-8">Uma nova obra. Muitas vozes. Um legado em comum.</h2>
            {project.description && <p className="lead mt-8">{project.description}</p>}
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {presentation.length > 0 && (
              <dl className="border-t border-ink/15">
                {presentation.map(([k, v]) => (
                  <div key={k} className="reveal grid gap-2 border-b border-ink/15 py-6 md:grid-cols-3 md:gap-6">
                    <dt className="eyebrow text-[0.65rem]">{k}</dt>
                    <dd className="whitespace-pre-line text-text md:col-span-2">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {project.schedule.length > 0 && (
              <div className="reveal mt-12">
                <p className="eyebrow">Cronograma</p>
                <ol className="mt-5 space-y-4">
                  {project.schedule.map((s, i) => (
                    <li key={i} className="flex gap-6 border-l border-blue/40 pl-5">
                      <span className="w-32 shrink-0 text-sm text-blue">{s.date}</span>
                      <span>{s.label}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* O que significa participar */}
      <section>
        <div className="wrap py-24 md:py-32">
          <div className="reveal max-w-3xl">
            <SectionLabel>A experiência</SectionLabel>
            <h2 className="display h-section mt-8">O que significa participar.</h2>
          </div>
          <dl className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {MEANING.map(([t, d], i) => (
              <div key={t} className="reveal border-t border-ink/15 pt-6">
                <dt className="display text-[1.5rem] leading-tight">
                  <span className="mr-3 font-sans text-xs tracking-[0.2em] text-blue">0{i + 1}</span>
                  {t}
                </dt>
                <dd className="mt-3 text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* O que está incluído: somente entregas confirmadas */}
      {confirmed.length > 0 && (
        <section className="bg-sand-light/60">
          <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12">
            <div className="reveal lg:col-span-5">
              <SectionLabel>Entregas</SectionLabel>
              <h2 className="display h-section mt-8">O que está incluído.</h2>
            </div>
            <ul className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:col-span-7">
              {confirmed.map((i) => (
                <li key={i.text} className="reveal bg-paper p-6">
                  <p className="display text-[1.23rem]">{i.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Como funciona */}
      <section className="bg-ink text-cream">
        <div className="wrap py-24 md:py-32">
          <SectionLabel light>Como funciona</SectionLabel>
          <h2 className="display h-section mt-8 text-cream">Uma jornada clara, do interesse ao lançamento.</h2>
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
            {STEPS.map((s, i) => (
              <li key={s} className="reveal border-t border-cream/25 pt-5">
                <span className="display text-[2rem] text-pale italic">{i + 1}</span>
                <p className="mt-3 text-cream">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Investimento */}
      <section className="paper">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <SectionLabel>Investimento</SectionLabel>
            <h2 className="display h-section mt-8">{showInvestment ? "Condições de participação." : "Receba as condições em primeira mão."}</h2>
            {!showInvestment && (
              <p className="lead mt-8">
                As condições de participação serão apresentadas às interessadas. Manifeste seu interesse e nossa equipe entrará em
                contato com todas as informações.
              </p>
            )}
          </div>
          <div className="reveal lg:col-span-6 lg:col-start-7">
            {showInvestment ? (
              <div className="border border-ink/15 bg-cream p-8 md:p-12">
                <dl className="space-y-6">
                  {investment.map(([k, v]) => (
                    <div key={k}>
                      <dt className="eyebrow text-[0.65rem]">{k}</dt>
                      <dd className={`mt-2 ${k === "Investimento" ? "display text-[2.29rem] leading-none text-ink" : "text-text"}`}>{v}</dd>
                    </div>
                  ))}
                </dl>
                {project.contract_terms && <p className="mt-8 border-t border-ink/10 pt-6 text-sm whitespace-pre-line text-muted">{project.contract_terms}</p>}
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  {project.payment_url && project.registrations_open && (
                    <TrackedLink href={project.payment_url} external event="payment_click" params={{ project: project.slug }} className="btn btn-primary">
                      Garantir minha participação
                    </TrackedLink>
                  )}
                  <a href="#inscricao" className={project.payment_url ? "btn btn-ghost" : "btn btn-primary"}>
                    Quero fazer parte desta obra
                  </a>
                </div>
              </div>
            ) : (
              <a href="#inscricao" className="btn btn-primary">
                Manifestar meu interesse
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Formulário */}
      <section id="inscricao" className="scroll-mt-20 bg-cream">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Inscrição</SectionLabel>
            <h2 className="display mt-8 text-[2.29rem] leading-tight md:text-[2.82rem]">
              {project.registrations_open ? "Quero ser coautora." : "Inscrições encerradas."}
            </h2>
            <p className="mt-6 text-muted">
              {project.registrations_open
                ? "Preencha seus dados. Depois do envio, nossa equipe entra em contato para apresentar o projeto e tirar suas dúvidas."
                : "As inscrições para esta obra estão encerradas. Fale conosco para saber dos próximos projetos de coautoria."}
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {project.registrations_open ? (
              <CoauthorForm projectId={project.id} whatsapp={settings.whatsapp} waMessage={waMessage} />
            ) : (
              <WhatsAppLink number={settings.whatsapp} message={waMessage} origin="coautoria_encerrada" className="btn btn-primary">
                Quero saber dos próximos projetos
              </WhatsAppLink>
            )}
          </div>
        </div>
      </section>

      {/* Encerramento */}
      <section className="relative overflow-hidden bg-deep text-cream">
        <Image src="/images/marca/waves.webp" alt="" fill sizes="100vw" className="object-cover opacity-20 mix-blend-luminosity" />
        <div className="wrap relative py-24 text-center md:py-36">
          <h2 className="display h-section mx-auto max-w-4xl text-cream">
            Toda grande obra começa quando alguém decide dar forma à sua mensagem.
          </h2>
          <a href="#inscricao" className="btn btn-light mt-12">
            Quero fazer parte desta obra
          </a>
        </div>
      </section>
    </div>
  );
}
