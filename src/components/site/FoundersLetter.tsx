import Image from "next/image";
import Link from "next/link";
import { FOUNDERS_LETTER } from "@/lib/content";
import type { Settings } from "@/lib/types";

/** Carta dos fundadores com a fotografia real da fundadora. */
export function FoundersLetter({ settings, full = false }: { settings: Settings; full?: boolean }) {
  const paragraphs = full ? FOUNDERS_LETTER : [FOUNDERS_LETTER[0], FOUNDERS_LETTER[2], FOUNDERS_LETTER[5]];
  const first = settings.founder_name.split(" ")[0];
  const signature = settings.cofounder_name ? `${first} e ${settings.cofounder_name}` : settings.founder_name;
  return (
    <section className="paper">
      <div className="wrap grid gap-14 py-24 md:py-36 lg:grid-cols-12 lg:items-start">
        <div className="reveal lg:sticky lg:top-28 lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-mist">
            <Image
              src={full ? "/images/marca/caixa-aeon.webp" : settings.founder_photo_url || "/images/larissa-juliana.webp"}
              alt={full ? "Embalagem AEON preparada para a entrega de uma obra" : `${settings.founder_name}, fundadora da AEON`}
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-4 text-sm text-muted">
            {full
              ? "Cada obra é cuidada até o dia da entrega."
              : `${settings.founder_name}${settings.cofounder_name ? `, cofundadora da AEON com ${settings.cofounder_name}` : ", fundadora da AEON"}`}
          </p>
        </div>
        <div className="reveal lg:col-span-6 lg:col-start-7">
          <p className="eyebrow">Carta dos fundadores</p>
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
