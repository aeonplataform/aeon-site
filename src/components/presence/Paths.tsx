import Image from "next/image";
import { CtaLink } from "@/components/flow/CtaLink";
import { Handover } from "./Handover";

/** As duas modalidades, sem valores: condições comerciais ficam na proposta. */
export function Paths() {
  return (
    <section id="modalidades" className="paper pr-paths" aria-labelledby="presence-modalidades">
      <div className="wrap">
        <h2 id="presence-modalidades" className="reveal display h-section max-w-[14ch]">
          Escolha como deseja caminhar com a <em>AEON.</em>
        </h2>

        <div className="pr-path-pair">
          <article className="reveal pr-path pr-path-a">
            <div className="pr-path-art">
              <Image src="/images/links/diagnostico.webp" alt="Caderno, envelopes e caneta da AEON sobre a mesa" fill sizes="(min-width: 960px) 50vw, 100vw" />
            </div>
            <div className="pr-path-text">
              <h3 className="display">Move Estratégia</h3>
              <p className="serif">
                Você produz, <em>sabendo o que dizer.</em>
              </p>
              <p>Para quem deseja receber direção estratégica, planejamento e acompanhamento para produzir seus próprios conteúdos.</p>
              <p>
                Começamos pelo mapa da sua mensagem, pelo tom de voz e pela linha editorial. A cada mês, você recebe pautas, roteiros
                de Reels, textos e legendas, e conversa com a gente sobre o que funcionou e o que vem depois.
              </p>
              <CtaLink product="presence" place="modalidade_estrategia" interest="estrategia" className="btn btn-primary">
                Quero começar pela estratégia
              </CtaLink>
            </div>
          </article>

          <article className="reveal pr-path pr-path-b">
            <div className="pr-path-art" aria-hidden>
              <div className="pr-made pr-made-1">
                <Image src="/images/marca/journal.webp" alt="" fill sizes="220px" />
              </div>
              <div className="pr-made pr-made-2">
                <span className="display">
                  Recomeçar não é voltar <em>ao início.</em>
                </span>
                <small>1 de 6</small>
              </div>
              <div className="pr-made pr-made-3">
                <Image src="/images/marca/leveza.webp" alt="" fill sizes="220px" />
              </div>
            </div>
            <div className="pr-path-text">
              <h3 className="display">Move Gestão</h3>
              <p className="serif">
                Você traz a mensagem, <em>nós damos forma a ela.</em>
              </p>
              <p>Para quem deseja contar com a nossa equipe estratégica e criativa na produção dos materiais de comunicação.</p>
              <p>
                Inclui tudo o que existe no Move Estratégia, e a nossa equipe também cria carrosséis, posts, capas de Reels,
                stories e destaques, com direção visual para que tudo pareça seu.
              </p>
              <CtaLink product="presence" place="modalidade_gestao" interest="gestao" className="btn btn-light">
                Quero a equipe comigo
              </CtaLink>
            </div>
          </article>
        </div>

        <Handover />

        <p className="reveal pr-path-note">
          Nas duas modalidades, caminhamos juntos por pelo menos três meses, com possibilidade de continuar por seis ou doze. As duas
          também podem ser personalizadas, e os detalhes chegam na sua proposta.
        </p>
      </div>
    </section>
  );
}
