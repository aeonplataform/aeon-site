"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Book } from "@/lib/types";

type Item = Pick<Book, "id" | "slug" | "title" | "portrait_url" | "portrait_alt" | "portrait_focus" | "authors">;

/**
 * "As mulheres por trás das mensagens": campanha editorial das autoras com suas obras.
 *
 * - Faixa horizontal nativa (gesto no celular; arrastar, trackpad e setas no computador).
 * - Fotos sem filtro, reveladas por uma máscara em forma de onda.
 * - Alturas alternadas e um leve deslocamento em direções opostas durante a rolagem vertical.
 * - Ponto focal de cada foto vem do painel (portrait_focus).
 */
export function AuthorGallery({ items }: { items: Item[] }) {
  const track = useRef<HTMLUListElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);
  const [index, setIndex] = useState(0);

  // Contador, progresso e deslocamento vertical sutil (parallax) dos cartões.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      const left = el.getBoundingClientRect().left + pad;
      const cards = Array.from(el.children) as HTMLElement[];
      let best = 0;
      let dist = Infinity;
      cards.forEach((c, i) => {
        const d = Math.abs(c.getBoundingClientRect().left - left);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      setIndex(best);
      if (!reduce) {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // -1 quando a faixa entra por baixo, +1 quando sai por cima
        const t = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / vh));
        cards.forEach((c, i) => c.style.setProperty("--py", `${(i % 2 ? -1 : 1) * t * 22}px`));
      }
    };
    const onFrame = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", onFrame, { passive: true });
    window.addEventListener("scroll", onFrame, { passive: true });
    window.addEventListener("resize", onFrame);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onFrame);
      window.removeEventListener("scroll", onFrame);
      window.removeEventListener("resize", onFrame);
    };
  }, []);

  // Arrastar com o mouse e cursor "Arraste" no computador.
  useEffect(() => {
    const el = track.current;
    const cur = cursor.current;
    if (!el || !cur || !window.matchMedia("(pointer: fine)").matches) return;
    let down = false;
    let moved = 0;
    let startX = 0;
    let startScroll = 0;
    const move = (e: PointerEvent) => {
      cur.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      el.scrollLeft = startScroll - dx;
    };
    const enter = () => cur.classList.add("is-on");
    const leave = () => {
      cur.classList.remove("is-on");
      end();
    };
    const start = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      moved = 0;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      el.classList.add("is-dragging");
      cur.classList.add("is-down");
    };
    const end = () => {
      if (!down) return;
      down = false;
      el.classList.remove("is-dragging");
      cur.classList.remove("is-down");
    };
    // Um arraste não deve abrir a página da obra.
    const click = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", start);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", end);
    el.addEventListener("click", click, true);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", start);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      el.removeEventListener("click", click, true);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.children[0] as HTMLElement | undefined;
    const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  if (!items.length) return null;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="relative">
      <span ref={cursor} aria-hidden className="drag-cursor">
        <span>Arraste</span>
      </span>
      <ul ref={track} aria-label="Autoras e suas obras" className="author-track">
        {items.map((b, i) => {
          const author = b.authors.map((a) => a.name).join(" e ");
          return (
            <li key={b.id} className={`author-card reveal author-card--${i % 3}`} style={{ "--i": i % 4 } as React.CSSProperties}>
              <Link href={`/livros/${b.slug}`} draggable={false} className="group block focus-visible:outline-offset-8">
                <span className="author-photo">
                  <Image
                    src={b.portrait_url!}
                    alt={b.portrait_alt || `${author} com o livro ${b.title}`}
                    fill
                    draggable={false}
                    sizes="(min-width:1024px) 30vw, (min-width:768px) 40vw, 82vw"
                    className="object-cover"
                    style={{ objectPosition: b.portrait_focus || "50% 40%" }}
                  />
                </span>
                <span className="mt-5 flex items-baseline gap-3 text-[0.68rem] font-semibold tracking-[0.18em] text-muted uppercase">
                  <span className="tabular-nums text-ink">{pad(i + 1)}</span>
                  <span aria-hidden className="h-px w-6 bg-ink/25" />
                  Projeto editorial AEON
                </span>
                <span className="display mt-3 block text-[1.6rem] leading-[1.08] md:text-[1.85rem]">{author}</span>
                <span className="accent mt-1 block text-[1.25rem] text-blue md:text-[1.35rem]">{b.title}</span>
                <span className="link-arrow mt-4 inline-flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.14em] text-ink uppercase">
                  Conhecer a história
                  <span aria-hidden>→</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="wrap mt-4 flex items-center gap-6">
        <p className="w-14 shrink-0 text-[0.78rem] tracking-[0.16em] text-muted tabular-nums" aria-live="polite">
          {pad(index + 1)} / {pad(items.length)}
        </p>
        <div className="relative h-px flex-1 bg-ink/15" aria-hidden>
          <span className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-300" style={{ width: `${Math.max(6, progress * 100)}%` }} />
        </div>
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => go(-1)} aria-label="Autora anterior" className="gallery-btn">
            <span aria-hidden>←</span>
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Próxima autora" className="gallery-btn">
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
