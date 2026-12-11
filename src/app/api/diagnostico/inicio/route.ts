import { publicClient } from "@/lib/supabase/public";

/** Diagnóstico AEON: registra no CRM quem se identificou e começou, antes das respostas. */
export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 4000) return new Response(null, { status: 413 });
  let body: { lead?: Record<string, unknown>; origin?: Record<string, unknown> };
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  const lead = body.lead ?? {};
  if (lead.website) return new Response(null, { status: 204 });
  const db = publicClient();
  if (!db) return new Response(null, { status: 204 });
  const { error } = await db.rpc("site_diagnostic_start", {
    payload: {
      name: lead.name,
      phone: lead.phone,
      instagram: lead.instagram,
      email: lead.email,
      privacy: !!lead.privacy,
      origin: body.origin ?? {},
    },
  });
  if (error) return new Response(null, { status: 400 });
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
