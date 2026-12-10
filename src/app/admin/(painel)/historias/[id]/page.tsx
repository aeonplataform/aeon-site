import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm, Check, DeleteButton, F, ImageUpload, Section, VideoUpload } from "@/components/admin/ui";
import { deleteTestimonial, saveTestimonial } from "@/lib/admin/actions";
import { requireStaff } from "@/lib/admin/auth";

export default async function HistoriaForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireStaff();
  const isNew = id === "novo";
  const [{ data }, { data: books }] = await Promise.all([
    isNew ? { data: null } : supabase.from("site_testimonials").select("*").eq("id", id).maybeSingle(),
    supabase.from("site_books").select("id,title").order("title"),
  ]);
  if (!isNew && !data) notFound();
  const t = data ?? {};
  return (
    <div className="max-w-3xl">
      <Link href="/admin/historias" className="text-sm text-muted underline">← Histórias reais</Link>
      <h1 className="display mt-4 text-[2.6rem]">{isNew ? "Novo registro" : t.author_name}</h1>
      <div className="mt-10">
        <AdminForm action={saveTestimonial}>
          {!isNew && <input type="hidden" name="id" value={id} />}
          <Section title="Registro">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="field">
                <label htmlFor="a-kind">Tipo</label>
                <select id="a-kind" name="kind" defaultValue={t.kind ?? "depoimento"} className="input">
                  <option value="depoimento">Depoimento escrito</option>
                  <option value="video">Vídeo</option>
                  <option value="foto">Fotografia</option>
                  <option value="bastidores">Bastidores</option>
                  <option value="lancamento">Lançamento</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="a-book">Obra relacionada</label>
                <select id="a-book" name="book_id" defaultValue={t.book_id ?? ""} className="input">
                  <option value="">Nenhuma</option>
                  {(books ?? []).map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}
                </select>
              </div>
              <F label="Nome da autora" name="author_name" defaultValue={t.author_name} required />
              <F label="Descrição curta" name="author_role" defaultValue={t.author_role} placeholder="Ex.: autora de ..." />
            </div>
            <F label="Depoimento" name="quote" defaultValue={t.quote} textarea rows={5} />
            <VideoUpload name="video_url" label="Vídeo" defaultValue={t.video_url} folder="historias" hint="Vídeo vertical da entrega, do lançamento ou do depoimento. Arquivo MP4 de até 50 MB, ou link do YouTube ou Vimeo." />
            <ImageUpload name="poster_url" label="Capa do vídeo" defaultValue={t.poster_url} folder="historias" hint="Opcional. Imagem vertical que aparece antes de dar play." />
            <ImageUpload name="image_url" label="Fotografia" defaultValue={t.image_url} folder="historias" />
            <F label="Ordem" name="sort" type="number" defaultValue={t.sort ?? 0} />
            <Check name="published" label="Publicado no site" hint="Confirme que há autorização de uso antes de publicar." defaultChecked={t.published} />
          </Section>
        </AdminForm>
      </div>
      {!isNew && (
        <div className="mt-10 border-t border-line pt-6">
          <DeleteButton action={deleteTestimonial.bind(null, id)} />
        </div>
      )}
    </div>
  );
}
