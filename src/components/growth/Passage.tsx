"use client";

import { useEffect, useRef } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

function Shot({ name, alt }: { name: string; alt: string }) {
  return (
    <picture>
      <source media="(max-width: 899px)" srcSet={`/images/growth/${name}-m.webp`} />
      { }
      <img src={`/images/growth/${name}.webp`} alt={alt} loading="lazy" />
    </picture>
  );
}

/** Da visão à construção: o desenho vira obra conforme a página rola. As duas imagens têm a mesma câmera. */
export function Passage() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - window.innerHeight));
      el.style.setProperty("--p", clamp((p - 0.08) / 0.8).toFixed(4));
    };
    const ask = () => {
      raf ||= requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  return (
    <div ref={wrap} className="gr-pass">
      <div className="gr-pass-stage">
        <h2 className="sr-only">Da visão à construção.</h2>
        <div className="gr-layer gr-layer--plan">
          <Shot name="planta" alt="Desenho técnico, só em linhas, de um conjunto com livro, mentoria, método, comunidade, projeto digital e evento." />
          <p aria-hidden className="gr-pass-title display">
            Da <em>visão</em>
          </p>
        </div>
        <div className="gr-layer gr-layer--built">
          <Shot name="construido" alt="O mesmo conjunto construído, com volume, cor e sombra." />
          <p aria-hidden className="gr-pass-title display">
            à <em>construção.</em>
          </p>
        </div>
        <span aria-hidden className="gr-pass-edge" />
      </div>
    </div>
  );
}
