/** Devolutiva do Growth, no formato gravado pela análise (aeon-gestao, products/growth.js). */
export type GrowthResult = {
  momento: string;
  desafio: string;
  possibilidades: { titulo: string; texto: string }[];
  prioridade: { titulo: string; texto: string };
  proximo_passo: string;
};

const text = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const pair = (v: unknown): v is { titulo: string; texto: string } =>
  typeof v === "object" && v !== null && text((v as Record<string, unknown>).titulo) && text((v as Record<string, unknown>).texto);

/** Só devolve o resultado completo. Qualquer parte ausente leva à revisão da equipe em vez de uma tela pela metade. */
export function parseGrowthResult(raw: Record<string, unknown> | null): GrowthResult | null {
  if (!raw) return null;
  const { momento, desafio, possibilidades, prioridade, proximo_passo } = raw;
  if (!text(momento) || !text(desafio) || !text(proximo_passo) || !pair(prioridade)) return null;
  if (!Array.isArray(possibilidades) || !possibilidades.length || !possibilidades.every(pair)) return null;
  return { momento, desafio, possibilidades: possibilidades.slice(0, 3), prioridade, proximo_passo };
}
