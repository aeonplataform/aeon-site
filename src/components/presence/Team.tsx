import Image from "next/image";

const AREAS = [
  ["Posicionamento e estratégia", "area-posicionamento"],
  ["Planejamento e conteúdo", "area-conteudo"],
  ["Design e direção criativa", "area-design"],
  ["Acompanhamento e análise", "area-analise"],
] as const;

/** Quem faz o trabalho: a AEON como agência, em quatro áreas. As imagens são composições ilustrativas. */
export function Team() {
  return (
    <section className="pr-team" aria-labelledby="presence-equipe">
      <div className="wrap">
        <div className="reveal pr-team-head">
          <h2 id="presence-equipe" className="display h-section">
            Uma equipe para cuidar da sua <em>comunicação.</em>
          </h2>
          <div>
            <p>
              Você não precisa assumir sozinho toda a responsabilidade de planejar, criar e desenvolver sua presença digital.
            </p>
            <p>
              Nossa equipe trabalha ao seu lado para construir uma estratégia alinhada à sua mensagem, ao seu público e aos seus
              objetivos, oferecendo desde o direcionamento estratégico até a produção dos seus materiais de comunicação.
            </p>
          </div>
        </div>
        <ul className="reveal pr-areas">
          {AREAS.map(([name, img]) => (
            <li key={img}>
              <Image src={`/images/move/${img}.webp`} alt="" width={900} height={900} sizes="(min-width: 960px) 290px, 46vw" />
              <h3>{name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
