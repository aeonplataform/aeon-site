import { ListPage } from "@/components/admin/ListPage";
import { requireStaff } from "@/lib/admin/auth";
import { BOOK_STATUS_LABEL, type BookStatus } from "@/lib/types";

export default async function Livros() {
  const { supabase } = await requireStaff();
  const { data } = await supabase
    .from("site_books")
    .select("id,title,cover_url,status,published,featured,site_book_authors(site_authors(name))")
    .order("sort")
    .order("created_at", { ascending: false });
  type Row = { id: string; title: string; cover_url: string | null; status: BookStatus | null; published: boolean; featured: boolean; site_book_authors: { site_authors: { name: string } | null }[] };
  const rows = ((data ?? []) as unknown as Row[]).map((b) => ({
    id: b.id,
    href: `/admin/livros/${b.id}`,
    title: b.title,
    image: b.cover_url ?? null,
    meta: [b.site_book_authors.map((x) => x.site_authors?.name).filter(Boolean).join(", "), b.status ? BOOK_STATUS_LABEL[b.status] : null, b.featured ? "Destaque na home" : null].filter(Boolean).join(" · "),
    badge: b.published ? "Publicado" : "Oculto",
    muted: !b.published,
  }));
  return <ListPage title="Livros" newHref="/admin/livros/novo" newLabel="Nova obra" rows={rows} empty="Nenhuma obra cadastrada." description="Obras marcadas como destaque aparecem na página inicial. Obras ocultas não aparecem no site." />;
}
