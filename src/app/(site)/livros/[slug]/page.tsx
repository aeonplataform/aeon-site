import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reels } from "@/components/site/Reels";
import { Testimonials, testimonialReels } from "@/components/site/Testimonials";
import { ClosingPaths, authorsOf } from "@/components/site/ui";
import { getBook, getBooks, getSettings, getTestimonials } from "@/lib/data";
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
    book.synopsis?.slice(0, 160) || `${book.title}${book.authors.length ? `, de ${authorsOf(book)}` : ""}. Uma obra desenvolvida com a AEON.`;
  return {
    title: book.title,
    description,
    alternates: { canonical: `/livros/${book.slug}` },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "AEON",
      url: `/livros/${book.slug}`,
      title: book.title,
      description,
      images: [{ url: book.cover_url || "/og/aeon.jpg" }],
    },
    twitter: { card: "summary_large_image", title: book.title, description, images: [book.cover_url || "/og/aeon.jpg"] },
  };
}

function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n{2,}/).map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  );
}

function TextBlock({ label, title, text }: { label: string; title: string; text: string | null }) {
  if (!text) return null;
  return (
    <section className="border-t border-line">
      <div className="wrap grid gap-8 py-20 md:py-28 lg:grid-cols-12">
        <div className="reveal lg:col-span-4">
          <p className="eyebrow">{label}</p>
          <h2 className="display mt-5 text-[2rem] leading-tight md:text-[2.5rem]">{title}</h2>
        </div>
        <div className="reveal prose-aeon serif text-[1.2rem] leading-relaxed text-ink lg:col-span-7 lg:col-start-6">
          <Paragraphs text={text} />
        </div>
      </div>
    </section>
  );
}

function PhotoBlock({ label, title, images, alt }: { label: string; title: string; images: string[]; alt: string }) {
  if (!images.length) return null;
  return (
    <section className="bg-sand-light">
      <div className="wrap py-20 md:py-28">
        <p className="eyebrow">{label}</p>
        <h2 className="display mt-5 text-[2rem] leading-tight md:text-[2.5rem]">{title}</h2>
        <div className={`mt-12 grid gap-5 ${images.length === 1 ? "max-w-3xl" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {images.map((src, i) => (
            <div key={src} className={`reveal relative overflow-hidden ${images.length === 1 ? "aspect-[4/3]" : "aspect-[4/5]"} ${i % 3 === 1 ? "lg:mt-12" : ""}`}>
              <Image src={src} alt={`${alt} ${i + 1}`} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function LivroPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [book, books, settings, allTestimonials] = await Promise.all([getBook(slug), getBooks(), getSettings(), getTestimonials()]);
  if (!book) notFound();
  const others = books.filter((b) => b.id !== book.id).slice(0, 3);
  const testimonials = allTestimonials.filter((t) => t.book_id === book.id);
  const videos = [
    ...book.videos.map((v, i) => ({ id: `${book.id}-v${i}`, url: v.url, poster: v.poster, title: v.caption || book.title, caption: null })),
    ...testimonialReels(testimonials.filter((t) => t.kind === "video" || t.kind === "lancamento")),
  ];
  const authorWithBio = book.authors.filter((a) => a.bio || a.photo_url);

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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="paper">
        <div className="wrap grid gap-12 pt-8 pb-20 md:pt-14 lg:grid-cols-12 lg:gap-16 lg:pb-28">
          <div className="rise lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden bg-mist shadow-[0_40px_80px_-40px_rgba(23,60,86,0.5)]">
              {book.cover_url && (
                <Image
                  src={book.cover_url}
                  alt={`${book.title}${book.authors.length ? `, de ${authorsOf(book)}` : ""}`}
                  fill
                  priority
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover"
                />
              )}
            </div>
          </div>
          <div className="rise rise-delay lg:col-span-5 lg:col-start-8 lg:self-center">
            <nav aria-label="Trilha" className="text-xs tracking-[0.18em] text-muted uppercase">
              <Link href="/livros" className="hover:text-ink">
                Obras
              </Link>
              {book.category && <span> · {book.category}</span>}
            </nav>
            {book.status && <p className="eyebrow mt-8">{BOOK_STATUS_LABEL[book.status]}</p>}
            <h1 className="display h-section mt-5">{book.title}</h1>
            {book.subtitle && <p className="accent mt-4 text-[1.5rem] text-blue">{book.subtitle}</p>}
            {book.authors.length > 0 && (
              <div className="mt-8 flex items-center gap-4">
                {book.authors[0].photo_url && (
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                    <Image src={book.authors[0].photo_url} alt={book.authors[0].name} fill sizes="56px" className="object-cover" />
                  </span>
                )}
                <p className="text-lg text-ink">{authorsOf(book)}</p>
              </div>
            )}
            {book.synopsis && (
              <div className="prose-aeon mt-8 text-muted">
                <Paragraphs text={book.synopsis} />
              </div>
            )}
            <p className="mt-10 text-sm text-muted">Obra desenvolvida no ecossistema AEON.</p>
          </div>
        </div>
      </section>

      {book.portrait_url && (
        <section className="bg-sand-light">
          <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-center lg:gap-16">
            <figure className="reveal lg:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden bg-mist">
                <Image
                  src={book.portrait_url}
                  alt={book.portrait_alt || `${authorsOf(book)} com o livro ${book.title}`}
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </figure>
            <div className="reveal lg:col-span-5 lg:col-start-8">
              <p className="eyebrow">A autora</p>
              <p className="display mt-6 text-[2.4rem] leading-none md:text-[3.2rem]">{authorsOf(book)}</p>
              <p className="serif mt-8 text-[1.4rem] leading-snug text-ink md:text-[1.6rem]">
                Antes de existir esta obra, existia alguém carregando esta mensagem.
              </p>
            </div>
          </div>
        </section>
      )}

      <TextBlock label="A história por trás" title="De onde nasceu esta mensagem" text={book.story} />
      <TextBlock label="Processo editorial" title="Como a obra foi construída" text={book.process} />
      <PhotoBlock label="Por dentro" title="Páginas da obra" images={book.interior} alt={`${book.title}, página interna`} />
      <TextBlock label="Projeto gráfico" title="Os detalhes da forma" text={book.design_notes} />
      <PhotoBlock label="Registros" title="Mais da obra" images={book.gallery} alt={`${book.title}, registro`} />
      <PhotoBlock label="Bastidores" title="O caminho até aqui" images={book.backstage} alt={`${book.title}, bastidores`} />

      {videos.length > 0 && (
        <section className="bg-ink text-cream">
          <div className="wrap py-20 md:py-28">
            <p className="eyebrow text-sand">Entrega</p>
            <h2 className="display mt-5 text-[2rem] leading-tight text-cream md:text-[2.5rem]">O momento em que a mensagem se tornou realidade.</h2>
            <div className="mt-12">
              <Reels items={videos} />
            </div>
          </div>
        </section>
      )}

      <PhotoBlock label="Lançamento" title="O dia em que a obra chegou às pessoas" images={book.launch} alt={`${book.title}, lançamento`} />

      <Testimonials
        items={testimonials.filter((t) => !t.video_url)}
        label="Depoimentos"
        title={`O que esta obra significou`}
      />

      {authorWithBio.length > 0 && (
        <section className="paper border-t border-line">
          <div className="wrap py-20 md:py-28">
            <p className="eyebrow">{authorWithBio.length > 1 ? "Sobre as autoras" : "Sobre a autora"}</p>
            {authorWithBio.map((a) => (
              <div key={a.id} className="mt-10 grid gap-8 md:grid-cols-12 md:items-center">
                {a.photo_url && (
                  <div className="relative aspect-[4/5] w-48 overflow-hidden md:col-span-4 md:w-full">
                    <Image src={a.photo_url} alt={a.name} fill sizes="(min-width:768px) 30vw, 200px" className="object-cover" />
                  </div>
                )}
                <div className="md:col-span-7 md:col-start-6">
                  <h2 className="display text-[2.2rem]">{a.name}</h2>
                  {a.bio && <p className="mt-4 text-muted">{a.bio}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="border-t border-line">
          <div className="wrap py-20 md:py-28">
            <p className="eyebrow">Outras obras</p>
            <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-14 md:gap-x-10 lg:grid-cols-3">
              {others.map((b) => (
                <Link key={b.id} href={`/livros/${b.slug}`} className="group block">
                  <span className="relative block aspect-[4/5] overflow-hidden bg-mist">
                    {b.cover_url && (
                      <Image src={b.cover_url} alt={b.title} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-[1.04]" />
                    )}
                  </span>
                  <span className="display mt-4 block text-[1.3rem] leading-tight">{b.title}</span>
                  {b.authors.length > 0 && <span className="mt-1 block text-sm text-muted">{authorsOf(b)}</span>}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ClosingPaths
        whatsapp={settings.whatsapp}
        message={settings.wa_msg_publicacao}
        origin={`livro_${book.slug}`}
        title="Toda obra começou como algo que alguém carregava."
        text="Se existe uma mensagem em você pedindo forma, a gente desenvolve a sua obra com você."
      />
    </>
  );
}
