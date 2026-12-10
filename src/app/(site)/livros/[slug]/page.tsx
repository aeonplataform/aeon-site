import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TrackedLink } from "@/components/site/TrackedLink";
import { BookCard, BookCover, FinalCta, SectionLabel, authorsOf } from "@/components/site/ui";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { getBook, getBooks, getSettings } from "@/lib/data";
import { SITE_URL } from "@/lib/env";
import { BOOK_STATUS_LABEL } from "@/lib/types";

export const revalidate = 60;

export async function generateStaticParams() {
  const books = await getBooks();
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBook(slug);
  if (!book) return {};
  const description =
    book.synopsis?.slice(0, 160) || `${book.title}${book.authors.length ? `, de ${authorsOf(book)}` : ""}. Uma obra AEON.`;
  return {
    title: book.title,
    description,
    alternates: { canonical: `/livros/${book.slug}` },
    openGraph: { title: book.title, description, images: book.cover_url ? [{ url: book.cover_url }] : undefined },
  };
}

export default async function LivroPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [book, books, settings] = await Promise.all([getBook(slug), getBooks(), getSettings()]);
  if (!book) notFound();
  const others = books.filter((b) => b.id !== book.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: book.authors.map((a) => ({ "@type": "Person", name: a.name })),
    publisher: { "@type": "Organization", name: "AEON" },
    image: book.cover_url ? new URL(book.cover_url, SITE_URL).toString() : undefined,
    description: book.synopsis || undefined,
    genre: book.category || undefined,
    url: `${SITE_URL}/livros/${book.slug}`,
  };

  const waMessage = `Olá! Vi o livro "${book.title}" no site da AEON e gostaria de mais informações.`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="paper">
        <div className="wrap grid gap-12 pt-8 pb-20 md:pt-14 lg:grid-cols-12 lg:gap-16 lg:pb-28">
          <div className="rise lg:col-span-5">
            <BookCover book={book} priority sizes="(min-width:1024px) 40vw, 100vw" />
          </div>
          <div className="rise rise-delay lg:col-span-6 lg:col-start-7 lg:self-center">
            <nav aria-label="Trilha" className="text-xs tracking-[0.18em] text-muted uppercase">
              <Link href="/livros" className="hover:text-ink">
                Livros
              </Link>
              {book.category && <span> · {book.category}</span>}
            </nav>
            {book.status && <p className="eyebrow mt-8">{BOOK_STATUS_LABEL[book.status]}</p>}
            <h1 className="display h-section mt-5">{book.title}</h1>
            {book.subtitle && <p className="display mt-4 text-[1.4rem] text-muted italic">{book.subtitle}</p>}
            {book.authors.length > 0 && <p className="mt-6 text-lg text-ink">{authorsOf(book)}</p>}
            {book.synopsis && (
              <div className="prose-aeon mt-8 text-muted">
                {book.synopsis.split(/\n{2,}/).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              {book.purchase_url && (
                <TrackedLink
                  href={book.purchase_url}
                  external
                  event="book_interest"
                  params={{ book: book.slug, action: "compra" }}
                  className="btn btn-primary"
                >
                  Comprar o livro
                </TrackedLink>
              )}
              <WhatsAppLink
                number={settings.whatsapp}
                message={waMessage}
                origin={`livro_${book.slug}`}
                className={book.purchase_url ? "btn btn-ghost" : "btn btn-primary"}
              >
                Tenho interesse nesta obra
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>

      {book.gallery.length > 0 && (
        <section className="bg-cream">
          <div className="wrap py-20 md:py-28">
            <SectionLabel>Registros</SectionLabel>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {book.gallery.map((src, i) => (
                <div key={src} className={`reveal relative aspect-[4/5] overflow-hidden ${i % 3 === 1 ? "lg:mt-12" : ""}`}>
                  <Image src={src} alt={`${book.title}, registro ${i + 1}`} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {book.authors.some((a) => a.bio) && (
        <section>
          <div className="wrap py-20 md:py-28">
            <SectionLabel>Sobre a autora</SectionLabel>
            {book.authors
              .filter((a) => a.bio)
              .map((a) => (
                <div key={a.id} className="mt-10 grid gap-8 md:grid-cols-12 md:items-center">
                  {a.photo_url && (
                    <div className="relative aspect-square w-40 overflow-hidden md:col-span-3 md:w-full">
                      <Image src={a.photo_url} alt={a.name} fill sizes="240px" className="object-cover" />
                    </div>
                  )}
                  <div className="md:col-span-8 md:col-start-5">
                    <h2 className="display text-[1.94rem]">{a.name}</h2>
                    <p className="mt-4 text-muted">{a.bio}</p>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="border-t border-line">
          <div className="wrap py-20 md:py-28">
            <SectionLabel>Outras obras</SectionLabel>
            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((b) => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCta title="A próxima obra pode ser a sua." />
    </>
  );
}
