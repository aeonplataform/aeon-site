"use client";

import { useEffect, useRef } from "react";

/** Profundidade discreta: os objetos respondem ao cursor e à rolagem. Nada acontece com movimento reduzido. */
export function HeroMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const objs = [...el.querySelectorAll<HTMLElement>("[data-depth]")];
    let mx = 0;
    let my = 0;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const s = Math.min(window.scrollY, 1000);
      objs.forEach((o) => {
        const d = Number(o.dataset.depth);
        o.style.setProperty("--px", `${(mx * d * -14).toFixed(1)}px`);
        o.style.setProperty("--py", `${(my * d * -10 - s * d * 0.045).toFixed(1)}px`);
      });
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      queue();
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className="pr-stage">
      {children}
    </div>
  );
}
