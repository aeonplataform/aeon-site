"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const IMG = "/images/studio";

/**
 * Cena de abertura: aparelhos em camadas separadas que se deslocam de leve com o cursor e com a rolagem.
 * O celular recebe uma composição própria. As telas são capturas reais.
 */
export function Palco() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
        el.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
      });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="st-palco" role="img" aria-label="Projetos reais da AEON em computador, tablet e celular: a página da mentoria de Larissa Juliana, o site da AEON e o site Amigas na Sala">
      <div className="st-cena st-cena--grande">
        <Camada src="hero-sombra" w={693} h={597} sizes="40vw" />
        <Camada src="hero-0" w={2080} h={1792} sizes="60vw" z={0.5} i={0} />
        <Camada src="hero-1" w={2080} h={1792} sizes="60vw" z={1} i={1} />
        <Camada src="hero-2" w={2080} h={1792} sizes="60vw" z={2} i={2} />
      </div>
      <div className="st-cena st-cena--celular">
        <Camada src="hero-m-sombra" w={459} h={427} sizes="60vw" />
        <Camada src="hero-m-0" w={1376} h={1280} sizes="100vw" z={1} i={0} />
        <Camada src="hero-m-1" w={1376} h={1280} sizes="100vw" z={2} i={1} />
      </div>
    </div>
  );
}

function Camada({ src, w, h, sizes, z = 0, i }: { src: string; w: number; h: number; sizes: string; z?: number; i?: number }) {
  return (
    <div className="st-camada" style={{ "--z": z } as React.CSSProperties}>
      <Image src={`${IMG}/${src}.webp`} alt="" width={w} height={h} sizes={sizes} loading="eager" className={i === undefined ? undefined : "st-pousa"} style={{ "--i": i ?? 0 } as React.CSSProperties} />
    </div>
  );
}
