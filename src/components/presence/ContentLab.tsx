import Image from "next/image";

/** Inteligência de conteúdo: a ideia em uma frase, que leva ao método logo abaixo. */
export function ContentLab() {
  return (
    <section className="pr-lab" aria-labelledby="presence-conteudo">
      <Image src="/images/marca/ondas-recorte.webp" alt="" fill sizes="100vw" className="pr-lab-bg" />
      <div className="wrap reveal pr-lab-head">
        <h2 id="presence-conteudo" className="display h-section">
          Não é sobre produzir mais. É sobre <em>comunicar melhor.</em>
        </h2>
        <p>
          Analisamos referências, tendências, formatos, perguntas e interesses do seu público para desenvolver conteúdos que
          tenham propósito, relevância e maior potencial de conexão.
        </p>
      </div>
    </section>
  );
}
