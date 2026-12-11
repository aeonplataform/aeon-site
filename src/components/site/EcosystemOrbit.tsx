"use client";

import Link from "next/link";
import { useState } from "react";
import type { Front, FrontKey, FrontStatus } from "@/lib/content";
import { track } from "@/lib/track";
import { whatsappUrl } from "@/lib/whatsapp";

type Item = Front & { status: FrontStatus };

/** Formas que uma mesma mensagem pode ganhar (não são serviços, são desdobramentos). */
const EXPRESSIONS = ["Livros", "Conteúdos", "Projetos autorais", "Metodologias", "Encontros", "Devocionais"];

/** Como cada frente se relaciona com a mensagem central. */
const RELATION: Partial<Record<FrontKey, string>> = {
  metodo: "É o caminho que leva a mensagem do céu à terra, em cinco movimentos.",
  editora: "Dá à mensagem a forma de livro, com identidade própria e acabamento à altura.",
  consultoria: "Acompanha a mensagem de perto, do centro até a arquitetura da obra.",
  servicos: "Dá expressão à mensagem em cada detalhe: texto, design e comunicação.",
  mentorias: "Ajuda quem carrega a mensagem a amadurecer junto com ela.",
  plataforma: "Leva a mensagem a quem quer aprender a construir algo a partir dela.",
};

/** Nome curto e quebra de linha pensados para caber dentro do círculo. */
function label(name: string) {
  const n = name.replace(" AEON", "").replace("AEON ", "");
  return n === "Serviços especializados" ? ["Serviços", "especializados"] : [n];
}

/**
 * Instalação orbital: a mensagem no centro, as frentes disponíveis girando devagar
 * ao redor e, na borda, as formas que a mensagem pode ganhar.
 * Frentes "em breve" aparecem apagadas e não levam a contratação.
 * No celular, a mesma ideia vira uma versão editorial com menos elementos.
 */
export function EcosystemOrbit({ fronts: all, whatsapp }: { fronts: Item[]; whatsapp: string }) {
  const available = all.filter((x) => x.status === "disponivel");
  const soon = all.filter((x) => x.status === "em_breve");
  const fronts = [...available, ...soon];
  const [active, setActive] = useState(0);
  const f = fronts[active];
  const n = fronts.length;
  const isSoon = f?.status === "em_breve";
  const wa = f && !isSoon ? whatsappUrl(whatsapp, f.whatsapp) : null;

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
          const dim = item.status === "em_breve";
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => select(i)}
              onMouseEnter={() => select(i)}
              onFocus={() => select(i)}
              aria-pressed={on}
              aria-label={`${item.name}${dim ? ", em breve" : ""}`}
              className={`orbit-node absolute top-0 left-0 ${on ? "is-on" : ""} ${dim ? "is-soon" : ""}`}
              style={{ left: `${50 + Math.cos(a) * 32}%`, top: `${50 + Math.sin(a) * 32}%` }}
            >
              <span className="orbit-node-num">{String(i + 1).padStart(2, "0")}</span>
              {label(item.name).map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              {dim && <span className="orbit-node-soon">em breve</span>}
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

      {f && (
        <div key={f.key} className="rise lg:col-span-5" aria-live="polite">
          <p className="text-xs tracking-[0.28em] text-cream/70 uppercase">
            {f.short} · {isSoon ? "Em breve" : "Disponível agora"}
          </p>
          <h3 className="display mt-4 text-[2.3rem] text-cream md:text-[2.9rem]">{f.name}</h3>
          <p className="accent mt-3 text-[1.5rem] leading-snug text-cream md:text-[1.8rem]">{f.promise}</p>
          {RELATION[f.key] && (
            <p className="mt-6 border-l border-sand/60 pl-4 text-[0.98rem] text-sand">
              <span className="block text-[0.65rem] font-semibold tracking-[0.2em] uppercase opacity-80">Com a mensagem</span>
              {RELATION[f.key]}
            </p>
          )}
          <p className="mt-5 text-cream/85">{f.text}</p>
          {f.items && (
            <div className="mt-6">
              {f.items.title && <p className="text-xs font-semibold tracking-[0.18em] text-cream/70 uppercase">{f.items.title}</p>}
              <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-cream sm:grid-cols-2">
                {f.items.list.map((x) => (
                  <li key={x} className="border-t border-cream/20 pt-1.5">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {!isSoon && (
            <div className="mt-8">
              {f.key === "metodo" ? (
                <Link href="/metodo" className="btn btn-light">
                  {f.cta}
                </Link>
              ) : (
                wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-light"
                    onClick={() => track("whatsapp_click", { origin: `ecossistema_${f.key}` })}
                  >
                    {f.cta}
                  </a>
                )
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
