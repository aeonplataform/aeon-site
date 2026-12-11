"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Book } from "@/lib/types";

type Item = Pick<Book, "id" | "slug" | "title" | "portrait_url" | "portrait_alt" | "cover_url" | "authors">;

/**
 * Galeria editorial das autoras com suas obras.
 * Rolagem horizontal nativa (gesto no celular, trackpad e setas no computador),
 * com contador e barra de progresso. Sem bibliotecas externas.
 */
export function AuthorGallery({ items }: { items: Item[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      const cards = Array.from(el.children) as HTMLElement[];
      const left = el.getBoundingClientRect().left;
      let best = 0;
      let dist = Infinity;
      cards.forEach((c, i) => {
        const d = Math.abs(c.getBoundingClientRect().left - left - (parseFloat(getComputedStyle(el).paddingLeft) || 0));
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      setIndex(best);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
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
      <ul
        ref={track}
        aria-label="Autoras e suas obras"
        className="author-track flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 [scrollbar-width:none] md:gap-10 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((b, i) => {
          const author = b.authors.map((a) => a.name).join(" e ");
          return (
            <li key={b.id} className={`author-card reveal w-[78vw] max-w-[30rem] shrink-0 snap-start md:w-[34vw] ${i % 2 ? "md:pt-20" : ""}`} style={{ "--i": i } as React.CSSProperties}>
              <Link href={`/livros/${b.slug}`} className="group block focus-visible:outline-offset-8">
                <span className="author-photo relative block aspect-[4/5] overflow-hidden bg-mist">
                  <Image
                    src={b.portrait_url!}
                    alt={b.portrait_alt || `${author} com o livro ${b.title}`}
                    fill
                    sizes="(min-width:768px) 34vw, 78vw"
                    className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-[1.035]"
                  />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#143650]/45 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  <span className="absolute top-4 left-4 bg-cream/90 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.18em] text-ink uppercase backdrop-blur">
                    Projeto editorial AEON
                  </span>
                </span>
                <span className="mt-6 flex items-start justify-between gap-4">
                  <span>
                    <span className="display block text-[1.5rem] leading-tight md:text-[1.7rem]">{author}</span>
                    <span className="accent mt-1 block text-[1.2rem] text-blue md:text-[1.3rem]">{b.title}</span>
                  </span>
                  <span className="mt-1 text-[0.72rem] tracking-[0.16em] text-muted">{pad(i + 1)}</span>
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-[0.75rem] font-semibold tracking-[0.14em] text-ink uppercase">
                  Conhecer a história
                  <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="wrap mt-6 flex items-center gap-6">
        <p className="w-14 shrink-0 text-[0.78rem] tracking-[0.16em] text-muted tabular-nums" aria-live="polite">
          {pad(index + 1)} / {pad(items.length)}
        </p>
        <div className="relative h-px flex-1 bg-ink/15" aria-hidden>
          <span className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-300" style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </div>
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => go(-1)} aria-label="Autora anterior" className="gallery-btn">
            ←
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Próxima autora" className="gallery-btn">
            →
          </button>
        </div>
      </div>
    </div>
  );
}
