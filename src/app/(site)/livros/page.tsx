import type { Metadata } from "next";
import { BookCard, FinalCta, PageHero, SectionLabel } from "@/components/site/ui";
import { getBooks } from "@/lib/data";
import type { Book } from "@/lib/types";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Obras",
  description: "Obras desenvolvidas com a AEON: mensagens que ganharam forma e seguem alcançando pessoas.",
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
      <PageHero label="Obras" title={<>Mensagens que ganharam <em>forma.</em></>}>
        <p>Cada capa guarda uma voz, uma história e algo que Deus confiou a alguém. Estas são algumas das obras que nasceram no ecossistema AEON.</p>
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
          <p className="text-muted">As obras estão sendo atualizadas.</p>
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

      <FinalCta
        title="A próxima mensagem a ganhar forma pode ser a sua."
        text="Você não precisa chegar com um livro pronto. Chegue com o que você carrega."
        cta="Quero desenvolver meu livro"
      />
    </>
  );
}
