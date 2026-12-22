"use client";

import { useEffect, type RefObject } from "react";

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const seg = (p: number, from: number, to: number) => ease(clamp((p - from) / (to - from)));

/**
 * Progresso de rolagem de uma seção (0 a 1), entregue fora do ciclo de render do React.
 * "pin": do momento em que a seção encosta no topo até soltar. "pass": da entrada na tela até a saída.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, onChange: (p: number) => void, enabled = true, mode: "pin" | "pass" = "pin") {
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    let raf = 0;
    let last = -1;
    const apply = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = mode === "pin" ? clamp(-r.top / Math.max(1, r.height - vh)) : clamp((vh * 0.72 - r.top) / Math.max(1, r.height));
      if (Math.abs(p - last) < 0.0008) return;
      last = p;
      onChange(p);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(raf);
    };
  }, [ref, onChange, enabled, mode]);
}
