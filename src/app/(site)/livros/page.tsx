import type { Metadata } from "next";
import { BookCard, FinalCta, PageHero, SectionLabel } from "@/components/site/ui";
import { getBooks } from "@/lib/data";
import type { Book } from "@/lib/types";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Nossos livros",
  description: "Conheça as obras desenvolvidas e publicadas pela AEON: livros, devocionais e mensagens que ganharam forma.",
  alternates: { canonical: "/livros" },
};

const GROUPS: { key: Book["status"]; title: string }[] = [
  { key: "lancamento", title: "Próximos lançamentos" },
  { key: "desenvolvimento", title: "Em desenvolvimento" },
];

export default async function Livros() {
  const books = await getBooks();
  const main = books.filter((b) => b.status === "publicado" || b.status === null);
  return (
    <>
      <PageHero label="Catálogo" title="Mensagens que ganharam forma.">
        <p>Uma curadoria das obras que nasceram na AEON. Cada capa guarda uma voz, uma história e um propósito.</p>
      </PageHero>

      {main.length > 0 ? (
        <section className="paper">
          <div className="wrap grid gap-x-8 gap-y-16 py-20 sm:grid-cols-2 md:py-28 lg:grid-cols-3">
            {main.map((book, i) => (
              <div key={book.id} className={`reveal ${i % 3 === 1 ? "lg:mt-20" : ""}`}>
                <BookCard book={book} priority={i < 3} />
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="wrap py-24">
          <p className="text-muted">O catálogo está sendo atualizado.</p>
        </section>
      )}

      {GROUPS.map(({ key, title }) => {
        const list = books.filter((b) => b.status === key);
        if (!list.length) return null;
        return (
          <section key={key} className="border-t border-line">
            <div className="wrap py-20 md:py-28">
              <SectionLabel>{title}</SectionLabel>
              <div className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
                {list.map((book) => (
                  <div key={book.id} className="reveal">
                    <BookCard book={book} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <FinalCta title="A próxima capa pode ser a sua." />
    </>
  );
}
