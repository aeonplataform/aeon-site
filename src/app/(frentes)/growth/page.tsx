import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaLink } from "@/components/flow/CtaLink";
import { HeroScene } from "@/components/growth/HeroScene";
import { Passage } from "@/components/growth/Passage";
import { Possibilities } from "@/components/growth/Possibilities";
import "./growth.css";

export const revalidate = 3600;

const TITLE = "AEON Growth: consultoria estratégica de expansão";
const DESCRIPTION =
  "Acompanhamento individual para líderes, especialistas e empreendedores que querem transformar conhecimento e visão em projetos estruturados.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/growth" },
  openGraph: { type: "website", locale: "pt_BR", siteName: "AEON", url: "/growth", title: TITLE, description: DESCRIPTION, images: [{ url: "/images/growth/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/growth/og.jpg"] },
};

const CTA = "Solicitar minha análise estratégica";

const STEPS = [
  { title: "Diagnóstico", text: "Compreendemos o que você já construiu, seus desafios e sua visão." },
  { title: "Arquitetura", text: "Identificamos oportunidades e organizamos suas prioridades." },
  { title: "Desenvolvimento", text: "Estruturamos os projetos, produtos e metodologias definidos." },
  { title: "Implementação", text: "Construímos os materiais estratégicos e acompanhamos os próximos passos." },
  { title: "Expansão", text: "Avaliamos os resultados e direcionamos novas oportunidades." },
];

const DELIVERABLES = [
  "Diagnóstico aprofundado",
  "Mapa de expansão",
  "Arquitetura de projetos e produtos",
  "Desenvolvimento de metodologias",
  "Estruturação de ofertas",
  "Estratégia de implementação",
  "Planejamento comercial",
  "Painel de acompanhamento",
  "Suporte estratégico",
  "Acesso à AEON IA durante a contratação, quando disponibilizada",
];

export default function GrowthPage() {
  return (
    <div className="gr">
      <section className="gr-hero">
        <HeroScene />
        <div className="wrap gr-hero-in">
          <p className="rise eyebrow gr-eyebrow">AEON Growth · Consultoria estratégica de expansão</p>
          <h1 className="rise display gr-h1">
            Existe muito mais que você pode construir a partir <em>daquilo que carrega.</em>
          </h1>
          <div className="rise rise-delay gr-hero-text">
            <p>
              Talvez você tenha conhecimento, uma mensagem, experiência e uma visão. Mas ainda não tenha conseguido organizar tudo isso
              em projetos estruturados.
            </p>
            <p>
              Nós ajudamos você a enxergar essas possibilidades, definir prioridades e construir os caminhos necessários para
              materializar sua visão.
            </p>
          </div>
          <CtaLink product="growth" place="hero" className="rise rise-delay btn btn-primary gr-cta">
            {CTA}
          </CtaLink>
        </div>
      </section>

      <section className="gr-ideas">
        <div className="wrap gr-ideas-in">
          <h2 className="reveal display gr-h2">
            Quantos projetos ainda existem apenas nas <em>suas ideias?</em>
          </h2>
          <div className="gr-ideas-text">
            <p className="reveal">
              Talvez você já ensine, lidere, ministre ou acompanhe pessoas, mas nunca tenha organizado seu conhecimento em uma
              metodologia própria.
            </p>
            <p className="reveal">
              Talvez deseje criar uma mentoria, desenvolver um curso, iniciar um movimento ou expandir um projeto que já existe.
            </p>
            <p className="reveal">
              Mas não consegue definir por onde começar, o que priorizar ou como transformar sua visão em algo concreto.
            </p>
          </div>
          <p className="reveal gr-ideas-close">
            Ter muitas ideias sem uma estrutura pode fazer você investir energia em várias direções sem avançar com profundidade em
            nenhuma delas.
          </p>
        </div>
      </section>

      <Passage />

      <section className="gr-turn">
        <div className="wrap gr-turn-in">
          <p className="reveal display gr-turn-lead">
            O Growth é um acompanhamento estratégico personalizado para ajudar você a desenvolver seus projetos com clareza,
            intencionalidade e estrutura.
          </p>
          <div className="reveal gr-turn-side">
            <p>
              Não queremos apenas apresentar ideias. Queremos ajudar você a organizar, desenvolver e implementar aquilo que faz sentido
              para o seu momento.
            </p>
            <p className="gr-turn-note">
              Procura apoio para comunicar o que já faz? Esse é o trabalho do{" "}
              <Link href="/presence" className="gr-link">
                AEON Presence
              </Link>
              . O Growth cuida daquilo que será construído.
            </p>
          </div>
        </div>
      </section>

      <section className="gr-open">
        <div className="wrap">
          <div className="reveal gr-open-head">
            <h2 className="display gr-h2">
              O que pode nascer do que você <em>já carrega.</em>
            </h2>
            <p>São possibilidades, não uma lista de entregas. A análise mostra qual delas faz sentido agora.</p>
          </div>
          <Possibilities />
          <div className="gr-open-cta">
            <CtaLink product="growth" place="possibilidades" className="btn btn-primary gr-cta">
              {CTA}
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="gr-how">
        <div className="wrap">
          <h2 className="reveal display gr-h2">
            Uma jornada construída para a <em>sua realidade.</em>
          </h2>
          <ol className="gr-stairs">
            {STEPS.map((s, i) => (
              <li key={s.title} className="reveal" style={{ "--i": i } as React.CSSProperties}>
                <div className="gr-stair-text">
                  <span className="gr-stair-n">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <span aria-hidden className="gr-stair-block" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="gr-plan">
        <div className="wrap gr-plan-in">
          <div className="reveal gr-plan-head">
            <h2 className="display gr-h2">
              Seis meses de construção, <em>lado a lado.</em>
            </h2>
            <p>Consultoria estratégica individual, com possibilidade de renovação por novos ciclos.</p>
          </div>

          <div className="reveal gr-sheet">
            <div className="gr-cycles" role="img" aria-label="Linha do tempo de seis meses, dividida em dois ciclos de três meses. Há dois encontros por mês e um projeto prioritário em cada ciclo.">
              {[1, 2].map((c) => (
                <div key={c} className="gr-cycle">
                  <p className="gr-cycle-name">{c}º ciclo</p>
                  <p className="gr-cycle-focus">Um projeto prioritário</p>
                  <div className="gr-months">
                    {[1, 2, 3].map((m) => (
                      <span key={m}>
                        <i />
                        <i />
                        <b>Mês {(c - 1) * 3 + m}</b>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              <p className="gr-legend">
                <i /> Encontro estratégico: dois por mês
              </p>
            </div>
            <ul className="gr-list">
              {DELIVERABLES.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="reveal gr-terms">
            <p className="gr-terms-main">
              Este é um acompanhamento estratégico pago. Você recebe a proposta completa depois da análise, quando já sabemos o que faz
              sentido construir.
            </p>
            <p>
              Produção de conteúdo, branding completo, publicação editorial, sites e execução técnica não fazem parte da consultoria. Se
              o seu projeto precisar deles, são contratados separadamente.
            </p>
            <CtaLink product="growth" place="acompanhamento" className="btn btn-primary gr-cta">
              {CTA}
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="gr-end">
        <div className="wrap gr-end-in">
          <figure className="reveal gr-arch">
            <Image src="/images/larissa-juliana.webp" alt="Larissa Juliana, fundadora da AEON" fill sizes="(min-width: 900px) 34vw, 78vw" />
          </figure>
          <div className="reveal gr-end-text">
            <h2 className="display gr-h2">
              Vamos olhar juntos para aquilo que você <em>ainda pode construir?</em>
            </h2>
            <p>
              Antes de desenvolver qualquer proposta, queremos conhecer sua história, compreender sua visão e identificar os caminhos mais
              relevantes para seu momento.
            </p>
            <CtaLink product="growth" place="final" className="btn btn-light gr-cta">
              {CTA}
            </CtaLink>
          </div>
        </div>
      </section>
    </div>
  );
}
