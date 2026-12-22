import { FLOWS } from "@/lib/flows";
import { isProduct } from "@/lib/products";
import { clientFingerprint, noStore, readJson, sameOrigin } from "@/lib/request";
import { publicClient } from "@/lib/supabase/public";

/** Autoriza o envio de alguns arquivos por poucos minutos, direto do navegador para o espaço privado da AEON. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ error: "Envio não permitido." }, { status: 403, headers: noStore });
  const body = await readJson(req, 500);
  const step = body && isProduct(body.product) ? FLOWS[body.product].steps.find((s) => s.kind === "files") : undefined;
  const count = Number(body?.count);
  if (!body || step?.kind !== "files" || !Number.isInteger(count) || count < 1 || count > step.max)
    return Response.json({ error: "Dados inválidos." }, { status: 400, headers: noStore });
  const db = publicClient();
  if (!db) return Response.json({ error: "O envio ainda não está ativo nesta página." }, { status: 503, headers: noStore });
  const { data, error } = await db.rpc("site_upload_ticket", {
    p_product: body.product,
    p_count: count,
    p_fingerprint: clientFingerprint(req.headers),
  });
  if (error || typeof data !== "string") {
    console.error("site_upload_ticket", error?.message ?? "sem retorno");
    return Response.json({ error: "Não conseguimos receber as imagens agora." }, { status: 502, headers: noStore });
  }
  return Response.json({ ticket: data }, { headers: noStore });
}
