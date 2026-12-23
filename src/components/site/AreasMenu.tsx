"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AREAS } from "@/lib/areas";
import { TrackedLink } from "./TrackedLink";

/** Lista das cinco frentes, usada no menu do computador, do celular e das páginas das frentes. */
export function AreaLinks({ place, compact = false, onPick }: { place: string; compact?: boolean; onPick?: () => void }) {
  const pathname = usePathname();
  return (
    <ul>
      {AREAS.map((a) => {
        const current = pathname === a.path;
        return (
          <li key={a.key}>
            <TrackedLink
              event="link_click"
              params={{ section: `${place}_${a.key}` }}
              href={a.path}
              onClick={onPick}
              aria-current={current ? "page" : undefined}
              className={`block transition-colors ${compact ? "px-5 py-3 hover:bg-mist/60" : "py-2.5"}`}
            >
              <span className={`block text-[1rem] leading-snug font-semibold ${current ? "text-blue" : "text-ink"}`}>{a.name}</span>
              <span className="block text-[0.86rem] leading-snug text-muted">{a.hint}</span>
            </TrackedLink>
          </li>
        );
      })}
    </ul>
  );
}

/** Botão que abre a lista das frentes. Fecha ao escolher, ao clicar fora, ao sair com o teclado e no Esc. */
export function AreasMenu({
  children,
  place,
  className = "",
  panelClassName = "",
  footer,
}: {
  children: React.ReactNode;
  place: string;
  className?: string;
  panelClassName?: string;
  footer?: (close: () => void) => React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = `frentes-${place}`;
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) close();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={`flex min-h-11 cursor-pointer items-center gap-2 ${className}`}
      >
        {children}
        <svg aria-hidden viewBox="0 0 10 6" className={`h-1.5 w-2.5 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
      <div id={id} hidden={!open} className={`absolute top-full z-50 w-[19rem] max-w-[calc(100vw-2rem)] border border-line bg-paper py-2 shadow-[0_24px_50px_-24px_rgba(23,60,86,0.45)] ${panelClassName}`}>
        <AreaLinks place={place} compact onPick={close} />
        {footer?.(close)}
      </div>
    </div>
  );
}
