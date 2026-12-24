"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PILLARS, WAVE } from "./data";

/** Quatro pilares. Conforme a leitura avança, cada um acende três das doze linhas. */
export function Pillars() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const steps = [...(root.current?.querySelectorAll("[data-step]") ?? [])];
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = window.innerHeight * 0.55;
      setActive(Math.max(0, steps.filter((el) => el.getBoundingClientRect().top < line).length - 1));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={root} className="lg:grid lg:grid-cols-12 lg:gap-8">
      <div aria-hidden className="hidden lg:sticky lg:top-[14vh] lg:col-span-5 lg:block lg:h-[74vh] lg:self-start">
        <div className="relative h-[calc(100%-4.5rem)] overflow-hidden">
          {PILLARS.map((p, i) => (
            <div key={p.title} className={`vz-swap absolute inset-0 ${active === i ? "is-on" : ""}`}>
              <Image src={p.image.src} alt="" fill sizes="(min-width: 1024px) 40vw, 1px" className="object-cover" style={{ objectPosition: p.image.position }} />
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="vz-meter">
            {WAVE.map((h, i) => (
              <span key={i} className={i < (active + 1) * 3 ? "is-on" : ""} style={{ "--h": `${h}%` } as React.CSSProperties} />
            ))}
          </div>
          <p className="vz-note text-[#6b584e]">Imagens conceituais.</p>
        </div>
      </div>

      <div className="lg:col-span-6 lg:col-start-7">
        {PILLARS.map((p, i) => (
          <article key={p.title} data-step={i} className="mt-12 lg:mt-0 lg:flex lg:min-h-[46vh] lg:flex-col lg:justify-center">
            <div className="relative mb-6 aspect-[3/2] overflow-hidden lg:hidden">
              <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 1024px) 1px, 100vw" className="object-cover" style={{ objectPosition: p.image.position }} />
            </div>
            <h3 className={`vz-step vz-title text-[clamp(2.1rem,1.5rem+2.4vw,3.7rem)] ${active === i ? "is-on" : ""}`}>{p.title}</h3>
            <p className="mt-4 max-w-lg text-[1.08rem] leading-relaxed">{p.text}</p>
          </article>
        ))}
        <p className="mt-12 max-w-lg border-t border-[#2a1021]/15 pt-6 text-[1.05rem] leading-relaxed lg:mt-4">
          As participantes também receberão exemplares físicos do livro, conforme a modalidade de participação contratada.
        </p>
        <p className="vz-note mt-4 text-[#6b584e] lg:hidden">Imagens conceituais.</p>
      </div>
    </div>
  );
}
