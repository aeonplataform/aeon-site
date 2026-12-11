import Image from "next/image";
import Link from "next/link";
import { FOUNDERS_LETTER } from "@/lib/content";
import type { Settings } from "@/lib/types";

/** Carta dos fundadores com a fotografia real da fundadora. */
export function FoundersLetter({ settings, full = false, index }: { settings: Settings; full?: boolean; index?: string }) {
  const paragraphs = full ? FOUNDERS_LETTER : [FOUNDERS_LETTER[0], FOUNDERS_LETTER[2], FOUNDERS_LETTER[5]];
  const first = settings.founder_name.split(" ")[0];
  const couple = settings.cofounder_name && settings.founders_photo_url;
  const photo = full || !couple
    ? {
        src: settings.founder_photo_url || "/images/larissa-juliana.webp",
        alt: `${settings.founder_name}, fundadora da AEON`,
        caption: `${settings.founder_name}${settings.cofounder_name ? ", cofundadora da AEON" : ", fundadora da AEON"}`,
      }
    : {
        src: settings.founders_photo_url,
        alt: `${settings.founder_name.split(" ")[0]} e ${settings.cofounder_name}, fundadores da AEON`,
        caption: `${settings.founder_name.split(" ")[0]} e ${settings.cofounder_name}, fundadores da AEON`,
      };
  const signature = settings.cofounder_name ? `${first} e ${settings.cofounder_name}` : settings.founder_name;
  return (
    <section className="paper">
      <div className={`wrap grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14 ${full ? "py-24 md:py-36" : "py-20 md:py-28"}`}>
        <figure className="reveal lg:sticky lg:top-28 lg:col-span-5">
          <div className={`relative overflow-hidden bg-mist ${full ? "aspect-[4/5]" : "aspect-[7/8]"}`}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-4 flex items-center gap-3 text-sm text-muted">
            <span aria-hidden className="h-px w-8 bg-ink/30" />
            {photo.caption}
          </figcaption>
        </figure>
        <div className="reveal lg:col-span-6 lg:col-start-7">
          <p className="eyebrow">{index ? `${index} · ` : ""}Carta dos fundadores</p>
          <h2 className="display h-section mt-6">
            Existe uma convicção que deu origem a <em>tudo isso.</em>
          </h2>
          <div className="serif mt-10 space-y-6 text-[1.2rem] leading-relaxed text-ink md:text-[1.32rem]">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-10 text-muted">Com propósito,</p>
          <p className="accent mt-1 text-[2.2rem] text-ink">{signature}</p>
          <p className="text-sm text-muted">{settings.cofounder_name ? "Fundadores da AEON" : "Fundadora da AEON"}</p>
          {!full && (
            <Link href="/sobre" className="link-line mt-10 inline-block text-sm tracking-[0.12em] text-ink uppercase">
              Conheça quem está por trás da AEON
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
