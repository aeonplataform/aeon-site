import { ListPage } from "@/components/admin/ListPage";
import { requireStaff } from "@/lib/admin/auth";

export default async function Autoras() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("site_authors").select("id,name,photo_url,published,bio").order("sort").order("name");
  const rows = (data ?? []).map((a) => ({
    id: a.id,
    href: `/admin/autoras/${a.id}`,
    title: a.name,
    image: a.photo_url ?? null,
    meta: a.bio ? a.bio.slice(0, 90) : "Sem biografia",
    badge: a.published ? undefined : "Oculta",
    muted: !a.published,
  }));
  return <ListPage title="Autoras" newHref="/admin/autoras/novo" newLabel="Nova autora" rows={rows} empty="Nenhuma autora cadastrada." />;
}
