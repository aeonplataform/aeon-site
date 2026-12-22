"use client";

import { useEffect, useState } from "react";

/** Ordem em que a mensagem se desdobra. Cada quadro acrescenta uma peça à mesma cena, com luz e sombra reais. */
const LABELS = ["livro", "mentoria", "metodologia", "comunidade", "digital", "experiencia"] as const;
const TEXT: Record<(typeof LABELS)[number], string> = {
  livro: "um livro",
  mentoria: "uma mentoria",
  metodologia: "uma metodologia",
  comunidade: "uma comunidade",
  digital: "um projeto digital",
  experiencia: "uma experiência",
};
const LAST = LABELS.length + 1;
const src = (i: number, mobile: boolean) => `/images/growth/hero-${mobile ? "m-" : ""}${i}.webp`;

/** A mensagem no centro e, ao redor, o que ela pode se tornar. */
export function HeroScene() {
  const [shown, setShown] = useState(1);
  const [frames, setFrames] = useState<number[]>([]);

  useEffect(() => {
    let stop = false;
    const mobile = window.matchMedia("(max-width: 899px)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const load = (i: number) => {
      const im = new window.Image();
      im.src = src(i, mobile);
      return im.decode().catch(() => {});
    };
    (async () => {
      const list = still ? [LAST] : Array.from({ length: LAST - 1 }, (_, i) => i + 2);
      const ready = list.map(load);
      if (!still) await new Promise((ok) => setTimeout(ok, 700));
      for (const [k, i] of list.entries()) {
        await ready[k];
        if (stop) return;
        setFrames((f) => [...f, i]);
        setShown(i);
        if (!still) await new Promise((ok) => setTimeout(ok, 620));
      }
    })();
    return () => {
      stop = true;
    };
  }, []);

  return (
    <div className="gr-stage" role="img" aria-label="Uma folha com uma mensagem escrita no centro. Ao redor dela surgem um livro, uma mentoria, uma metodologia, uma comunidade, um projeto digital e uma experiência.">
      <picture>
        <source media="(max-width: 899px)" srcSet={src(1, true)} />
        { }
        <img src={src(1, false)} alt="" fetchPriority="high" />
      </picture>
      {frames.map((i) => (
        <picture key={i} className="gr-frame">
          <source media="(max-width: 899px)" srcSet={src(i, true)} />
          { }
          <img src={src(i, false)} alt="" />
        </picture>
      ))}
      <noscript>
        <picture>
          <source media="(max-width: 899px)" srcSet={src(LAST, true)} />
          { }
          <img src={src(LAST, false)} alt="" />
        </picture>
      </noscript>
      <span aria-hidden className="gr-tag gr-tag--mensagem is-on">
        a sua mensagem
      </span>
      {LABELS.map((k, i) => (
        <span key={k} aria-hidden className={`gr-tag gr-tag--${k} ${shown >= i + 2 ? "is-on" : ""}`}>
          {TEXT[k]}
        </span>
      ))}
    </div>
  );
}
