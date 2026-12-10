"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { captureOrigin } from "@/lib/track";

/** Captura a origem da visita e ativa as animações de entrada. */
export function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    captureOrigin();
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
