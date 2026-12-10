import Image from "next/image";

const LAYERS = [
  { name: "Mensagem central", text: "O que essa obra precisa dizer, e por quê." },
  { name: "Conceito da obra", text: "A ideia que dá unidade ao livro, do título à última página." },
  { name: "Narrativa", text: "A ordem em que as verdades se revelam, sem repetição nem lacunas." },
  { name: "Capítulos", text: "Cada capítulo com uma função clara dentro do todo." },
  { name: "Jornada do leitor", text: "Onde a pessoa está quando abre o livro e para onde ela é conduzida." },
];

/** Arquitetura editorial: o diferencial que acontece antes da escrita. */
export function EditorialArchitecture() {
  return (
    <section id="arquitetura" className="relative scroll-mt-20 overflow-hidden bg-ink text-cream">
      <Image src="/images/marca/rasgo.webp" alt="" fill sizes="100vw" className="object-cover opacity-[0.07]" />
      <div className="wrap relative grid gap-16 py-24 md:py-36 lg:grid-cols-12">
        <div className="reveal lg:col-span-5">
          <p className="eyebrow text-sand">Arquitetura editorial</p>
          <h2 className="display h-section mt-6 text-cream">
            Um livro começa muito antes de ser <em>escrito.</em>
          </h2>
          <p className="lead mt-8 text-cream/80">
            Não queremos simplesmente reunir ministrações e transformá-las em páginas. Queremos desenvolver obras com
            profundidade, coerência e identidade.
          </p>
          <p className="mt-6 text-cream/70">
            Arquitetura editorial é o trabalho de desenhar a obra antes de construí-la: compreender a mensagem, definir o
            conceito, organizar a narrativa, estruturar os capítulos e pensar a experiência de quem vai ler. É o que faz um livro
            ser lido do começo ao fim, e lembrado depois.
          </p>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {LAYERS.map((l, i) => (
            <li
              key={l.name}
              className="reveal grid grid-cols-[3rem_1fr] items-baseline gap-4 border-t border-cream/15 py-6 last:border-b"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="text-xs tracking-[0.2em] text-sand">0{i + 1}</span>
              <div>
                <p className="display text-[1.6rem] leading-tight text-cream md:text-[1.9rem]">{l.name}</p>
                <p className="mt-1 text-cream/70">{l.text}</p>
                <span
                  aria-hidden
                  className="mt-4 block h-[3px] bg-gradient-to-r from-pale to-sand"
                  style={{ width: `${40 + i * 15}%` }}
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
