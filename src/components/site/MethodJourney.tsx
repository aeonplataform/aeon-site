"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { METHOD } from "@/lib/content";

/**
 * Método AEON como travessia: do céu (inspiração) ao mar (profundidade) e à terra (materialização).
 * No desktop, o painel da esquerda acompanha a leitura e muda de paisagem a cada etapa.
 */
export function MethodJourney() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const step = METHOD[active];

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-12">
      {/* Painel fixo (desktop) */}
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-24 h-[calc(100svh-8rem)] overflow-hidden" style={{ backgroundColor: step.tone, transition: "background-color 1.2s" }}>
          {METHOD.map((m, i) => (
            <Image
              key={m.n}
              src={m.image}
              alt=""
              fill
              sizes="50vw"
              className={`object-cover transition-[opacity,transform] duration-[1600ms] ease-[var(--ease-editorial)] ${
                i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
              } ${m.image.includes("nuvens") ? "object-contain p-10 mix-blend-screen" : ""}`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <div className="absolute inset-x-10 bottom-10 text-cream">
            <p className="text-xs tracking-[0.3em] uppercase">
              {step.element} · {step.meaning}
            </p>
            <p key={step.n} className="accent rise mt-3 text-[5.5rem] leading-none">
              {step.name}
            </p>
          </div>
          <ol className="absolute top-8 left-10 flex gap-2" aria-hidden>
            {METHOD.map((m, i) => (
              <li key={m.n} className={`h-[3px] w-10 transition-colors duration-700 ${i <= active ? "bg-cream" : "bg-cream/30"}`} />
            ))}
          </ol>
        </div>
      </div>

      {/* Etapas */}
      <ol className="lg:col-span-6">
        {METHOD.map((m, i) => (
          <li
            key={m.n}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-step={i}
            className="border-t border-ink/15 py-14 first:border-t-0 lg:flex lg:min-h-[78svh] lg:flex-col lg:justify-center lg:py-20"
          >
            <div className="relative mb-8 aspect-[16/10] overflow-hidden lg:hidden" style={{ backgroundColor: m.tone }}>
              <Image
                src={m.image}
                alt=""
                fill
                sizes="100vw"
                className={m.image.includes("nuvens") ? "object-contain p-6 mix-blend-screen" : "object-cover"}
              />
              <p className="absolute bottom-4 left-5 text-[0.65rem] tracking-[0.3em] text-cream uppercase">
                {m.element} · {m.meaning}
              </p>
            </div>
            <p className="flex items-baseline gap-4">
              <span className="text-sm font-semibold tracking-[0.2em] text-blue">{m.n}</span>
              <span className="display text-[2.6rem] md:text-[3.4rem]">{m.name}</span>
            </p>
            <p className="serif mt-5 text-[1.45rem] italic md:text-[1.7rem]">{m.lead}</p>
            <p className="mt-5 max-w-xl text-muted">{m.text}</p>
            <ul className="mt-7 grid gap-x-6 gap-y-2 text-sm text-ink sm:grid-cols-2">
              {m.happens.map((h) => (
                <li key={h} className="flex gap-3 border-t border-ink/10 pt-2">
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue" />
                  {h}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
