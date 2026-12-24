"use client";

import { useState } from "react";
import { AREAS } from "@/lib/areas";
import { TrackedLink } from "./TrackedLink";

/** Formas que uma mesma mensagem pode ganhar (não são serviços, são desdobramentos). */
const EXPRESSIONS = ["Livros", "Conteúdos", "Projetos autorais", "Metodologias", "Encontros", "Devocionais"];

/**
 * Instalação orbital: a mensagem no centro, as cinco frentes da AEON girando devagar
 * ao redor e, na borda, as formas que a mensagem pode ganhar.
 * No celular, a mesma ideia vira uma versão editorial com menos elementos.
 */
export function EcosystemOrbit() {
  const fronts = AREAS;
  const [active, setActive] = useState(0);
  const f = fronts[active];
  const n = fronts.length;

  const select = (i: number) => setActive(i);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
      {/* Órbita (tablet e computador) */}
      <div className="orbit relative mx-auto hidden aspect-square w-full max-w-[600px] md:block lg:col-span-7">
        {/* Borda: expressões possíveis da mensagem */}
        <div aria-hidden className="orbit-ring absolute inset-[1%] rounded-full" />
        {EXPRESSIONS.map((t, i) => {
          const a = (i / EXPRESSIONS.length) * Math.PI * 2 - Math.PI / 2 + Math.PI / EXPRESSIONS.length;
          return (
            <span
              key={t}
              aria-hidden
              className="orbit-expression absolute"
              style={{ left: `${50 + Math.cos(a) * 49}%`, top: `${50 + Math.sin(a) * 49}%` }}
            >
              {t}
            </span>
          );
        })}

        {/* Órbita das frentes */}
        <div aria-hidden className="orbit-ring orbit-ring-mid absolute inset-[18%] rounded-full" />
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100">
          {fronts.map((item, i) => {
            const a = (i / n) * Math.PI * 2 - Math.PI / 2;
            return (
              <line
                key={item.key}
                x1="50"
                y1="50"
                x2={50 + Math.cos(a) * 32}
                y2={50 + Math.sin(a) * 32}
                className={`orbit-ray ${i === active ? "is-on" : ""}`}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {/* Centro */}
        <div className="orbit-core absolute top-1/2 left-1/2">
          <span className="orbit-core-glow" aria-hidden />
          <span className="relative flex h-full w-full flex-col items-center justify-center text-center">
            <span className="text-[1.5cqw] font-semibold tracking-[0.28em] text-blue uppercase">No centro</span>
            <span className="accent mt-[0.6cqw] text-[4.4cqw] leading-none text-ink">a mensagem</span>
          </span>
        </div>

        {fronts.map((item, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          const on = i === active;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => select(i)}
              onMouseEnter={() => select(i)}
              onFocus={() => select(i)}
              aria-pressed={on}
              aria-label={item.name}
              className={`orbit-node absolute top-0 left-0 ${on ? "is-on" : ""}`}
              style={{ left: `${50 + Math.cos(a) * 32}%`, top: `${50 + Math.sin(a) * 32}%` }}
            >
              <span className="orbit-node-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="block">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Celular: versão editorial, uma frente de cada vez */}
      <div className="md:hidden">
        <div className="relative mx-auto mb-8 flex aspect-square w-[min(78vw,320px)] items-center justify-center">
          <div aria-hidden className="orbit-ring absolute inset-0 rounded-full" />
          <div aria-hidden className="orbit-ring orbit-ring-mid absolute inset-[16%] rounded-full" />
          <div className="orbit-core orbit-core-sm">
            <span className="orbit-core-glow" aria-hidden />
            <span className="relative flex h-full w-full flex-col items-center justify-center text-center">
              <span className="text-[0.55rem] font-semibold tracking-[0.26em] text-blue uppercase">No centro</span>
              <span className="accent mt-1 text-[1.15rem] leading-none text-ink">a mensagem</span>
            </span>
          </div>
          {fronts.map((item, i) => {
            const a = (i / n) * Math.PI * 2 - Math.PI / 2;
            return (
              <span
                key={item.key}
                aria-hidden
                className={`absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500 ${
                  i === active ? "scale-150 bg-cream" : "bg-cream/35"
                }`}
                style={{ left: `${50 + Math.cos(a) * 34}%`, top: `${50 + Math.sin(a) * 34}%` }}
              />
            );
          })}
        </div>
        <div role="tablist" aria-label="Frentes do ecossistema" className="grid grid-cols-2 gap-2">
          {fronts.map((item, i) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => select(i)}
              className={`min-h-12 border px-3 py-2.5 text-left text-[0.9rem] leading-tight transition-colors ${
                i === active ? "border-cream bg-cream text-ink" : "border-cream/35 text-cream"
              }`}
            >
              <span className="block text-[0.65rem] tracking-[0.18em] opacity-70">{String(i + 1).padStart(2, "0")}</span>
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div key={f.key} className="rise lg:col-span-5" aria-live="polite">
        <p className="text-xs tracking-[0.28em] text-cream/70 uppercase">{f.hint}</p>
        <h3 className="display mt-4 text-[2.3rem] text-cream md:text-[2.9rem]">{f.name}</h3>
        <p className="accent mt-3 text-[1.5rem] leading-snug text-cream md:text-[1.8rem]">{f.promise}</p>
        <p className="mt-6 border-l border-sand/60 pl-4 text-[0.98rem] text-sand">
          <span className="block text-[0.65rem] font-semibold tracking-[0.2em] uppercase opacity-80">Com a mensagem</span>
          {f.relation}
        </p>
        <p className="mt-5 text-cream/85">{f.text}</p>
        <div className="mt-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-cream/70 uppercase">{f.items.title}</p>
          <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-cream sm:grid-cols-2">
            {f.items.list.map((x) => (
              <li key={x} className="border-t border-cream/20 pt-1.5">
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8">
          <TrackedLink event="link_click" params={{ section: `ecossistema_${f.key}` }} href={f.path} className="btn btn-light">
            {f.cta}
          </TrackedLink>
        </div>
      </div>
    </div>
  );
}
