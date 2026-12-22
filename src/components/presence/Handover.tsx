"use client";

import { useState } from "react";

type Side = "aeon" | "voce";
/** Quem cuida de cada parte em Estratégia e em Gestão. */
const TASKS: { name: string; owner: [Side, Side] }[] = [
  { name: "Estratégia e planejamento", owner: ["aeon", "aeon"] },
  { name: "Pautas e roteiros", owner: ["aeon", "aeon"] },
  { name: "Textos e legendas", owner: ["aeon", "aeon"] },
  { name: "Carrosséis e artes", owner: ["voce", "aeon"] },
  { name: "Capas, stories e destaques", owner: ["voce", "aeon"] },
  { name: "Gravação dos vídeos", owner: ["voce", "voce"] },
  { name: "Edição e publicação", owner: ["voce", "voce"] },
];
const MODES = ["Estratégia", "Gestão"] as const;

/** As partes do trabalho mudam de lado conforme a modalidade escolhida. */
export function Handover() {
  const [mode, setMode] = useState<0 | 1>(0);
  const placed = TASKS.map((t, i) => {
    const side = t.owner[mode];
    return { ...t, side, row: TASKS.slice(0, i).filter((x) => x.owner[mode] === side).length };
  });

  return (
    <div className="reveal pr-hand">
      <div className="pr-hand-head">
        <h3 className="display">
          Quem cuida <em>de quê</em>
        </h3>
        <div role="group" aria-label="Modalidade" className="pr-hand-switch" data-mode={mode}>
          {MODES.map((m, i) => (
            <button key={m} type="button" aria-pressed={mode === i} onClick={() => setMode(i as 0 | 1)}>
              {m}
            </button>
          ))}
        </div>
      </div>
      <div className="pr-hand-stage">
        <p aria-hidden className="pr-hand-zone">
          Com você
        </p>
        <p aria-hidden className="pr-hand-zone is-aeon">
          Com a AEON
        </p>
        <ul aria-live="polite">
          {placed.map((t, i) => (
            <li key={t.name} data-side={t.side} style={{ "--row": t.row, "--i": i } as React.CSSProperties}>
              {t.name}
              <span className="sr-only">{t.side === "aeon" ? ", com a AEON" : ", com você"}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="pr-hand-note">Edição, agendamento e publicação também podem ficar com a nossa equipe, como complemento.</p>
    </div>
  );
}
