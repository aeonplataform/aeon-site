/** De um único ponto, doze linhas se abrem em direções próprias: as vozes que nascem da mesma obra. */
export function Strings({ className = "" }: { className?: string }) {
  const lines = Array.from({ length: 12 }, (_, i) => {
    const start = 389 + i * 2;
    const x = -60 + i * 84;
    const sway = (i % 2 ? 1 : -1) * (34 + (i % 3) * 16);
    return `M${start} 700 C ${start} 540, ${400 + (x - 400) * 0.3} 470, ${400 + (x - 400) * 0.62 + sway} 320 S ${x - sway} 120, ${x} 0`;
  });
  return (
    <svg viewBox="0 0 800 700" preserveAspectRatio="none" fill="none" aria-hidden className={`vz-strings ${className}`}>
      {lines.map((d, i) => (
        <path key={i} d={d} pathLength={1} stroke="#d8bd94" strokeOpacity={i === 6 ? 0.5 : 0.24} strokeWidth={i === 6 ? 1.6 : 1} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
