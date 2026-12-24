import { z } from "zod";
import type { ProductResult } from "@/lib/result";

/** Formato da análise gravada pelo roteiro do Move. */
const item = z.object({ titulo: z.string(), texto: z.string() });
const LEVELS = ["desenvolvimento", "direcionamento", "estruturado"] as const;
const DIMENSIONS = ["posicionamento", "identidade", "conteudo", "conexao", "conversao"] as const;

const readingSchema = z.object({
  percepcao: z.string(),
  dimensoes: z.array(z.object({ id: z.enum(DIMENSIONS), nivel: z.enum(LEVELS), atendidos: z.number().int().min(0).max(3), leitura: z.string() })).length(5),
  fortes: z.array(item).min(1).max(2),
  gargalo: item,
  oportunidades: z.array(item).min(1).max(3),
  recomendacao: z.string(),
  caminho: z.enum(["estrategia", "gestao", "conversa"]),
  modo: z.enum(["criterios", "ia"]),
  imagens: z.number().int(),
});
export type Reading = z.infer<typeof readingSchema>;

export const LEVEL_LABEL: Record<(typeof LEVELS)[number], string> = {
  desenvolvimento: "Em desenvolvimento",
  direcionamento: "Precisa de direcionamento",
  estruturado: "Bem estruturado",
};
export const levelSteps = (l: (typeof LEVELS)[number]) => LEVELS.indexOf(l) + 1;

export const DIMENSION_LABEL: Record<(typeof DIMENSIONS)[number], { name: string; short: string }> = {
  posicionamento: { name: "Posicionamento e clareza da mensagem", short: "Posicionamento" },
  identidade: { name: "Identidade e coerência visual", short: "Identidade" },
  conteudo: { name: "Estratégia de conteúdo", short: "Conteúdo" },
  conexao: { name: "Conexão com o público", short: "Conexão" },
  conversao: { name: "Estrutura comercial e conversão", short: "Conversão" },
};
/** Setor de cada dimensão na figura, em graus. */
export const SECTOR = 360 / DIMENSIONS.length;

/** Convite final, conforme a modalidade que a pessoa marcou. */
export const INVITE: Record<Reading["caminho"], string> = {
  estrategia: "O próximo passo é uma conversa sobre o AEON Move Estratégia: a nossa equipe desenvolve a direção e acompanha você na execução.",
  gestao: "O próximo passo é uma conversa sobre o AEON Move Gestão: a nossa equipe desenvolve a direção e também cuida da produção criativa.",
  conversa: "O próximo passo é uma conversa para entender qual modalidade do AEON Move combina com o seu momento.",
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

export const METHOD_NOTE =
  "Esta é uma avaliação inicial e indicativa. Cada dimensão observa três critérios nas suas respostas: três atendidos indicam uma base bem estruturada, dois pedem direcionamento e um ou nenhum mostram um ponto em desenvolvimento.";

/** De onde veio a análise, sem prometer o que não foi lido. */
export function sourceNote(r: Reading): string {
  const seen = r.modo === "ia" && r.imagens > 0;
  const base = `Usamos apenas ${seen ? "o que você respondeu e as imagens que enviou" : "o que você respondeu"}. Não acessamos a sua conta no Instagram.`;
  return `${base}${r.modo === "ia" ? " Os textos foram preparados com apoio de inteligência artificial." : ""}${r.imagens > 0 && !seen ? " As imagens que você enviou serão vistas pela nossa equipe antes da conversa." : ""}`;
}

/** Arco de um setor da figura das dimensões, em graus a partir do topo. */
export function arc(cx: number, cy: number, r: number, from: number, to: number) {
  const p = (d: number) => {
    const t = ((d - 90) * Math.PI) / 180;
    return `${(cx + r * Math.cos(t)).toFixed(2)} ${(cy + r * Math.sin(t)).toFixed(2)}`;
  };
  return `M ${p(from)} A ${r} ${r} 0 0 1 ${p(to)}`;
}
