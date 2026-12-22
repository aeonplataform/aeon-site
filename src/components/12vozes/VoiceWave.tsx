"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { VOICES, WAVE, img } from "./data";

const ORDER = Object.keys(VOICES).map(Number);

/** Onda de doze linhas: sete já têm rosto, cinco esperam as próximas vozes. */
export function VoiceWave() {
  const [on, setOn] = useState(5);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- preferência disponível só no navegador
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      if (!document.hidden) setOn((v) => ORDER[(ORDER.indexOf(v) + 1) % ORDER.length]);
    }, 3200);
    return () => clearInterval(t);
  }, [playing]);

  const voice = VOICES[on];
  const choose = (i: number) => {
    setPlaying(false);
    setOn(i);
  };

  return (
    <figure>
      <div className="vz-wave">
        {WAVE.map((h, i) => {
          const v = VOICES[i];
          const style = { "--h": `${h}%`, "--i": i } as React.CSSProperties;
          if (!v) return <span key={i} aria-hidden className="vz-bar vz-bar-open" style={style} />;
          return (
            <button
              key={i}
              type="button"
              aria-pressed={on === i}
              aria-label={`Ver ${v.name}`}
              onClick={() => choose(i)}
              className={`vz-bar ${on === i ? "is-on" : ""}`}
              style={style}
            >
              <Image
                src={img(v.src)}
                alt=""
                fill
                priority
                sizes="(min-width: 768px) 280px, 150px"
                className="object-cover"
                style={{ objectPosition: `${v.x} 40%` }}
              />
            </button>
          );
        })}
      </div>
      <figcaption className="mt-5 flex items-start justify-between gap-4 text-[0.82rem] leading-normal text-[#dccbd2]">
        <span>
          <span className="block font-semibold text-[#f8f1e8]">
            {voice.name}, autora de {voice.work}
          </span>
          Nas fotos, autoras já publicadas pela AEON. As doze vozes desta edição ainda serão selecionadas.
        </span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pausar a troca de fotos" : "Retomar a troca de fotos"}
          className="-mt-2 -mr-2 flex h-11 w-11 shrink-0 items-center justify-center"
        >
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor" aria-hidden>
            {playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2.5 1l8 5-8 5z" />}
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
