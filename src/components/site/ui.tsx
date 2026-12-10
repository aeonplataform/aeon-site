import Image from "next/image";
import Link from "next/link";
import type { Book } from "@/lib/types";
import { BOOK_STATUS_LABEL } from "@/lib/types";

export function SectionLabel({ n, children, light = false }: { n?: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${light ? "text-pale" : ""}`}>
      {n && <span className={light ? "text-cream/60" : "text-ink/50"}>{n}</span>}
      <span aria-hidden className={`h-px w-10 ${light ? "bg-pale/50" : "bg-blue/40"}`} />
      {children}
    </p>
  );
}

export function PageHero({ label, title, children }: { label: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="paper border-b border-line">
      <div className="wrap pt-14 pb-16 md:pt-24 md:pb-24">
        <div className="rise max-w-4xl">
          <SectionLabel>{label}</SectionLabel>
          <h1 className="display h-hero mt-7">{title}</h1>
          {children && <div className="lead mt-8 max-w-2xl">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function authorsOf(book: Book) {
  return book.authors.map((a) => a.name).join(", ");
}

export function BookCover({
  book,
  sizes = "(min-width: 1024px) 25vw, 60vw",
  priority = false,
}: {
  book: Book;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-mist">
      {book.cover_url ? (
        <Image
          src={book.cover_url}
          alt={`Capa do livro ${book.title}${book.authors.length ? `, de ${authorsOf(book)}` : ""}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-editorial)] group-hover:scale-[1.035]"
        />
      ) : (
        <div className="flex h-full items-center justify-center p-8 text-center">
          <span className="display text-[1.65rem]">{book.title}</span>
        </div>
      )}
    </div>
  );
}

export function BookCard({ book, priority }: { book: Book; priority?: boolean }) {
  return (
    <Link href={`/livros/${book.slug}`} className="group block">
      <BookCover book={book} priority={priority} />
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="display text-[1.36rem] leading-tight">{book.title}</h3>
          {book.authors.length > 0 && <p className="mt-1 text-sm text-muted">{authorsOf(book)}</p>}
        </div>
        {(book.status || book.category) && (
          <p className="eyebrow shrink-0 pt-2 text-[0.62rem]">
            {book.status ? BOOK_STATUS_LABEL[book.status] : book.category}
          </p>
        )}
      </div>
    </Link>
  );
}

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 md:py-7">
            <span className="display text-[1.19rem] leading-snug md:text-[1.41rem]">{item.q}</span>
            <span
              aria-hidden
              className="relative mt-3 h-3 w-3 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-px before:w-3 before:bg-ink after:absolute after:top-0 after:left-1/2 after:h-3 after:w-px after:bg-ink after:transition-transform after:duration-300 group-open:after:scale-y-0"
            />
          </summary>
          <p className="max-w-3xl pb-7 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FinalCta({
  title = "O que você deseja deixar para as próximas gerações?",
  text = "Talvez exista em você uma mensagem que ainda não encontrou forma. A gente caminha com você até ela ganhar corpo.",
  cta = "Quero dar forma à minha mensagem",
  href = "/publique",
  secondary,
}: {
  title?: string;
  text?: string;
  cta?: string;
  href?: string;
  secondary?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-deep text-cream">
      <Image
        src="/images/marca/ondas-recorte.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25 mix-blend-luminosity"
      />
      <div className="wrap relative py-24 md:py-36">
        <div className="reveal max-w-3xl">
          <h2 className="display h-section text-cream">{title}</h2>
          <p className="mt-7 max-w-xl text-lg text-cream/80">{text}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={href} className="btn btn-light">
              {cta}
            </Link>
            {secondary}
          </div>
        </div>
      </div>
    </section>
  );
}
