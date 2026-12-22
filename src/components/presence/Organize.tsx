"use client";

import Image from "next/image";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { clamp, seg, useScrollProgress } from "./useProgress";

/**
 * Identificação: anotações, áudios e ideias soltas se organizam em uma estratégia conforme a rolagem.
 * Com movimento reduzido, a pessoa alterna entre "solto" e "organizado" por um botão.
 */
const LINES = [
  "Talvez você tenha muitas ideias, mas não saiba o que publicar.",
  "Talvez já ensine, ministre ou acompanhe pessoas, mas encontre dificuldade para comunicar seu trabalho no digital.",
  "Talvez produza conteúdos, mas sinta que eles não traduzem a profundidade daquilo que você entrega.",
  "Ou talvez simplesmente não tenha tempo, estratégia ou uma equipe para cuidar de tudo isso.",
];

const COLUMNS = ["Para conectar", "Para ensinar", "Para convidar"];

type Kind = "audio" | "note" | "photo" | "chat" | "draft";
/** s: posição solta [x%, y%, giro]. c/r: coluna e linha na estratégia. */
const PIECES: { k: Kind; t: string; s: [number, number, number]; c: number; r: number }[] = [
  { k: "audio", t: "Áudio no carro", s: [20, 13, -8], c: 1, r: 0 },
  { k: "note", t: "falar sobre perdão?", s: [70, 9, 6], c: 0, r: 0 },
  { k: "photo", t: "Referência salva", s: [86, 40, 9], c: 0, r: 1 },
  { k: "draft", t: "Rascunho que nunca saiu", s: [46, 30, -4], c: 2, r: 0 },
  { k: "note", t: "Ideia das 2h da manhã", s: [14, 47, 7], c: 1, r: 1 },
  { k: "chat", t: "“Como você saiu daquela fase?”", s: [62, 56, -6], c: 0, r: 2 },
  { k: "draft", t: "Esboço de domingo", s: [26, 77, -9], c: 1, r: 2 },
  { k: "audio", t: "Áudio para uma amiga", s: [80, 77, 5], c: 2, r: 1 },
  { k: "note", t: "abrir turma em março", s: [51, 90, 4], c: 2, r: 2 },
];

const target = (c: number, r: number) => [18 + c * 32, 47 + r * 19] as const;

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function Organize() {
  const section = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState(0);
  const [sorted, setSorted] = useState(false);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(REDUCED).matches, () => false);

  const paint = useCallback((p: number) => {
    const root = board.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>("[data-piece]").forEach((el, i) => {
      const d = PIECES[i];
      const from = 0.16 + i * 0.055;
      const t = seg(p, from, from + 0.24);
      const [tx, ty] = target(d.c, d.r);
      const lift = Math.sin(t * Math.PI);
      el.style.left = `${d.s[0] + (tx - d.s[0]) * t}%`;
      el.style.top = `${d.s[1] + (ty - d.s[1]) * t}%`;
      el.style.transform = `translate(-50%, -50%) rotate(${(d.s[2] * (1 - t)).toFixed(2)}deg) scale(${(1 + lift * 0.07).toFixed(3)})`;
      el.style.setProperty("--t", t.toFixed(3));
    });
    root.style.setProperty("--plan", seg(p, 0.3, 0.72).toFixed(3));
    root.style.setProperty("--done", seg(p, 0.8, 0.92).toFixed(3));
    setLine(Math.min(LINES.length - 1, Math.floor(clamp(p / 0.86) * LINES.length)));
  }, []);

  useScrollProgress(section, paint, !reduced);

  const toggle = () => {
    const next = !sorted;
    setSorted(next);
    paint(next ? 1 : 0);
  };

  return (
    <section className={`pr-org ${reduced ? "is-reduced" : ""}`} aria-labelledby="presence-voce">
      <div ref={section} className="pr-org-track">
      <div className="pr-org-pin">
        <div className="wrap pr-org-grid">
          <div className="pr-org-copy">
            <h2 id="presence-voce" className="display h-section">
              Você sabe o que carrega. Mas será que as pessoas conseguem <em>perceber isso?</em>
            </h2>
            <div className="pr-org-lines">
              {LINES.map((l, i) => (
                <p key={l} data-on={reduced || line === i}>
                  {l}
                </p>
              ))}
            </div>
            {reduced && (
              <button type="button" className="btn btn-ghost mt-6" aria-pressed={sorted} onClick={toggle}>
                {sorted ? "Ver como começou" : "Organizar em uma estratégia"}
              </button>
            )}
          </div>
          <div ref={board} className="pr-board" aria-hidden>
            <div className="pr-board-core">
              <small>Mensagem central</small>
              <b>O que só você pode dizer</b>
            </div>
            <svg className="pr-board-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path pathLength={1} d="M50 17 C 50 27, 18 20, 18 31" />
              <path pathLength={1} d="M50 17 L 50 31" />
              <path pathLength={1} d="M50 17 C 50 27, 82 20, 82 31" />
            </svg>
            {COLUMNS.map((c, i) => (
              <span key={c} className="pr-board-col" style={{ left: `${18 + i * 32}%` }}>
                {c}
              </span>
            ))}
            {PIECES.map((d) => (
              <div
                key={d.t}
                data-piece
                className={`pr-piece pr-piece-${d.k}`}
                style={{ left: `${d.s[0]}%`, top: `${d.s[1]}%`, transform: `translate(-50%, -50%) rotate(${d.s[2]}deg)` }}
              >
                {d.k === "audio" && <Wave />}
                {d.k === "photo" && (
                  <span className="pr-piece-img">
                    <Image src="/images/marca/bookblue.webp" alt="" fill sizes="120px" className="object-cover" />
                  </span>
                )}
                <span>{d.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
      <div className="wrap">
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
