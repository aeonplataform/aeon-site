import "server-only";
import { cookies } from "next/headers";
import type { ProductKey } from "@/lib/products";
import { publicClient } from "@/lib/supabase/public";

export type ProductResult = {
  firstName: string;
  createdAt: string;
  status: "processando" | "pronta" | "revisao";
  /** Formato definido pelo roteiro de análise de cada produto. */
  result: Record<string, unknown> | null;
  sources: string[];
};

export const TOKEN = /^[A-Za-z0-9_-]{40,64}$/;
export const resultCookie = (product: ProductKey) => `aeon_devolutiva_${product}`;
export const RESULT_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 90,
};

/** Devolutiva de quem está com o acesso individual neste navegador. Nunca traz contato nem respostas. */
export async function readResult(product: ProductKey): Promise<ProductResult | null> {
  const token = (await cookies()).get(resultCookie(product))?.value;
  if (!token || !TOKEN.test(token)) return null;
  const db = publicClient();
  if (!db) return null;
  const { data, error } = await db.rpc("site_read_result", { p_token: token, p_product: product });
  if (error) {
    console.error("site_read_result", error.message);
    return null;
  }
  return (data as ProductResult | null) ?? null;
}
