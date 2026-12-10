import Image from "next/image";
import Link from "next/link";
import { METHOD, OUTCOMES } from "@/lib/content";
import type { Book } from "@/lib/types";

const CARRIED = [
  { label: "Ministrações", x: "4%", y: "6%", r: "-4deg" },
  { label: "Cadernos", x: "58%", y: "2%", r: "3deg" },
  { label: "Esboços", x: "66%", y: "40%", r: "-2deg" },
  { label: "Áudios", x: "0%", y: "52%", r: "5deg" },
  { label: "Estudos", x: "40%", y: "78%", r: "-5deg" },
  { label: "Conhecimentos", x: "2%", y: "86%", r: "2deg" },
];

/**
 * "Do que você carrega ao que você pode construir."
 * Três atos lidos de relance: materiais soltos, a onda do Método AEON e as obras que nascem.
 */
export function Transformation({ books }: { books: Book[] }) {
  const covers = books.filter((b) => b.cover_url).slice(0, 3);
  return (
    <section className="paper overflow-hidden">
      <div className="wrap py-24 md:py-36">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow">Transformação</p>
          <h2 className="display h-section mt-6">
            Do que você carrega ao que você pode <em>construir.</em>
          </h2>
        </div>

        <div className="reveal transform-flow mt-16 grid items-center gap-14 lg:mt-24 lg:grid-cols-[1fr_minmax(180px,0.7fr)_1fr] lg:gap-6">
          {/* Ato 1: o que você carrega */}
          <figure className="relative mx-auto aspect-[4/5] w-full max-w-[380px]">
            <div className="absolute inset-[14%_18%_10%_10%] rotate-[-3deg] overflow-hidden shadow-[0_30px_60px_-30px_rgba(23,60,86,0.45)]">
              <Image src="/images/marca/journal.webp" alt="" fill sizes="300px" className="object-cover" />
            </div>
            <div className="absolute inset-[30%_4%_0_40%] rotate-[4deg] overflow-hidden shadow-[0_30px_60px_-30px_rgba(23,60,86,0.45)]">
              <Image src="/images/marca/pages.webp" alt="" fill sizes="220px" className="object-cover" />
            </div>
            <ul aria-label="O que você pode trazer">
              {CARRIED.map((c, i) => (
                <li
                  key={c.label}
                  style={{ left: c.x, top: c.y, "--r": c.r, "--i": i } as React.CSSProperties}
                  className="scatter-chip serif absolute bg-paper/95 px-3.5 py-1.5 text-[0.98rem] text-ink shadow-[0_8px_24px_-12px_rgba(23,60,86,0.35)]"
                >
                  {c.label}
                </li>
              ))}
            </ul>
            <figcaption className="eyebrow absolute -bottom-10 left-0 text-muted">O que você carrega</figcaption>
          </figure>

          {/* Ato 2: a onda do método */}
          <div className="relative mx-auto flex w-full max-w-[220px] flex-col items-center lg:max-w-none">
            <svg viewBox="0 0 240 120" className="draw hidden h-auto w-full lg:block" aria-hidden>
              <path
                d="M4 60 C 40 10, 80 10, 120 60 S 200 110, 236 60"
                pathLength={1}
                fill="none"
                stroke="url(#wave)"
                strokeWidth="2"
              />
              <defs>
                <linearGradient id="wave" x1="0" x2="1">
                  <stop offset="0" stopColor="#8eaac4" />
                  <stop offset="0.5" stopColor="#254b64" />
                  <stop offset="1" stopColor="#734221" />
                </linearGradient>
              </defs>
            </svg>
            <svg viewBox="0 0 60 200" className="draw h-40 w-auto lg:hidden" aria-hidden>
              <path d="M30 4 C 0 50, 0 70, 30 100 S 60 150, 30 196" pathLength={1} fill="none" stroke="#5989aa" strokeWidth="2" />
            </svg>
            <ol className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[0.72rem] tracking-[0.16em] text-ink uppercase">
              {METHOD.map((m, i) => (
                <li key={m.n} className="flow-step" style={{ "--i": i } as React.CSSProperties}>
                  {m.name}
                </li>
              ))}
            </ol>
            <Link href="/metodo" className="accent mt-4 text-[1.2rem] text-blue hover:text-ink">
              Método AEON
            </Link>
          </div>

          {/* Ato 3: o que pode nascer */}
          <figure className="relative mx-auto aspect-[4/5] w-full max-w-[380px]">
            {covers.map((b, i) => (
              <div
                key={b.id}
                className="born absolute overflow-hidden shadow-[0_30px_60px_-28px_rgba(23,60,86,0.55)]"
                style={
                  {
                    inset: ["4% 30% 26% 4%", "18% 4% 12% 38%", "46% 40% 0 14%"][i],
                    "--i": i,
                  } as React.CSSProperties
                }
              >
                <Image src={b.cover_url!} alt={`${b.title}, obra desenvolvida com a AEON`} fill sizes="240px" className="object-cover" />
              </div>
            ))}
            <figcaption className="eyebrow absolute -bottom-10 left-0 text-muted">O que pode nascer</figcaption>
          </figure>
        </div>

        <ul className="reveal mx-auto mt-24 flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-3">
          {OUTCOMES.map((o) => (
            <li key={o} className="display text-[1.5rem] text-ink md:text-[2rem]">
              {o}
            </li>
          ))}
        </ul>
        <p className="reveal mx-auto mt-6 max-w-xl text-center text-muted">
          O formato vem depois da mensagem. Às vezes ela pede um livro. Às vezes pede um curso, uma série de conteúdos ou um
          projeto que ainda nem tem nome.
        </p>
      </div>
    </section>
  );
}
