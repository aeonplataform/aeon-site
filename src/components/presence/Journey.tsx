"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";
import { useScrollProgress } from "./useProgress";

/** Os cinco movimentos do Método AEON, do céu à terra, aplicados à presença digital. */
const STEPS = [
  { n: "1", name: "Discernir", text: "Compreendemos sua mensagem, identidade, público e objetivos." },
  { n: "2", name: "Organizar", text: "Estruturamos seu posicionamento, narrativa e linha editorial." },
  { n: "3", name: "Estruturar", text: "Desenvolvemos o planejamento e a estratégia de comunicação." },
  {
    n: "4",
    name: "Materializar",
    text: "Transformamos a estratégia em roteiros, textos, conteúdos e materiais visuais, conforme a modalidade contratada.",
  },
  { n: "5", name: "Propagar", text: "Acompanhamos a comunicação, avaliamos os resultados e aprimoramos continuamente a estratégia." },
] as const;

export function Journey() {
  const body = useRef<HTMLOListElement>(null);
  const walk = useRef<SVGSVGElement>(null);
  // Só a linha percorrida muda: a variável fica nela para não recalcular a lista inteira a cada quadro.
  const paint = useCallback((p: number) => walk.current?.style.setProperty("--walk", p.toFixed(3)), []);
  useScrollProgress(body, paint, true, "pass");

  return (
    <section className="pr-way" aria-labelledby="presence-metodo">
      <Image src="/images/marca/nuvens-hero.webp" alt="" width={960} height={623} unoptimized className="pr-way-sky" />
      <div className="wrap relative">
        <div className="reveal pr-way-head">
          <h2 id="presence-metodo" className="display h-section">
            Uma estratégia construída para o <em>seu momento.</em>
          </h2>
          <p>O Método AEON, com seus cinco movimentos, aplicado à sua presença digital.</p>
        </div>
        <ol ref={body} className="pr-way-list">
          <li aria-hidden className="pr-way-line">
            {["is-base", "is-walk"].map((c) => (
              <svg key={c} ref={c === "is-walk" ? walk : undefined} className={c} viewBox="0 0 100 500" preserveAspectRatio="none">
                <path d="M50 0 C 50 30, 8 40, 8 80 S 92 130, 92 180 S 8 230, 8 280 S 92 330, 92 380 S 50 460, 50 500" />
              </svg>
            ))}
          </li>
          {STEPS.map((s, i) => (
            <li key={s.n} className="reveal pr-way-step">
              <div className="pr-way-copy">
                <h3 className="display">
                  <span>{s.n}</span>
                  {s.name}
                </h3>
                <p>{s.text}</p>
              </div>
              <div className="pr-way-art" aria-hidden>
                {ART[i]}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const ART = [
  <div key="1" className="pr-a pr-a-ask">
    <p>O que você repete em toda conversa?</p>
    <p>Quem procura você, e por quê?</p>
    <p>O que você não quer mais comunicar?</p>
  </div>,
  <div key="2" className="pr-a pr-a-map">
    <b>Mensagem</b>
    <i>História</i>
    <i>Ensino</i>
    <i>Convite</i>
  </div>,
  <div key="3" className="pr-a pr-a-cal">
    {Array.from({ length: 28 }, (_, d) => (
      <i key={d} data-on={[1, 3, 5, 8, 10, 12, 15, 17, 19, 22, 24, 26].includes(d) ? (d % 3) + 1 : 0} />
    ))}
    <small>Pautas do mês</small>
  </div>,
  <div key="4" className="pr-a pr-a-make">
    <span>Roteiro</span>
    <span>Carrossel</span>
    <span>Capa</span>
  </div>,
  <div key="5" className="pr-a pr-a-wave">
    <i />
    <i />
    <i />
    <i />
    <b />
  </div>,
];
