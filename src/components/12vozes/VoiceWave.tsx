"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SCENES, WAVE } from "./data";

/** Onda de doze linhas. Juntas, elas revelam uma única imagem: doze vozes, uma obra. */
export function VoiceWave() {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- preferência disponível só no navegador
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      if (!document.hidden) setScene((s) => (s + 1) % SCENES.length);
    }, 6000);
    return () => clearInterval(t);
  }, [playing]);

  return (
    <figure>
      <div className="vz-wave" role="img" aria-label="Doze linhas em forma de onda sonora que revelam, juntas, imagens de mulheres">
        {WAVE.map((h, i) => (
          <div key={i} className="vz-bar" style={{ "--h": `${h}%`, "--n": h, "--i": i } as React.CSSProperties}>
            <div className="vz-slice">
              {SCENES.map((s, n) => (
                <Image
                  key={s.src}
                  src={s.src}
                  alt=""
                  fill
                  loading="eager"
                  fetchPriority={n === 0 && i === 0 ? "high" : "auto"}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={`vz-scene object-cover ${scene === n ? "is-on" : ""}`}
                  style={{ objectPosition: s.position }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 flex items-start justify-between gap-4 text-[0.82rem] leading-normal text-[#dccbd2]">
        <span>Imagens conceituais. As doze vozes desta edição ainda serão selecionadas.</span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pausar a troca de imagens" : "Retomar a troca de imagens"}
          className="-mt-3 -mr-2 flex h-11 w-11 shrink-0 items-center justify-center"
        >
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor" aria-hidden>
            {playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2.5 1l8 5-8 5z" />}
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
