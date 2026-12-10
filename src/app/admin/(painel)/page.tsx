import Link from "next/link";
import { canSeeLeads, requireStaff } from "@/lib/admin/auth";
import { LEAD_KIND, type LeadKind } from "@/lib/types";

function daysAgo(n: number) {
  return new Date(Date.now() - n * 864e5).toISOString();
}

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { supabase, role } = await requireStaff();
  const { erro } = await searchParams;
  const leads = canSeeLeads(role);
  const since = daysAgo(30);

  const [novos, ultimos, books, coauth] = await Promise.all([
    leads ? supabase.from("site_leads").select("id", { count: "exact", head: true }).eq("status", "novo") : null,
    leads ? supabase.from("site_leads").select("kind").gte("created_at", since) : null,
    supabase.from("site_books").select("id,published"),
    supabase.from("site_coauthorship_projects").select("slug,book_title,registrations_open,published").eq("is_current", true).maybeSingle(),
  ]);

  const byKind = (ultimos?.data ?? []).reduce<Record<string, number>>((acc, r) => {
    acc[r.kind] = (acc[r.kind] ?? 0) + 1;
    return acc;
  }, {});
  const published = (books.data ?? []).filter((b) => b.published).length;

  return (
    <div className="max-w-5xl">
      <h1 className="display text-[2.6rem]">Visão geral</h1>
      {erro === "leads" && <p className="mt-4 text-sm text-[#a3423a]">A central de leads é restrita aos perfis admin e comercial.</p>}

      <div className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {leads && (
          <Link href="/admin/leads?status=novo" className="bg-paper p-6 hover:bg-cream">
            <p className="eyebrow text-[0.62rem]">Leads novos</p>
            <p className="display mt-3 text-[2.6rem]">{novos?.count ?? 0}</p>
          </Link>
        )}
        {leads &&
          (Object.keys(LEAD_KIND) as LeadKind[]).map((k) => (
            <Link key={k} href={`/admin/leads?tipo=${k}`} className="bg-paper p-6 hover:bg-cream">
              <p className="eyebrow text-[0.62rem]">{LEAD_KIND[k]} · 30 dias</p>
              <p className="display mt-3 text-[2.6rem]">{byKind[k] ?? 0}</p>
            </Link>
          ))}
        <Link href="/admin/livros" className="bg-paper p-6 hover:bg-cream">
          <p className="eyebrow text-[0.62rem]">Obras publicadas</p>
          <p className="display mt-3 text-[2.6rem]">{published}</p>
        </Link>
      </div>

      <div className="mt-12 border-t border-line pt-8">
        <h2 className="display text-[1.65rem]">Coautoria em destaque</h2>
        {coauth.data ? (
          <p className="mt-3 text-muted">
            {coauth.data.book_title || "Projeto sem nome definido"} · {coauth.data.published ? "publicado" : "rascunho"} · inscrições{" "}
            {coauth.data.registrations_open ? "abertas" : "encerradas"}.{" "}
            <Link href="/admin/coautoria" className="underline">Gerenciar</Link>
          </p>
        ) : (
          <p className="mt-3 text-muted">Nenhum projeto marcado como atual.</p>
        )}
      </div>

      <div className="mt-12 border-t border-line pt-8 text-sm text-muted">
        <h2 className="display text-[1.65rem] text-ink">Atalhos</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          <li><Link className="underline" href="/admin/livros/novo">Cadastrar nova obra</Link></li>
          <li><Link className="underline" href="/admin/historias/novo">Publicar uma história real</Link></li>
          <li><Link className="underline" href="/admin/coautoria/novo">Criar projeto de coautoria</Link></li>
          <li><Link className="underline" href="/admin/configuracoes">Alterar WhatsApp e textos</Link></li>
        </ul>
      </div>
    </div>
  );
}
