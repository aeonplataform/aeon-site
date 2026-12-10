"use client";

import Link from "next/link";
import { useState } from "react";
import type { Front, FrontStatus } from "@/lib/content";
import { track } from "@/lib/track";
import { whatsappUrl } from "@/lib/whatsapp";

type Item = Front & { status: FrontStatus };

/** Formas que uma mensagem pode ganhar. */
const POSSIBILITIES = ["Livros", "Conteúdos", "Projetos autorais", "Metodologias", "Cursos", "Encontros"];

/** Ecossistema em órbita, como no brandbook: as frentes giram em torno da mensagem. */
export function EcosystemOrbit({ fronts: all, whatsapp }: { fronts: Item[]; whatsapp: string }) {
  // Só frentes disponíveis são apresentadas como serviço ativo.
  const fronts = all.filter((x) => x.status === "disponivel");
  const [active, setActive] = useState(0);
  const f = fronts[active];
  const n = fronts.length;
  const wa = f ? whatsappUrl(whatsapp, f.whatsapp) : null;

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      {/* Uma mensagem no centro, frentes ao redor e desdobramentos na borda (desktop e tablet) */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[560px] md:block lg:col-span-6">
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden className="ripple absolute inset-[34%] rounded-full border border-cream/30" style={{ animationDelay: `${i * 2.2}s` }} />
        ))}
        <div aria-hidden className="absolute inset-[16%] rounded-full border border-cream/25" />
        <div aria-hidden className="absolute inset-[2%] rounded-full border border-dashed border-cream/15" />
        <div className="absolute top-1/2 left-1/2 flex h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-cream text-center shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)]">
          <span className="eyebrow text-[0.6rem]">No centro</span>
          <span className="accent mt-1 text-[1.35rem] leading-tight text-ink">uma mensagem</span>
        </div>
        {POSSIBILITIES.map((label, i) => {
          const angle = (i / POSSIBILITIES.length) * Math.PI * 2 - Math.PI / 2 + Math.PI / 6;
          return (
            <span
              key={label}
              aria-hidden
              style={{ left: `${50 + Math.cos(angle) * 47}%`, top: `${50 + Math.sin(angle) * 47}%` }}
              className="serif absolute -translate-x-1/2 -translate-y-1/2 bg-ink px-2 text-[1.02rem] whitespace-nowrap text-cream/75 italic"
            >
              {label}
            </span>
          );
        })}
        {fronts.map((item, i) => {
          const angle = (i / n) * Math.PI * 2 - Math.PI / 2 + Math.PI / n;
          const x = 50 + Math.cos(angle) * 34;
          const y = 50 + Math.sin(angle) * 34;
          const on = i === active;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-pressed={on}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`absolute flex h-[21%] w-[21%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border p-2 text-center text-[0.78rem] leading-tight font-semibold transition-all duration-500 ${
                on ? "scale-110 border-cream bg-cream text-ink" : "border-cream/70 bg-white/5 text-cream backdrop-blur-sm hover:bg-white/15"
              }`}
            >
              {item.name.replace(" AEON", "").replace("AEON ", "")}
              
            </button>
          );
        })}
      </div>

      {/* Seleção (celular) */}
      <div className="flex flex-wrap gap-2 pb-1 md:hidden">
        {fronts.map((item, i) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`shrink-0 snap-start rounded-full border px-4 py-2.5 text-sm whitespace-nowrap transition-colors ${
              i === active ? "border-cream bg-cream text-ink" : "border-cream/60 text-cream"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      {f && (
        <div key={f.key} className="rise lg:col-span-5 lg:col-start-8">
          <p className="text-xs tracking-[0.28em] text-cream/70 uppercase">
            {f.short}
          </p>
          <h3 className="display mt-4 text-[2.4rem] text-cream md:text-[3rem]">{f.name}</h3>
          <p className="accent mt-3 text-[1.6rem] leading-snug text-cream md:text-[1.9rem]">{f.promise}</p>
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
        </div>
      )}
    </div>
  );
}
