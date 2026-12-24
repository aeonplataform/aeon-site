import { arc, DIMENSION_LABEL, levelSteps, type Reading, SECTOR } from "./reading";

const RADII = [70, 98, 126];

/** Cinco setores ao redor da mensagem. Cada um avança um, dois ou três arcos, conforme a classificação. */
export function Rings({ items }: { items: Reading["dimensoes"] }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden className="pr-rings-fig">
      <circle cx="200" cy="200" r="46" className="is-core" />
      <text x="200" y="196">
        sua
      </text>
      <text x="200" y="213">
        mensagem
      </text>
      {items.map((d, i) => {
        const from = i * SECTOR + 3;
        const to = from + SECTOR - 6;
        // Os rótulos da metade de baixo correm no sentido contrário para não ficarem de cabeça para baixo.
        const under = Math.cos((((from + to) / 2) * Math.PI) / 180) < -0.1;
        const label = under ? arc(200, 200, 166, to, from).replace("0 0 1", "0 0 0") : arc(200, 200, 154, from, to);
        return (
          <g key={d.id}>
            {RADII.map((r, n) => (
              <path key={r} d={arc(200, 200, r, from, to)} className={n < levelSteps(d.nivel) ? "is-on" : ""} style={{ "--n": i + n * 2 } as React.CSSProperties} />
            ))}
            <path id={`pr-ring-${d.id}`} d={label} className="is-guide" />
            <text className="is-label">
              <textPath href={`#pr-ring-${d.id}`} startOffset="50%">
                {DIMENSION_LABEL[d.id].short}
              </textPath>
            </text>
          </g>
        );
      })}
    </svg>
  );
}
