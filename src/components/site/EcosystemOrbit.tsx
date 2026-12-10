"use client";

import Link from "next/link";
import { useState } from "react";
import type { Front, FrontStatus } from "@/lib/content";
import { track } from "@/lib/track";
import { whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "./Logo";

type Item = Front & { status: FrontStatus };

/** Ecossistema em órbita, como no brandbook: as frentes giram em torno da mensagem. */
export function EcosystemOrbit({ fronts, whatsapp }: { fronts: Item[]; whatsapp: string }) {
  const [active, setActive] = useState(0);
  const f = fronts[active];
  const n = fronts.length;
  const wa = f ? whatsappUrl(whatsapp, f.whatsapp) : null;

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      {/* Órbita (desktop e tablet) */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[520px] md:block lg:col-span-6">
        <div aria-hidden className="absolute inset-[14%] rounded-full border border-cream/40" />
        <div aria-hidden className="absolute inset-[30%] rounded-full border border-cream/20" />
        <div className="absolute top-1/2 left-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream/95 shadow-[0_20px_60px_-20px_rgba(23,60,86,0.5)]">
          <Logo className="h-auto w-[62%]" />
        </div>
        {fronts.map((item, i) => {
          const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(angle) * 36;
          const y = 50 + Math.sin(angle) * 36;
          const on = i === active;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-pressed={on}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`absolute flex h-[23%] w-[23%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border p-2 text-center text-[0.78rem] leading-tight font-semibold transition-all duration-500 ${
                on ? "scale-110 border-cream bg-cream text-ink" : "border-cream/70 bg-white/5 text-cream backdrop-blur-sm hover:bg-white/15"
              }`}
            >
              {item.name.replace(" AEON", "").replace("AEON ", "")}
              {item.status === "em_breve" && <span className={`mt-1 text-[0.6rem] font-normal tracking-[0.12em] uppercase ${on ? "text-muted" : "text-cream/70"}`}>em breve</span>}
            </button>
          );
        })}
      </div>

      {/* Seleção (celular) */}
      <div className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:hidden">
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
            {f.status === "em_breve" ? " · em desenvolvimento" : ""}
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
