import Image from "next/image";

/**
 * Esteira de fotografias reais (lançamentos, entregas, detalhes das obras).
 * Movimento horizontal lento e contínuo em CSS; pausa ao passar o mouse ou focar.
 * Com movimento reduzido, vira uma faixa estática que pode ser rolada.
 */
export function PhotoStrip({ images }: { images: string[] }) {
  const loop = [...images, ...images];
  return (
    <section aria-label="Mensagens encontrando forma" className="photo-strip overflow-hidden bg-cream pb-16 md:pb-24">
      <div className="wrap mb-6 flex items-baseline justify-between gap-6 md:mb-8">
        <p className="eyebrow">Mensagens encontrando forma</p>
        <p className="hidden text-[0.72rem] tracking-[0.16em] text-muted uppercase sm:block">Lançamentos · Entregas · Detalhes</p>
      </div>
      <div className="strip-viewport">
        <ul className="strip-track">
          {loop.map((src, i) => (
            <li key={`${src}-${i}`} aria-hidden={i >= images.length || undefined} className={`strip-item strip-item--${i % 3}`}>
              <Image src={src} alt="" fill sizes="(min-width:768px) 22vw, 46vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
