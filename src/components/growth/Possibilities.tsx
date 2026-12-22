"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Item = { title: string; text: string; image: string; caption?: string };

const BASE = "/images/growth";
const ITEMS: Item[] = [
  { title: "Mentorias", text: "Um percurso para quem quer caminhar com você.", image: `${BASE}/mentoria.webp` },
  { title: "Metodologias autorais", text: "O seu jeito de fazer, organizado em etapas que outra pessoa consegue seguir.", image: `${BASE}/metodologia.webp` },
  { title: "Cursos", text: "O que você ensina ao vivo, em um formato que não depende da sua agenda.", image: `${BASE}/digital.webp` },
  { title: "Comunidades", text: "Um lugar para as pessoas continuarem juntas depois do encontro.", image: `${BASE}/comunidade.webp` },
  { title: "Arquitetura de produtos", text: "O papel de cada oferta e o caminho entre uma e outra.", image: `${BASE}/conjunto.webp` },
  {
    title: "Projetos editoriais",
    text: "Livros e materiais que dão permanência à sua mensagem.",
    image: "/images/autoras/o-preco-do-florescer-livraria.webp",
    caption: "O Preço do Florescer, de Juliana Úngaro. Obra real da AEON.",
  },
  { title: "Posicionamento estratégico", text: "Clareza sobre o que você faz, para quem e com qual mensagem.", image: `${BASE}/mensagem.webp` },
  { title: "Experiências e eventos", text: "Encontros em que as pessoas vivem aquilo que você ensina.", image: `${BASE}/experiencia.webp` },
  { title: "Novas ofertas comerciais", text: "O que você já sabe fazer, com nome, formato e valor definidos.", image: `${BASE}/livro.webp` },
  { title: "Expansão de negócios e movimentos", text: "Estrutura para crescer sem perder a essência do que começou.", image: `${BASE}/conjunto.webp` },
];

/** Lista editorial: a possibilidade no centro da tela acende e a imagem ao lado acompanha. */
export function Possibilities() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-58% 0px -41% 0px" },
    );
    list.current?.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const caption = ITEMS[active].caption;
  const images = [...new Set(ITEMS.map((i) => i.image))];
  return (
    <div className="gr-poss">
      <figure className="gr-poss-figure">
        <div className="gr-poss-frame">
          {images.map((image) => (
            <Image
              key={image}
              src={image}
              alt=""
              fill
              sizes="(min-width: 900px) 40vw, 100vw"
              className={image === ITEMS[active].image ? "is-on" : ""}
            />
          ))}
        </div>
        <figcaption>{caption ?? "Imagem ilustrativa"}</figcaption>
      </figure>
      <ul ref={list} className="gr-poss-list">
        {ITEMS.map((item, i) => (
          <li key={item.title} data-i={i} className={i === active ? "is-on" : ""}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
