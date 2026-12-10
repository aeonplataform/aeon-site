import { ListPage } from "@/components/admin/ListPage";
import { requireStaff } from "@/lib/admin/auth";

const KIND: Record<string, string> = { depoimento: "Depoimento", video: "Vídeo", foto: "Foto", bastidores: "Bastidores", lancamento: "Lançamento" };

export default async function Historias() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("site_testimonials").select("id,kind,author_name,quote,image_url,published").order("sort").order("created_at", { ascending: false });
  const rows = (data ?? []).map((t) => ({
    id: t.id,
    href: `/admin/historias/${t.id}`,
    title: t.author_name,
    image: t.image_url ?? null,
    meta: `${KIND[t.kind]}${t.quote ? ` · “${t.quote.slice(0, 70)}”` : ""}`,
    badge: t.published ? "Publicado" : "Oculto",
    muted: !t.published,
  }));
  return (
    <ListPage
      title="Histórias reais"
      newHref="/admin/historias/novo"
      newLabel="Novo registro"
      rows={rows}
      empty="Nenhum registro ainda. A seção só aparece no site quando houver ao menos um registro publicado."
      description="Depoimentos, vídeos de autoras recebendo seus livros, bastidores e lançamentos. Publique apenas com autorização de uso de imagem e texto."
    />
  );
}
