import { publicClient } from "@/lib/supabase/public";

/** Recebe eventos de navegação (sem dados pessoais) e grava pela função site_track. */
export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 3000) return new Response(null, { status: 413 });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  const db = publicClient();
  if (!db) return new Response(null, { status: 204 });
  const { error } = await db.rpc("site_track", { payload: body });
  if (error) console.error("site_track", error.message);
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
