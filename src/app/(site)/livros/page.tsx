import Image from "next/image";
import Link from "next/link";
import { ClosingPaths, authorsOf } from "@/components/site/ui";
import { getBooks, getSettings } from "@/lib/data";
import type { Book } from "@/lib/types";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;

export const generateMetadata = () =>
  pageMeta({
    title: "Obras e autoras",
    description: "Portfólio editorial da AEON: mensagens que ganharam forma e seguem alcançando pessoas.",
    path: "/livros",
  });

function Work({ book, size = "md", priority }: { book: Book; size?: "lg" | "md"; priority?: boolean }) {
  const author = book.authors[0];
  return (
    <Link href={`/livros/${book.slug}`} className="group block">
      <span className="relative block aspect-[4/5] overflow-hidden bg-mist">
        {book.cover_url && (
          <Image
            src={book.cover_url}
            alt={`${book.title}${book.authors.length ? `, de ${authorsOf(book)}` : ""}`}
            fill
            priority={priority}
            sizes={size === "lg" ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 33vw, 50vw"}
            className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
          />
        )}
        <span aria-hidden className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/10" />
      </span>
      <span className="mt-5 flex items-center gap-4">
        {author?.photo_url && (
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
            <Image src={author.photo_url} alt="" fill sizes="44px" className="object-cover" />
          </span>
        )}
        <span>
          <span className={`display block leading-tight ${size === "lg" ? "text-[2rem] md:text-[2.6rem]" : "text-[1.45rem]"}`}>
            {book.title}
          </span>
          {book.authors.length > 0 && <span className="mt-1 block text-sm text-muted">{authorsOf(book)}</span>}
        </span>
      </span>
    </Link>
  );
}

export default async function Livros() {
  const [books, s] = await Promise.all([getBooks(), getSettings()]);
  const ordered = [...books].sort((a, b) => Number(b.featured) - Number(a.featured));
  const [lead, ...rest] = ordered;

  return (
    <>
      <section className="paper">
        <div className="wrap pt-12 pb-16 md:pt-24 md:pb-24">
          <p className="rise eyebrow">Portfólio editorial</p>
          <h1 className="rise rise-delay display h-hero mt-7 max-w-5xl">
            Mensagens que ganharam <em>forma.</em>
          </h1>
          <p className="rise rise-delay lead mt-8 max-w-2xl text-muted">
            Cada capa guarda uma voz, uma história e algo que Deus confiou a alguém. Estas obras nasceram no ecossistema AEON e
            seguem alcançando pessoas.
          </p>
        </div>
      </section>

      {lead ? (
        <section className="paper">
          <div className="wrap pb-24 md:pb-36">
            <div className="reveal grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <Work book={lead} size="lg" priority />
              </div>
              <div className="lg:col-span-4 lg:col-start-9 lg:pb-24">
                {rest[0] && <Work book={rest[0]} priority />}
              </div>
            </div>
            <div className="mt-20 grid grid-cols-2 gap-x-5 gap-y-16 md:mt-28 md:gap-x-10 lg:grid-cols-3">
              {rest.slice(1).map((b, i) => (
                <div key={b.id} className={`reveal ${i % 3 === 1 ? "lg:mt-24" : ""} ${i % 3 === 2 ? "lg:mt-10" : ""}`}>
                  <Work book={b} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="wrap py-24">
          <p className="text-muted">As obras estão sendo atualizadas.</p>
        </section>
      )}

      <ClosingPaths
        whatsapp={s.whatsapp}
        message={s.wa_msg_publicacao}
        origin="obras_final"
        title="A próxima mensagem a ganhar forma pode ser a sua."
        text="Você não precisa chegar com um livro pronto. Chegue com o que você carrega."
      />
    </>
  );
}
