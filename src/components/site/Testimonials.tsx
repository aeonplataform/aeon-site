import Image from "next/image";
import type { Testimonial } from "@/lib/types";
import { Reels, type Reel } from "./Reels";

const KIND_LABEL: Record<Testimonial["kind"], string> = {
  depoimento: "Depoimento",
  video: "Vídeo",
  foto: "Registro",
  bastidores: "Bastidores",
  lancamento: "Lançamento",
};

export function testimonialReels(items: Testimonial[]): Reel[] {
  return items
    .filter((t) => t.video_url)
    .map((t) => ({ id: t.id, url: t.video_url!, poster: t.poster_url || t.image_url, title: t.author_name, caption: t.author_role }));
}

/** Prova social: só aparece com material real e autorizado, cadastrado no painel. */
export function Testimonials({
  items,
  title = "O momento em que uma mensagem se torna realidade.",
  label = "Histórias reais",
  tone = "light",
}: {
  items: Testimonial[];
  title?: string;
  label?: string;
  tone?: "light" | "dark";
}) {
  const reels = testimonialReels(items);
  const rest = items.filter((t) => !t.video_url && (t.quote || t.image_url));
  if (!reels.length && !rest.length) return null;
  const dark = tone === "dark";

  return (
    <section className={dark ? "bg-ink text-cream" : "bg-sand-light"}>
      <div className="wrap py-24 md:py-36">
        <div className="reveal max-w-3xl">
          <p className={`eyebrow ${dark ? "text-sand" : ""}`}>{label}</p>
          <h2 className={`display h-section mt-6 ${dark ? "text-cream" : ""}`}>{title}</h2>
        </div>
        {reels.length > 0 && (
          <div className="reveal mt-14">
            <Reels items={reels} />
          </div>
        )}
        {rest.length > 0 && (
          <div className="mt-16 columns-1 gap-8 md:columns-2 lg:columns-3">
            {rest.map((t) => (
              <figure key={t.id} className={`reveal mb-10 break-inside-avoid border-t pt-6 ${dark ? "border-cream/20" : "border-ink/15"}`}>
                <p className={`eyebrow text-[0.62rem] ${dark ? "text-sand" : ""}`}>{KIND_LABEL[t.kind]}</p>
                {t.image_url && (
                  <div className="relative mt-5 aspect-[4/5] overflow-hidden">
                    <Image src={t.image_url} alt={`Registro de ${t.author_name}`} fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
                  </div>
                )}
                {t.quote && <blockquote className="serif mt-5 text-[1.35rem] leading-snug">“{t.quote}”</blockquote>}
                <figcaption className={`mt-4 text-sm ${dark ? "text-cream/70" : "text-muted"}`}>
                  <span className={`font-semibold ${dark ? "text-cream" : "text-ink"}`}>{t.author_name}</span>
                  {t.author_role ? ` · ${t.author_role}` : ""}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
