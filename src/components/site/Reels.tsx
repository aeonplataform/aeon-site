"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

export type Reel = { id: string; url: string; poster?: string | null; title: string; caption?: string | null };

function embedUrl(url: string) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const id = u.pathname.startsWith("/shorts/") ? u.pathname.split("/")[2] : u.searchParams.get("v") || u.pathname.split("/").pop();
      return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    }
    if (u.hostname === "youtu.be") return `https://www.youtube-nocookie.com/embed${u.pathname}?autoplay=1&rel=0`;
    if (u.hostname.includes("vimeo.com")) return `https://player.vimeo.com/video/${u.pathname.split("/").filter(Boolean).pop()}?autoplay=1`;
    return null;
  } catch {
    return null;
  }
}

/** Galeria de vídeos verticais. Nada toca sozinho; o vídeo abre numa janela dentro do site. */
export function Reels({ items }: { items: Reel[] }) {
  const [open, setOpen] = useState<Reel | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  if (!items.length) return null;
  const embed = open ? embedUrl(open.url) : null;

  return (
    <>
      <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 scroll-px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-4">
        {items.map((r) => (
          <li key={r.id} className="w-[64vw] max-w-[260px] shrink-0 snap-start md:w-auto md:max-w-none">
            <button
              type="button"
              onClick={() => {
                setOpen(r);
                track("video_open", { video: r.title });
              }}
              className="group relative block aspect-[9/16] w-full overflow-hidden bg-deep text-left"
              aria-label={`Assistir: ${r.title}`}
            >
              {r.poster ? (
                <Image src={r.poster} alt="" fill sizes="(min-width:1024px) 22vw, 60vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-[1.04]" />
              ) : !embedUrl(r.url) ? (
                <video src={`${r.url}#t=0.5`} preload="metadata" muted playsInline className="absolute inset-0 h-full w-full object-cover" aria-hidden />
              ) : null}
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <span aria-hidden className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream/90 text-ink transition-transform duration-500 group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="absolute inset-x-4 bottom-4 text-cream">
                <span className="display block text-[1.15rem] leading-tight">{r.title}</span>
                {r.caption && <span className="mt-1 block text-sm text-cream/80">{r.caption}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
        className="m-auto h-[min(88svh,860px)] max-h-none w-auto max-w-[94vw] bg-transparent p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
        aria-label={open?.title ?? "Vídeo"}
      >
        {open && (
          <div className="relative flex h-full flex-col">
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream text-ink"
              aria-label="Fechar vídeo"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <div className="aspect-[9/16] h-full max-w-full bg-black">
              {embed ? (
                <iframe src={embed} title={open.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" className="h-full w-full" />
              ) : (
                <video src={open.url} poster={open.poster ?? undefined} controls autoPlay playsInline className="h-full w-full object-contain" />
              )}
            </div>
            {open.caption && <p className="mt-3 text-center text-sm text-cream">{open.caption}</p>}
          </div>
        )}
      </dialog>
    </>
  );
}
