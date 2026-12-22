"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { CtaLink } from "@/components/flow/CtaLink";
import { EXEMPLOS } from "./dados";

/** Palco dos exemplos ilustrativos: a pessoa escolhe o tipo de projeto e o cenário muda junto. */
export function Exemplos() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = EXEMPLOS.length - 1;
    const to = {
      ArrowRight: at === last ? 0 : at + 1,
      ArrowDown: at === last ? 0 : at + 1,
      ArrowLeft: at === 0 ? last : at - 1,
      ArrowUp: at === 0 ? last : at - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setAt(to);
    tabs.current[to]?.focus();
  };

  return (
    <section className="st-exemplos" data-exemplo={EXEMPLOS[at].id} aria-labelledby="st-exemplos-titulo">
      <div className="wrap st-exemplos-topo">
        <h2 id="st-exemplos-titulo" className="display h-section">
          E o seu, como <em>poderia ser?</em>
        </h2>
        <p>Quatro exemplos ilustrativos, criados por nós para mostrar caminhos possíveis. Não representam clientes.</p>
      </div>
      <div className="wrap st-exemplos-palco">
        <div role="tablist" aria-label="Tipo de projeto" className="st-exemplos-abas" onKeyDown={onKeyDown}>
          {EXEMPLOS.map((e, i) => (
            <button
              key={e.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`st-aba-${e.id}`}
              aria-controls={`st-exemplo-${e.id}`}
              aria-selected={i === at}
              tabIndex={i === at ? 0 : -1}
              onClick={() => setAt(i)}
            >
              {e.nome}
            </button>
          ))}
        </div>
        {EXEMPLOS.map((e, i) => (
          <div key={e.id} role="tabpanel" id={`st-exemplo-${e.id}`} aria-labelledby={`st-aba-${e.id}`} inert={i !== at} className="st-exemplo" data-ativo={i === at}>
            <div className="st-exemplo-cena">
              <Image src={`/images/studio/exemplo-${e.id}.webp`} alt={e.alt} width={1690} height={1120} sizes="(min-width: 900px) 68vw, 118vw" />
            </div>
            <div className="st-exemplo-texto">
              <p className="st-tipo">Exemplo ilustrativo</p>
              <p>{e.texto}</p>
              <CtaLink product="studio" place={`exemplo_${e.id}`} href={`/studio/orcamento?solucao=${e.solucao}`} className="link-line">
                {e.cta}
              </CtaLink>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
