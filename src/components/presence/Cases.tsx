import Image from "next/image";
import Link from "next/link";

/** Só trabalhos reais já publicados no site da AEON, com a descrição exata do que são. */
export function Cases() {
  return (
    <section className="pr-cases" aria-labelledby="presence-projetos">
      <div className="wrap">
        <div className="reveal pr-cases-head">
          <h2 id="presence-projetos" className="display h-section">
            Mensagens reais que já <em>ganharam forma.</em>
          </h2>
          <p>
            O Presence é uma frente nova da AEON. Os trabalhos abaixo são projetos autorais e editoriais que já realizamos, com o
            mesmo cuidado que levamos para a sua comunicação.
          </p>
        </div>
        <div className="pr-cases-set">
          <Case
            className="pr-case-1"
            src="/images/autoras/organizar-por-dentro-lancamento.webp"
            alt="Regina Vilela na mesa de lançamento do livro Organizar por Dentro, com exemplares da obra"
            href="/livros/organizar-por-dentro"
            name="Regina Vilela"
            work="Organizar por Dentro"
            text="Livro publicado pela AEON Editora. Na foto, a mesa de lançamento da obra."
          />
          <Case
            className="pr-case-2"
            src="/images/autoras/priscila-gonzaga.webp"
            alt="Priscila Gonzaga segurando o livro Forte diante das afrontas"
            href="/livros/forte-diante-das-afrontas"
            name="Priscila Gonzaga"
            work="Forte diante das afrontas"
            text="Livro publicado pela AEON Editora."
          />
          <Case
            className="pr-case-3"
            src="/images/autoras/o-preco-do-florescer-livraria.webp"
            alt="Exemplares do livro O Preço do Florescer expostos em uma livraria"
            href="/livros/o-preco-do-florescer"
            name="Juliana Úngaro"
            work="O Preço do Florescer"
            text="Livro publicado pela AEON Editora."
          />
        </div>
      </div>
    </section>
  );
}

function Case({ className, src, alt, href, name, work, text }: Record<"className" | "src" | "alt" | "href" | "name" | "work" | "text", string>) {
  return (
    <figure className={`reveal pr-case ${className}`}>
      <Link href={href} className="group">
        <span className="pr-case-img">
          <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 42vw, 90vw" className="object-cover" />
        </span>
        <figcaption>
          <b className="display">{work}</b>
          <span>{name}</span>
          <p>{text}</p>
        </figcaption>
      </Link>
    </figure>
  );
}
