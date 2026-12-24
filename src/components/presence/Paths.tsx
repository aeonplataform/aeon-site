import Image from "next/image";
import { CtaLink } from "@/components/flow/CtaLink";

type Plan = {
  key: "estrategia" | "gestao";
  name: string;
  promise: string;
  who: string;
  image: string;
  alt: string;
  includes: string;
  items: string[];
  /** Quem faz o quê nesta modalidade. */
  role: string;
  cta: string;
};

/** Sem quantidades nem valores: volumes de produção e condições ficam na proposta comercial, depois do diagnóstico. */
const PLANS: Plan[] = [
  {
    key: "estrategia",
    name: "Estratégia",
    promise: "Inteligência estratégica para quem deseja comunicar com clareza, intencionalidade e direção.",
    who: "Para quem deseja contar com uma equipe pensando estrategicamente em sua comunicação, desenvolvendo seu posicionamento e direcionando sua produção de conteúdo.",
    image: "/images/move/estrategia-mesa.webp",
    alt: "Exemplo ilustrativo de documento de direção estratégica, calendário editorial e roteiro sobre uma mesa",
    includes: "O que desenvolvemos com você",
    items: [
      "Diagnóstico estratégico da presença digital",
      "Mapeamento da mensagem e do posicionamento",
      "Construção da narrativa e do tom de voz",
      "Inteligência de conteúdo e pesquisa de tendências",
      "Estruturação da linha editorial",
      "Planejamento estratégico de comunicação",
      "Desenvolvimento de pautas, roteiros e narrativas",
      "Copywriting estratégico",
      "Direcionamento criativo",
      "Consultoria e acompanhamento contínuo",
      "Análise de desempenho e direcionamento de melhorias",
      "Acesso à AEON IA, quando disponibilizada",
    ],
    role: "Nós desenvolvemos a estratégia. Você assume a execução da sua comunicação com clareza e direção.",
    cta: "Quero desenvolver minha estratégia",
  },
  {
    key: "gestao",
    name: "Gestão",
    promise: "Uma equipe estratégica e criativa desenvolvendo sua presença digital com você.",
    who: "Para quem deseja ir além do direcionamento estratégico e contar com uma equipe especializada na materialização da sua comunicação.",
    image: "/images/move/gestao.webp",
    alt: "Exemplo ilustrativo de perfil organizado no celular e materiais de comunicação com a mesma direção visual",
    includes: "Inclui toda a experiência do Move Estratégia, além de",
    items: [
      "Gestão estratégica da comunicação",
      "Direção criativa personalizada",
      "Produção e desenvolvimento de conteúdos",
      "Design e desenvolvimento de materiais digitais",
      "Criação de carrosséis, artes e materiais de comunicação",
      "Curadoria e organização visual do perfil",
      "Desenvolvimento da comunicação de campanhas",
      "Assessoria estratégica de presença digital",
      "Acompanhamento da produção criativa",
      "Análise, otimização e evolução contínua",
    ],
    role: "Você se concentra naquilo que faz de melhor. Nossa equipe transforma sua mensagem em uma comunicação estratégica, consistente e profissional.",
    cta: "Quero uma equipe cuidando da minha comunicação",
  },
];

/** O que muda entre as duas, em uma olhada. O segundo valor diz se a Estratégia também inclui. */
const COMPARE: [string, boolean][] = [
  ["Inteligência estratégica", true],
  ["Posicionamento e comunicação", true],
  ["Consultoria e assessoria", true],
  ["Planejamento de conteúdo", true],
  ["Direção criativa", true],
  ["Produção visual pela AEON", false],
  ["Execução criativa pela AEON", false],
];

function Mark({ on }: { on: boolean }) {
  return (
    <>
      <svg aria-hidden viewBox="0 0 24 24" className={on ? "is-yes" : "is-no"}>
        <path d={on ? "M4.5 12.5l5 5 10-11" : "M7 12h10"} />
      </svg>
      <span className="sr-only">{on ? "Inclui" : "Não inclui"}</span>
    </>
  );
}

/** As duas modalidades, com tudo à vista e sem valores: condições comerciais ficam na proposta. */
export function Paths({ talk }: { talk: React.ReactNode }) {
  return (
    <section id="modalidades" className="pr-paths" aria-labelledby="presence-modalidades">
      <div className="wrap">
        <div className="reveal pr-paths-head">
          <h2 id="presence-modalidades" className="display h-section">
            Escolha como deseja desenvolver sua <em>presença digital.</em>
          </h2>
          <p>Duas formas de trabalhar com a nossa equipe, de acordo com o que você precisa neste momento.</p>
        </div>

        <div className="pr-plans">
          {PLANS.map((p) => (
            <article key={p.key} className={`pr-plan is-${p.key}`} aria-labelledby={`plano-${p.key}`}>
              <Image src={p.image} alt={p.alt} width={1600} height={1040} sizes="(min-width: 960px) 600px, 100vw" className="pr-plan-img" />
              <header>
                <h3 id={`plano-${p.key}`} className="display">
                  <small>AEON Move</small> {p.name}
                </h3>
                <p className="serif">{p.promise}</p>
                <p>{p.who}</p>
              </header>
              <div className="pr-plan-in">
                <h4>{p.includes}:</h4>
                <ul className="pr-plan-list">
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
              <footer>
                <p>{p.role}</p>
                <CtaLink product="presence" interest={p.key} place={`modalidade_${p.key}`} className={`btn ${p.key === "gestao" ? "btn-light" : "btn-primary"}`}>
                  {p.cta}
                </CtaLink>
              </footer>
            </article>
          ))}
        </div>

        <div className="pr-compare">
          <p className="serif">
            Na Estratégia, somos a inteligência por trás da comunicação. Na Gestão, somos a inteligência <em>e a equipe que dá forma a ela.</em>
          </p>
          <table>
            <caption className="sr-only">Comparação entre Move Estratégia e Move Gestão</caption>
            <thead>
              <tr>
                <td />
                <th scope="col">
                  <small>Move</small> Estratégia
                </th>
                <th scope="col">
                  <small>Move</small> Gestão
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([name, both]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>
                    <Mark on={both} />
                  </td>
                  <td>
                    <Mark on />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pr-talk">
          <p>
            <strong>Ficou em dúvida entre as duas?</strong> Converse diretamente com a nossa equipe.
          </p>
          {talk}
        </div>

        <div className="pr-plans-note">
          <p className="serif">
            Acompanhamento contínuo com <em>ciclo inicial de três meses.</em>
          </p>
          <p>
            Serviços de edição audiovisual, agendamento, publicação e operação de mídias sociais poderão ser incorporados conforme a
            necessidade de cada cliente.
          </p>
          <p className="pr-plans-fine">As imagens são composições ilustrativas criadas pela AEON.</p>
        </div>
      </div>
    </section>
  );
}
