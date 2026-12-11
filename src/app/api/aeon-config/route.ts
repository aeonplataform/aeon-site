/** Configuração pública usada pela página de redefinição de senha do AEON OS. Só a chave publicável. */
export function GET() {
  return Response.json(
    { url: process.env.NEXT_PUBLIC_SUPABASE_URL || "", publishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
