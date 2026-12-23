"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Identificação: ideias soltas se organizam em uma estratégia, uma única vez, quando o quadro aparece.
 * Só transform e opacity mudam, e a rolagem fica livre. Com movimento reduzido, o quadro já nasce organizado.
 */
const LINES = [
  "Talvez você tenha muitas ideias, mas não saiba o que publicar.",
  "Talvez já ensine, ministre ou acompanhe pessoas, mas encontre dificuldade para comunicar seu trabalho no digital.",
  "Talvez produza conteúdos, mas sinta que eles não traduzem a profundidade daquilo que você entrega.",
  "Ou talvez simplesmente não tenha tempo, estratégia ou uma equipe para cuidar de tudo isso.",
];

const COLUMNS = ["Para conectar", "Para ensinar", "Para convidar"];

type Kind = "audio" | "note" | "chat" | "draft";
/** Em ordem de coluna. s: deslocamento de onde a peça parte [% da largura, % da altura do quadro, giro]. */
const PIECES: { k: Kind; t: string; s: [number, number, number] }[] = [
  { k: "note", t: "falar sobre perdão?", s: [44, -34, 7] },
  { k: "audio", t: "Áudio no carro", s: [-28, -36, -8] },
  { k: "draft", t: "Rascunho que nunca saiu", s: [-20, -14, -5] },
  { k: "chat", t: "“Como você começou?”", s: [34, -4, -6] },
  { k: "draft", t: "Esboço de domingo", s: [-30, 1, 8] },
  { k: "note", t: "abrir turma em março", s: [2, -30, 5] },
];

export function Organize() {
  const board = useRef<HTMLDivElement>(null);
  const [sorted, setSorted] = useState(false);

  useEffect(() => {
    const el = board.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setSorted(true);
        io.disconnect();
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="pr-org" aria-labelledby="presence-voce">
      <div className="wrap">
        <div className="pr-org-grid">
          <div>
            <h2 id="presence-voce" className="display h-section">
              Você sabe o que carrega. Mas será que as pessoas conseguem <em>perceber isso?</em>
            </h2>
            <div className="pr-org-lines">
              {LINES.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </div>
          <div ref={board} className="pr-board" data-sorted={sorted} aria-hidden>
            <div className="pr-board-core">
              <small>Mensagem central</small>
              <b>O que só você pode dizer</b>
            </div>
            <svg className="pr-board-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M50 0 C 50 60, 16.5 40, 16.5 100 M50 0 V100 M50 0 C 50 60, 83.5 40, 83.5 100" />
            </svg>
            {COLUMNS.map((c) => (
              <span key={c} className="pr-board-col">
                {c}
              </span>
            ))}
            {PIECES.map((d, i) => (
              <div
                key={d.t}
                className={`pr-piece pr-piece-${d.k}`}
                style={{ "--x": `${d.s[0]}cqw`, "--y": `${d.s[1]}cqh`, "--r": `${d.s[2]}deg`, "--i": i } as React.CSSProperties}
              >
                {d.k === "audio" && <Wave />}
                <span>{d.t}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="pr-org-end serif">
          O resultado é que pessoas que poderiam conhecer seu trabalho <em>ainda não chegaram até você.</em>
        </p>
      </div>
    </section>
  );
}

const BARS = [4, 9, 6, 13, 8, 15, 10, 5, 12, 7, 14, 9, 4, 10, 6];
function Wave() {
  return (
    <svg viewBox="0 0 60 16" className="pr-wave">
      {BARS.map((h, i) => (
        <rect key={i} x={i * 4} y={(16 - h) / 2} width="1.8" height={h} rx="0.9" />
      ))}
    </svg>
  );
}
