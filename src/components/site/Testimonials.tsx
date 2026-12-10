import Image from "next/image";
import type { Testimonial } from "@/lib/types";
import { SectionLabel } from "./ui";

function embedUrl(url: string) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v") || u.pathname.split("/").pop();
      return `https://www.youtube-nocookie.com/embed/${id}`;
    }
    if (u.hostname === "youtu.be") return `https://www.youtube-nocookie.com/embed${u.pathname}`;
    if (u.hostname.includes("vimeo.com")) return `https://player.vimeo.com/video/${u.pathname.split("/").filter(Boolean).pop()}`;
    return null;
  } catch {
    return null;
  }
}

const KIND_LABEL: Record<Testimonial["kind"], string> = {
  depoimento: "Depoimento",
  video: "Vídeo",
  foto: "Registro",
  bastidores: "Bastidores",
  lancamento: "Lançamento",
};

export function Testimonials({ items, n }: { items: Testimonial[]; n?: string }) {
  return (
    <section className="bg-cream">
      <div className="wrap py-24 md:py-36">
        <div className="reveal max-w-3xl">
          <SectionLabel n={n}>Histórias reais</SectionLabel>
          <h2 className="display h-section mt-8">Mais do que obras, histórias que acompanhamos de perto.</h2>
        </div>
        <div className="mt-16 columns-1 gap-8 md:columns-2 lg:columns-3">
          {items.map((t) => {
            const embed = t.video_url ? embedUrl(t.video_url) : null;
            return (
              <figure key={t.id} className="reveal mb-8 break-inside-avoid border-t border-ink/15 pt-6">
                <p className="eyebrow text-[0.62rem]">{KIND_LABEL[t.kind]}</p>
                {embed ? (
                  <div className="relative mt-5 aspect-[9/16] max-h-[560px] w-full overflow-hidden bg-ink md:aspect-video">
                    <iframe
                      src={embed}
                      title={`Vídeo de ${t.author_name}`}
                      loading="lazy"
                      allow="encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                ) : t.video_url ? (
                  <video src={t.video_url} controls preload="metadata" playsInline className="mt-5 w-full bg-ink" />
                ) : null}
                {t.image_url && (
                  <div className="relative mt-5 aspect-[4/5] overflow-hidden">
                    <Image src={t.image_url} alt={`Registro de ${t.author_name}`} fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
                  </div>
                )}
                {t.quote && <blockquote className="display mt-5 text-[1.28rem] leading-snug">“{t.quote}”</blockquote>}
                <figcaption className="mt-4 text-sm text-muted">
                  <span className="font-semibold text-ink">{t.author_name}</span>
                  {t.author_role ? ` · ${t.author_role}` : ""}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
