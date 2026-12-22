import { z } from "zod";
import type { ProductResult } from "@/lib/result";

/** Formato da análise gravada pelo roteiro do Presence. */
const item = z.object({ titulo: z.string(), texto: z.string() });
const LEVELS = ["desenvolvimento", "direcionamento", "estruturado"] as const;
const DIMENSIONS = ["clareza", "narrativa", "consistencia", "conexao", "autoridade", "conversao"] as const;

const readingSchema = z.object({
  resumo: z.string(),
  dimensoes: z.array(z.object({ id: z.enum(DIMENSIONS), nivel: z.enum(LEVELS), leitura: z.string() })).length(6),
  fortes: z.array(item).min(1).max(2),
  gargalos: z.array(item).max(3),
  oportunidades: z.array(item).max(3),
  direcionamento: z.string(),
  recomendacao: z.object({ caminho: z.enum(["estrategia", "gestao", "conversa"]), texto: z.string() }),
  confirmar: z.array(z.string()),
});
export type Reading = z.infer<typeof readingSchema>;

export const LEVEL_LABEL: Record<(typeof LEVELS)[number], string> = {
  desenvolvimento: "Em desenvolvimento",
  direcionamento: "Precisa de direcionamento",
  estruturado: "Bem estruturado",
};
export const levelSteps = (l: (typeof LEVELS)[number]) => LEVELS.indexOf(l) + 1;

export const DIMENSION_LABEL: Record<(typeof DIMENSIONS)[number], { name: string; short: string }> = {
  clareza: { name: "Clareza de posicionamento", short: "Clareza" },
  narrativa: { name: "Narrativa e identidade de comunicação", short: "Narrativa" },
  consistencia: { name: "Consistência de conteúdo", short: "Consistência" },
  conexao: { name: "Conexão com o público", short: "Conexão" },
  autoridade: { name: "Construção de autoridade", short: "Autoridade" },
  conversao: { name: "Estrutura de conversão", short: "Conversão" },
};

export const PATH_LABEL: Record<Reading["recomendacao"]["caminho"], string> = {
  estrategia: "Presence Estratégia",
  gestao: "Presence Gestão",
  conversa: "Uma conversa com a nossa equipe",
};

/** Análise pronta e íntegra, ou nada: sem ela a página confirma o recebimento em vez de improvisar. */
export function readingOf(r: ProductResult): Reading | null {
  if (r.status !== "pronta") return null;
  const parsed = readingSchema.safeParse(r.result);
  if (!parsed.success) console.error("devolutiva presence: formato inesperado");
  return parsed.data ?? null;
}

export const longDate = (iso: string) =>
  new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" }).format(new Date(iso));

export const INITIAL_NOTE =
  "Esta é uma análise inicial, preparada com apoio de inteligência artificial a partir do que você informou. A classificação de cada dimensão segue critérios aplicados às suas respostas. Não acessamos a sua conta no Instagram.";

/** Arco de um setor da figura das dimensões, em graus a partir do topo. */
export function arc(cx: number, cy: number, r: number, from: number, to: number) {
  const p = (d: number) => {
    const t = ((d - 90) * Math.PI) / 180;
    return `${(cx + r * Math.cos(t)).toFixed(2)} ${(cy + r * Math.sin(t)).toFixed(2)}`;
  };
  return `M ${p(from)} A ${r} ${r} 0 0 1 ${p(to)}`;
}
