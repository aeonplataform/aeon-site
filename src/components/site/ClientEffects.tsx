"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { captureOrigin, track } from "@/lib/track";

const PATH_EVENTS: [RegExp, string][] = [
  [/^\/livros\/[^/]+/, "view_book"],
  [/^\/livros\/?$/, "view_portfolio"],
  [/^\/metodo/, "view_method"],
  [/^\/ecossistema/, "view_ecosystem"],
];

/** Captura a origem da visita, registra visualizações e ativa as animações de entrada. */
export function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    captureOrigin();
  }, []);

  useEffect(() => {
    track("page_view");
    const hit = PATH_EVENTS.find(([re]) => re.test(pathname || "/"));
    if (hit) track(hit[1]);
    const sections = document.querySelectorAll<HTMLElement>("[data-view]");
    if (!sections.length || !("IntersectionObserver" in window)) return;
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const name = (e.target as HTMLElement).dataset.view || "";
          if (e.isIntersecting && name && !seen.has(name)) {
            seen.add(name);
            track(name, { section: "home" });
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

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
