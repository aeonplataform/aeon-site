import { CtaLink } from "@/components/flow/CtaLink";

const STRATEGY = [
  {
    t: "No começo",
    items: ["Diagnóstico de posicionamento", "Mapa da mensagem", "Definição de público", "Narrativa e tom de voz", "Linha editorial", "Direcionamento de bio e destaques"],
  },
  {
    t: "Todo mês",
    items: [
      "Planejamento mensal",
      "Doze pautas mensais",
      "Quatro roteiros de Reels, incluídos nas doze pautas",
      "Textos e legendas dos conteúdos planejados",
      "Análise de referências e tendências",
      "Direção para gravação de vídeos",
    ],
  },
  {
    t: "Ao seu lado",
    items: [
      "Uma reunião estratégica mensal",
      "Análise mensal de desempenho",
      "Suporte por WhatsApp em horário comercial",
      "Acesso à ferramenta AEON IA durante a contratação, quando disponibilizada",
    ],
  },
];

const MANAGEMENT = [
  "Quatro carrosséis mensais, com até oito páginas cada",
  "Quatro posts estáticos mensais",
  "Quatro capas de Reels",
  "Seis templates de stories",
  "Artes iniciais para destaques do Instagram",
  "Direção visual mensal",
  "Produção criativa dos conteúdos planejados",
];

const WHO: [string, string, string][] = [
  ["Estratégia, pautas e roteiros", "AEON", "AEON"],
  ["Textos e legendas", "AEON", "AEON"],
  ["Artes e carrosséis", "Você ou sua equipe", "AEON"],
  ["Gravação dos vídeos", "Você ou sua equipe", "Você"],
  ["Edição, agendamento e publicação", "Você ou sua equipe", "Você, ou AEON como adicional"],
];

export function Plans() {
  return (
    <section id="modalidades" className="paper pr-plans" aria-labelledby="presence-modalidades">
      <div className="wrap">
        <h2 id="presence-modalidades" className="reveal display h-section max-w-[14ch]">
          Escolha como deseja caminhar com a <em>AEON.</em>
        </h2>

        <div className="pr-plan-pair">
          <article className="reveal pr-plan pr-plan-a">
            <header>
              <h3 className="display">Presence Estratégia</h3>
              <p>
                Para quem deseja receber direção estratégica, planejamento e acompanhamento para produzir seus próprios conteúdos.
              </p>
              <Price v="1.497" />
            </header>
            <div className="pr-plan-body">
              {STRATEGY.map((g) => (
                <div key={g.t}>
                  <h4>{g.t}</h4>
                  <ul>
                    {g.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <footer>
              <p>Neste plano, você ou sua equipe executa as artes, gravações, edições e publicações.</p>
              <CtaLink product="presence" place="plano_estrategia" className="btn btn-primary">
                Quero começar pela estratégia
              </CtaLink>
            </footer>
          </article>

          <article className="reveal pr-plan pr-plan-b">
            <header>
              <h3 className="display">Presence Gestão</h3>
              <p>Para quem deseja contar com a nossa equipe estratégica e criativa na produção dos materiais de comunicação.</p>
              <Price v="2.497" />
            </header>
            <div className="pr-plan-body">
              <p className="serif pr-plan-plus">
                Tudo o que está no Presence Estratégia, <em>e a nossa equipe produz com você:</em>
              </p>
              <ul>
                {MANAGEMENT.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <footer>
              <p>Os vídeos são gravados por você. Edição, agendamento e publicação podem ser contratados adicionalmente.</p>
              <CtaLink product="presence" place="plano_gestao" className="btn btn-light">
                Quero a equipe comigo
              </CtaLink>
            </footer>
          </article>
        </div>

        <div className="reveal pr-who">
          <h3 className="display">Quem faz o quê</h3>
          <table>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Atividade</span>
                </th>
                <th scope="col">Estratégia</th>
                <th scope="col">Gestão</th>
              </tr>
            </thead>
            <tbody>
              {WHO.map(([a, b, c]) => (
                <tr key={a}>
                  <th scope="row">{a}</th>
                  <td data-aeon={b === "AEON"}>{b}</td>
                  <td data-aeon={c === "AEON"}>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="reveal pr-terms">
          <p>
            Contrato inicial mínimo de três meses, com possibilidade de continuidade por seis ou doze meses.
          </p>
          <p>
            Seu momento pede algo a mais? As duas modalidades podem ser personalizadas, e o detalhamento chega na sua proposta
            comercial.
          </p>
        </div>
      </div>
    </section>
  );
}

function Price({ v }: { v: string }) {
  return (
    <p className="pr-price">
      <small>R$</small> <b>{v}</b> <span>mensais</span>
    </p>
  );
}
