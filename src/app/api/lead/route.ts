import { publicClient } from "@/lib/supabase/public";

/** Registro do Diagnóstico AEON (/diagnostico). Usa a função site_submit_diagnostic com a chave pública. */
export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 8000) return Response.json({ error: "Requisição muito grande" }, { status: 413 });
  let body: { lead?: Record<string, unknown>; answers?: unknown; profile?: unknown; source?: unknown; origin?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Dados inválidos" }, { status: 400 });
  }
  const lead = body.lead ?? {};
  if (lead.website) return Response.json({ error: "Dados inválidos" }, { status: 400 });
  const db = publicClient();
  if (!db) return Response.json({ error: "Integração ainda não configurada" }, { status: 503 });
  const { data, error } = await db.rpc("site_submit_diagnostic", {
    payload: {
      name: lead.name,
      phone: lead.phone,
      instagram: lead.instagram,
      email: lead.email,
      marketing: !!lead.marketing,
      privacy: !!lead.privacy,
      answers: body.answers,
      profile: body.profile,
      source: body.source,
      origin: body.origin && typeof body.origin === "object" ? body.origin : {},
    },
  });
  if (error) return Response.json({ error: "Confira seus dados" }, { status: 400 });
  return Response.json({ id: data ?? null }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
