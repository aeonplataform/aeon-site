import type { ProductResult } from "@/lib/result";
import data from "./samples.json";

/**
 * Devolutivas de demonstração, com pessoas e respostas inventadas. Só abrem fora do site oficial.
 * O arquivo samples.json sai do mesmo código que analisa os envios reais (aeon-gestao, supabase/testes/exemplos-presence.mjs).
 */
export const SAMPLES = data;
export type SampleKey = keyof typeof data;
export const isSample = (k: string | undefined): k is SampleKey => Boolean(k && Object.hasOwn(data, k));

export function sample(kind: string | undefined): ProductResult | null {
  if (process.env.VERCEL_ENV === "production" || !kind) return null;
  const waiting = kind === "revisao" || kind === "processando";
  if (!waiting && !isSample(kind)) return null;
  const p = data[waiting ? "mentora" : (kind as SampleKey)];
  return {
    firstName: p.nome,
    createdAt: "2026-12-23T15:00:00Z",
    status: waiting ? (kind as "revisao" | "processando") : "pronta",
    result: waiting ? null : p.resultado,
    sources: ["Respostas do formulário"],
  };
}
