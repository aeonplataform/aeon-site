import { NextResponse } from "next/server";
import { isProduct, PRODUCTS } from "@/lib/products";
import { noStore } from "@/lib/request";
import { readResult, RESULT_COOKIE_OPTIONS, resultCookie, TOKEN } from "@/lib/result";

/**
 * GET ?produto=presence           situação da análise de quem está com o acesso neste navegador
 * GET ?produto=presence&acesso=…  link individual: guarda o acesso e abre a devolutiva em endereço limpo
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const product = url.searchParams.get("produto");
  if (!isProduct(product) || !PRODUCTS[product].resultPath) return Response.json({ error: "Dados inválidos." }, { status: 400, headers: noStore });

  const access = url.searchParams.get("acesso");
  if (access !== null) {
    const res = new NextResponse(null, { status: 303, headers: { ...noStore, "Referrer-Policy": "no-referrer", Location: PRODUCTS[product].resultPath! } });
    if (TOKEN.test(access)) res.cookies.set(resultCookie(product), access, RESULT_COOKIE_OPTIONS);
    return res;
  }
  const r = await readResult(product);
  return Response.json({ status: r?.status ?? null }, { headers: noStore });
}
