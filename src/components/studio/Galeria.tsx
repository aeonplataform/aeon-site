"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { TELAS } from "./dados";

/** Parede de telas com rolagem lateral: toque, trackpad, teclado ou botões. */
export function Galeria() {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <>
      <ul ref={ref} className="st-parede" tabIndex={0} aria-label="Galeria do que podemos criar">
        {TELAS.map((t) => (
          <li key={t.nome} className={`st-tela st-tela--${t.formato}`}>
            <figure>
              <div className="st-tela-img">
                {t.formato === "larga" ? (
                  <Image src={t.img} alt={t.alt} width={1280} height={800} sizes="(min-width: 768px) 46rem, 84vw" />
                ) : (
                  <Image src={t.img} alt={t.alt} width={640} height={1385} sizes="(min-width: 768px) 14rem, 48vw" />
                )}
              </div>
              <figcaption>
                <strong>{t.nome}</strong>
                <span>{t.origem}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="wrap st-setas">
        <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Ver telas anteriores">
          <span aria-hidden>←</span>
        </button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Ver próximas telas">
          <span aria-hidden>→</span>
        </button>
      </div>
    </>
  );
}
