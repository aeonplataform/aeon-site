import Image from "next/image";
import { safeHref, type BioLink, type BioPage } from "@/lib/bio";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Página de links da bio. Componente sem estado: renderiza no servidor em /links
 * e no navegador em /links/previa (prévia do painel), com os mesmos dados.
 */

const SUPABASE_HOST = (() => {
  try {
    return process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).host : "";
  } catch {
    return "";
  }
})();

function Photo({ src, alt, sizes, className, focus, priority }: { src: string; alt: string; sizes: string; className?: string; focus?: string | null; priority?: boolean }) {
  const optimizable = src.startsWith("/") || (SUPABASE_HOST && src.startsWith(`https://${SUPABASE_HOST}/storage/v1/object/public/`));
  const style = { objectPosition: focus || "50% 50%" };
  if (!optimizable) {
    // eslint-disable-next-line @next/next/no-img-element -- endereço externo informado no painel
    return <img src={src} alt={alt} className={`absolute inset-0 h-full w-full object-cover ${className ?? ""}`} style={style} loading={priority ? "eager" : "lazy"} />;
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className ?? ""}`} style={style} />;
}

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={`h-5 w-5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WaIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.13.17 1.74 2.65 4.2 3.72.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z" />
  </svg>
);

/** Linhas de onda do símbolo AEON, em movimento lento. */
function Waves({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 120" preserveAspectRatio="none" className={`bio-waves ${className}`}>
      <path d="M-40 70 C 40 30, 110 110, 200 66 S 360 24, 440 64" />
      <path d="M-40 84 C 50 48, 120 120, 210 80 S 370 40, 440 80" />
      <path d="M-40 98 C 60 66, 130 128, 220 94 S 380 58, 440 96" />
    </svg>
  );
}

function WhatsAppCard({ link, number, i }: { link: BioLink; number: string; i: number }) {
  const href = whatsappUrl(number, link.wa_message || "Olá! Vim pelo Instagram da AEON e gostaria de conversar com a equipe.");
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-bio-link={link.slug}
      data-bio-kind="whatsapp"
      className="bio-in bio-press group relative flex min-h-[84px] items-center gap-4 overflow-hidden rounded-[22px] bg-ink px-5 py-4 text-cream shadow-[0_18px_40px_-22px_rgba(23,60,86,0.8)]"
      style={{ "--i": i } as React.CSSProperties}
    >
      <span aria-hidden className="bio-sheen" />
      <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream/10 ring-1 ring-cream/25">
        <WaIcon />
      </span>
      <span className="relative min-w-0 flex-1">
        <span className="block font-title text-[1.08rem] leading-tight font-semibold tracking-[-0.01em]">{link.title}</span>
        {link.subtitle && <span className="mt-1 block text-[0.86rem] leading-snug text-cream/75">{link.subtitle}</span>}
      </span>
      <Arrow className="relative shrink-0 text-sand transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:translate-x-1" />
    </a>
  );
}

function FeatureCard({ link, i, flip, priority }: { link: BioLink; i: number; flip: boolean; priority: boolean }) {
  const href = safeHref(link.href);
  if (!href) return null;
  const external = href.startsWith("https://");
  return (
    <a
      href={href}
      data-bio-link={link.slug}
      data-bio-kind="destaque"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`bio-in bio-press group relative block ${flip ? "ml-3" : "mr-3"}`}
      style={{ "--i": i } as React.CSSProperties}
    >
      {/* bloco de areia deslocado: composição assimétrica */}
      <span aria-hidden className={`absolute top-6 bottom-[-12px] w-[78%] rounded-[26px] bg-sand-light ${flip ? "left-[-12px]" : "right-[-12px]"}`} />
      <span className="relative block overflow-hidden rounded-[24px] bg-cream ring-1 ring-ink/8 shadow-[0_24px_50px_-34px_rgba(23,60,86,0.55)]">
        {link.image_url && (
          <span className="bio-photo relative block aspect-[3/2] overflow-hidden">
            <Photo src={link.image_url} alt={link.image_alt || ""} sizes="(max-width: 520px) 92vw, 460px" focus={link.image_focus} priority={priority} className="transition-transform duration-[1.6s] ease-[var(--ease-editorial)] group-hover:scale-[1.035]" />
            <svg aria-hidden viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute right-0 bottom-[-1px] left-0 h-7 w-full text-cream">
              <path d="M0 40 V24 C 70 8, 120 36, 200 22 S 330 4, 400 18 V40 Z" fill="currentColor" />
            </svg>
          </span>
        )}
        <span className="block px-6 pt-4 pb-6">
          {link.eyebrow && <span className="eyebrow block text-blue">{link.eyebrow}</span>}
          <span className="mt-3 block font-accent text-[1.62rem] leading-[1.12] tracking-[-0.01em] text-ink">{link.title}</span>
          {link.subtitle && <span className="mt-3 block text-[0.95rem] leading-relaxed text-muted">{link.subtitle}</span>}
          {link.cta_label && (
            <span className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-full bg-sky px-6 text-[0.8rem] font-semibold tracking-[0.08em] text-white uppercase transition-colors duration-300 group-hover:bg-blue">
              {link.cta_label}
              <Arrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          )}
        </span>
      </span>
    </a>
  );
}

function PathRow({ link, n, i }: { link: BioLink; n: number; i: number }) {
  const href = safeHref(link.href);
  if (!href) return null;
  const external = href.startsWith("https://");
  return (
    <li className="bio-in" style={{ "--i": i } as React.CSSProperties}>
      <a
        href={href}
        data-bio-link={link.slug}
        data-bio-kind="caminho"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="bio-press group flex min-h-[76px] items-center gap-4 border-b border-ink/12 py-4"
      >
        <span className="w-8 shrink-0 self-start pt-[3px] font-accent text-[1.05rem] text-pale italic">{String(n).padStart(2, "0")}</span>
        <span className="min-w-0 flex-1">
          {link.eyebrow && <span className="mb-1 block text-[0.66rem] font-semibold tracking-[0.2em] text-brown uppercase">{link.eyebrow}</span>}
          <span className="block font-title text-[1.12rem] leading-tight font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-blue">{link.title}</span>
          {link.subtitle && <span className="mt-1 block text-[0.88rem] leading-snug text-muted">{link.subtitle}</span>}
        </span>
        {link.image_url ? (
          <span className="relative h-16 w-12 shrink-0 rotate-[3deg] overflow-hidden rounded-[6px] shadow-[0_10px_22px_-12px_rgba(23,60,86,0.6)] transition-transform duration-500 group-hover:rotate-0">
            <Photo src={link.image_url} alt={link.image_alt || ""} sizes="64px" focus={link.image_focus} />
          </span>
        ) : (
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ring-ink/15 text-ink transition-all duration-500 group-hover:bg-ink group-hover:text-cream">
            <Arrow className="h-4 w-4" />
          </span>
        )}
      </a>
    </li>
  );
}

function Gallery({ title, images, i }: { title: string; images: BioPage["gallery"]; i: number }) {
  if (!images.length) return null;
  const loop = [...images, ...images];
  return (
    <section aria-label={title} className="bio-in mt-16" style={{ "--i": i } as React.CSSProperties}>
      <p className="eyebrow px-6 text-blue">{title}</p>
      <div className="bio-marquee mt-6 overflow-hidden" tabIndex={0} aria-label="Galeria de obras e autoras">
        <ul className="bio-track flex w-max items-start gap-3 px-6">
          {loop.map((img, k) => (
            <li
              key={`${img.src}-${k}`}
              aria-hidden={k >= images.length || undefined}
              className={`relative shrink-0 overflow-hidden rounded-[14px] bg-mist ${k % 3 === 0 ? "h-[230px] w-[164px]" : k % 3 === 1 ? "mt-8 h-[190px] w-[142px]" : "mt-3 h-[210px] w-[150px]"}`}
            >
              <Photo src={img.src} alt={k >= images.length ? "" : img.alt} sizes="170px" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BioView({ page, links, whatsapp, instagram }: { page: BioPage; links: BioLink[]; whatsapp: string; instagram: string }) {
  const top = links.filter((l) => l.kind !== "caminho");
  const paths = links.filter((l) => l.kind === "caminho");
  let i = 3;
  let features = 0;
  const handle = instagram.replace(/^@/, "");
  return (
    <div className="bio-root paper relative min-h-dvh overflow-hidden">
      <div aria-hidden className="bio-sky absolute inset-x-0 top-0 h-[460px]" />
      <Waves className="absolute top-[104px] left-0 h-[112px] w-full text-pale/60" />

      <div className="relative mx-auto w-full max-w-[480px] pb-14">
        <header className="px-6 pt-10">
          <div className="bio-in flex items-center justify-between" style={{ "--i": 0 } as React.CSSProperties}>
            <Image src="/images/aeon-logo.png" alt="AEON" width={416} height={149} priority className="h-[34px] w-auto" />
            <span className="text-right text-[0.62rem] leading-[1.5] font-semibold tracking-[0.24em] text-ink/70 uppercase">
              {page.signature.replace(/\.$/, "")}
            </span>
          </div>
          <h1 className="bio-in mt-14 font-accent text-[2.55rem] leading-[1.02] tracking-[-0.02em] text-ink" style={{ "--i": 1 } as React.CSSProperties}>
            {page.tagline.replace(/forma\.?$/i, "").trim()} {/forma\.?$/i.test(page.tagline) ? <em className="text-sky">forma.</em> : null}
          </h1>
          <p className="bio-in mt-5 max-w-[34ch] text-[1rem] leading-relaxed text-text" style={{ "--i": 2 } as React.CSSProperties}>
            {page.intro}
          </p>
        </header>

        <div className="mt-9 flex flex-col gap-7 px-5">
          {top.map((l) => {
            const idx = i++;
            if (l.kind === "whatsapp") return <WhatsAppCard key={l.id} link={l} number={whatsapp} i={idx} />;
            const flip = features++ % 2 === 1;
            return <FeatureCard key={l.id} link={l} i={idx} flip={flip} priority={features === 1} />;
          })}
        </div>

        {paths.length > 0 && (
          <nav aria-label={page.paths_title} className="mt-14 px-6">
            <div className="bio-in flex items-center gap-4" style={{ "--i": i++ } as React.CSSProperties}>
              <p className="eyebrow shrink-0 text-blue">{page.paths_title}</p>
              <span aria-hidden className="h-px flex-1 bg-ink/12" />
            </div>
            <ol className="mt-2">
              {paths.map((l, n) => (
                <PathRow key={l.id} link={l} n={n + 1} i={i++} />
              ))}
            </ol>
          </nav>
        )}

        <Gallery title={page.gallery_title} images={page.gallery} i={i++} />

        <footer className="bio-in mt-16 px-6 text-center" style={{ "--i": i++ } as React.CSSProperties}>
          <Waves className="mx-auto h-[46px] w-[160px] text-sky/70" />
          <p className="mx-auto mt-4 max-w-[22ch] font-accent text-[1.7rem] leading-[1.18] text-ink italic">{page.closing}</p>
          <div className="mt-10 flex flex-col items-center gap-3 text-[0.78rem] text-muted">
            {handle && (
              <a href={`https://www.instagram.com/${handle}/`} className="min-h-11 py-3 tracking-[0.12em] uppercase hover:text-ink" data-bio-link="instagram" data-bio-kind="rodape">
                @{handle}
              </a>
            )}
            <span>
              AEON · {page.signature}{" "}
              <a href="/privacidade" className="inline-block py-3 underline underline-offset-4 hover:text-ink">
                Privacidade
              </a>
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
