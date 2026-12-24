"use client";

import { useCallback, useRef, useState } from "react";
import { useScrollProgress } from "./useProgress";

const PILLARS = [
  ["Posicionamento", "Clareza sobre quem você é, o que comunica, para quem comunica e como deseja ser reconhecido."],
  ["Narrativa", "Organização da sua história, experiências, conhecimentos e mensagens em uma comunicação coerente."],
  ["Estratégia de conteúdo", "Desenvolvimento dos temas, formatos, roteiros e conteúdos mais relevantes para o seu público."],
  ["Direção criativa", "Construção de uma presença visual que represente a qualidade e a essência daquilo que você entrega."],
  ["Acompanhamento", "Análise dos resultados, refinamento da comunicação e direcionamento contínuo."],
] as const;

/** Cada pilar acrescenta uma onda ao redor da mensagem. */
export function Pillars() {
  const list = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(1);
  const update = useCallback((p: number) => setOn(Math.min(PILLARS.length, Math.floor(p * PILLARS.length) + 1)), []);
  useScrollProgress(list, update, true, "pass");

  return (
    <section className="paper pr-pillars" aria-labelledby="presence-fazemos">
      <div className="wrap">
        <div className="reveal pr-pillars-head">
          <h2 id="presence-fazemos" className="display h-section">
            Nós não começamos pelos seus conteúdos. Começamos pela sua <em>mensagem.</em>
          </h2>
          <div className="lead">
            <p>
              Antes de pensar no que você precisa postar, queremos entender quem você é, o que carrega, quem deseja alcançar e o que
              pretende construir.
            </p>
            <p>A partir disso, desenvolvemos uma comunicação que faz sentido para você.</p>
          </div>
        </div>
        <div className="pr-pillars-grid">
          <div className="pr-rings" aria-hidden>
            <div>
              {PILLARS.map(([n], i) => (
                <i key={n} data-on={i < on} style={{ "--i": i } as React.CSSProperties} />
              ))}
              <b>
                sua
                <br />
                mensagem
              </b>
            </div>
          </div>
          <ol ref={list} className="pr-pillar-list">
            {PILLARS.map(([name, text], i) => (
              <li key={name} data-on={i < on}>
                <h3 className="display">{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
