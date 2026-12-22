/** Doze linhas soltas que se encontram em um único ponto: a obra coletiva. */
export function Strings({ className = "" }: { className?: string }) {
  const lines = Array.from({ length: 12 }, (_, i) => {
    const x = 20 + i * 69;
    const sway = (i % 2 ? 1 : -1) * (46 + (i % 3) * 20);
    const end = 389 + i * 2;
    return `M${x} 0 C ${x + sway} 150, ${x - sway} 270, ${x + (400 - x) * 0.35} 400 S ${end} 560, ${end} 700`;
  });
  return (
    <svg viewBox="0 0 800 700" preserveAspectRatio="none" fill="none" aria-hidden className={`vz-strings ${className}`}>
      {lines.map((d, i) => (
        <path key={i} d={d} pathLength={1} stroke="#d8bd94" strokeOpacity={i === 6 ? 1 : 0.55} strokeWidth={i === 6 ? 1.8 : 1} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
