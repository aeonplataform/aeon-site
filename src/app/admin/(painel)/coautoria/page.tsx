import { ListPage } from "@/components/admin/ListPage";
import { requireStaff } from "@/lib/admin/auth";

export default async function Coautorias() {
  const { supabase } = await requireStaff();
  const { data } = await supabase
    .from("site_coauthorship_projects")
    .select("id,slug,book_title,is_current,published,registrations_open,launch_forecast,cover_url")
    .order("created_at", { ascending: false });
  const rows = (data ?? []).map((p) => ({
    id: p.id,
    href: `/admin/coautoria/${p.id}`,
    title: p.book_title || `Projeto ${p.slug}`,
    image: p.cover_url ?? null,
    meta: [p.is_current ? "Página principal /coautoria" : `/coautoria/${p.slug}`, p.launch_forecast, p.registrations_open ? "Inscrições abertas" : "Inscrições encerradas"].filter(Boolean).join(" · "),
    badge: p.published ? "Publicado" : "Rascunho",
    muted: !p.published,
  }));
  return (
    <ListPage
      title="Coautoria"
      newHref="/admin/coautoria/novo"
      newLabel="Novo projeto"
      rows={rows}
      empty="Nenhum projeto de coautoria."
      description="Cada projeto tem sua própria página de vendas em /coautoria/endereco. O projeto marcado como atual também aparece em /coautoria e na página inicial."
    />
  );
}
