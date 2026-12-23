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
  /** Entregáveis com quantidade definida. */
  counted: [string, string, string?][];
  items: string[];
  note?: string;
  cta: string;
};

const PLANS: Plan[] = [
  {
    key: "estrategia",
    name: "Estratégia",
    promise: "Tenha uma equipe pensando estrategicamente na sua comunicação.",
    who: "Para quem deseja receber direcionamento, planejamento e acompanhamento para produzir seus conteúdos com clareza e intencionalidade.",
    image: "/images/move/estrategia.webp",
    alt: "Exemplo ilustrativo de documento de direção estratégica, calendário editorial com 12 pautas e roteiro de Reels sobre uma mesa",
    includes: "O que está incluso",
    counted: [
      ["12", "pautas estratégicas"],
      ["4", "roteiros de Reels", "incluídos nas 12 pautas"],
      ["1", "consultoria estratégica mensal"],
    ],
    items: [
      "Diagnóstico estratégico de perfil",
      "Construção do posicionamento",
      "Definição de público, narrativa e tom de voz",
      "Estruturação da linha editorial",
      "Planejamento mensal",
      "Textos e legendas",
      "Pesquisa de tendências e referências",
      "Direcionamento para criação de conteúdo",
      "Análise de desempenho",
      "Suporte estratégico",
      "Acesso à AEON IA, quando a ferramenta for disponibilizada",
    ],
    note: "Nesta modalidade, a AEON desenvolve a estratégia e os direcionamentos, enquanto o cliente ou sua equipe realiza a execução criativa e as publicações.",
    cta: "Quero desenvolver minha estratégia",
  },
  {
    key: "gestao",
    name: "Gestão",
    promise: "Você traz sua mensagem. Nossa equipe cuida da estratégia e da criação.",
    who: "Para quem deseja contar com uma equipe estratégica e criativa responsável pelo desenvolvimento dos seus materiais de comunicação.",
    image: "/images/move/gestao.webp",
    alt: "Exemplo ilustrativo de perfil organizado no celular, carrossel, post, capas de Reels e templates de stories",
    includes: "Inclui tudo do Move Estratégia, mais",
    counted: [
      ["4", "carrosséis mensais"],
      ["4", "posts estáticos mensais"],
      ["4", "capas de Reels"],
      ["6", "templates de stories"],
    ],
    items: [
      "Direção criativa personalizada",
      "Artes iniciais para destaques",
      "Organização visual do perfil",
      "Produção criativa dos conteúdos planejados",
    ],
    cta: "Quero uma equipe cuidando da minha comunicação",
  },
];

/** As duas modalidades, com tudo à vista e sem valores: condições comerciais ficam na proposta. */
export function Paths() {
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
                <ul className="pr-plan-count">
                  {p.counted.map(([n, what, extra]) => (
                    <li key={what}>
                      <b>{n}</b>{" "}
                      <span>
                        {what}
                        {extra && <small>, {extra}</small>}
                      </span>
                    </li>
                  ))}
                </ul>
                <ul className="pr-plan-list">
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
              <footer>
                {p.note && <p>{p.note}</p>}
                <CtaLink product="presence" interest={p.key} place={`modalidade_${p.key}`} className={`btn ${p.key === "gestao" ? "btn-light" : "btn-primary"}`}>
                  {p.cta}
                </CtaLink>
              </footer>
            </article>
          ))}
        </div>

        <div className="pr-plans-note">
          <p className="serif">
            Acompanhamento contínuo com <em>ciclo inicial de três meses.</em>
          </p>
          <p>
            Edição de vídeos, agendamento, publicação e operação de social media podem ser incluídos de acordo com a necessidade do
            cliente.
          </p>
          <p className="pr-plans-fine">As imagens são composições ilustrativas criadas pela AEON.</p>
        </div>
      </div>
    </section>
  );
}
