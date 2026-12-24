"use client";

import { useEffect, useRef } from "react";

/** Profundidade discreta: os objetos respondem ao cursor. No toque e com movimento reduzido, ficam parados. */
export function HeroMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    const objs = [...el.querySelectorAll<HTMLElement>("[data-depth]")];
    let mx = 0;
    let my = 0;
    let raf = 0;
    const paint = () => {
      raf = 0;
      objs.forEach((o) => {
        const d = Number(o.dataset.depth);
        o.style.setProperty("--px", `${(mx * d * -14).toFixed(1)}px`);
        o.style.setProperty("--py", `${(my * d * -10).toFixed(1)}px`);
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
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className="pr-stage">
      {children}
    </div>
  );
}
