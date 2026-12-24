"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { CtaLink } from "@/components/flow/CtaLink";
import { VITRINE } from "./dados";

/** No celular, uma faixa com setas e contador. No computador, todas as imagens ficam visíveis em grade. */
export function Vitrine() {
  const faixa = useRef<HTMLOListElement>(null);
  const [atual, setAtual] = useState(0);
  const total = VITRINE.length;

  const aoRolar = () => {
    const el = faixa.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max > 0) setAtual(Math.round((el.scrollLeft / max) * (total - 1)));
  };
  const ir = (n: number) => {
    const el = faixa.current;
    const card = el?.children[n] as HTMLElement | undefined;
    if (!el || !card) return;
    const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: suave ? "smooth" : "auto" });
  };

  return (
    <>
      <div className="st-nav wrap">
        <p aria-live="polite">
          <strong>{atual + 1}</strong> de {total}
        </p>
        <button type="button" onClick={() => ir(atual - 1)} disabled={atual === 0} aria-label="Exemplo anterior">
          <Seta esquerda />
        </button>
        <button type="button" onClick={() => ir(atual + 1)} disabled={atual === total - 1} aria-label="Próximo exemplo">
          <Seta />
        </button>
      </div>
      <ol data-wa-zone className="st-vitrine" ref={faixa} onScroll={aoRolar}>
        {VITRINE.map((v) => (
          <li key={v.interesse}>
            <CtaLink product="studio" place={`vitrine_${v.interesse}`} interest={v.interesse}>
              <span className="st-vitrine-img">
                <Image src={v.img} alt={v.alt} width={1448} height={1086} sizes="(min-width: 900px) 56vw, 86vw" />
              </span>
              <h3 className="display">{v.nome}</h3>
              <p>{v.texto}</p>
              <span className="st-quero">Quero desenvolver</span>
            </CtaLink>
          </li>
        ))}
      </ol>
    </>
  );
}

function Seta({ esquerda }: { esquerda?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden style={esquerda ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}
