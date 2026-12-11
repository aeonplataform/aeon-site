import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm, Check, DeleteButton, F, GalleryUpload, ImageUpload, Section, VideoListUpload } from "@/components/admin/ui";
import { deleteBook, saveBook } from "@/lib/admin/actions";
import { requireStaff } from "@/lib/admin/auth";
import { BOOK_STATUS_LABEL, type BookStatus } from "@/lib/types";

export default async function LivroForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireStaff();
  const isNew = id === "novo";
  const [{ data: book }, { data: authors }, { data: links }] = await Promise.all([
    isNew ? { data: null } : supabase.from("site_books").select("*").eq("id", id).maybeSingle(),
    supabase.from("site_authors").select("id,name").order("name"),
    isNew ? { data: [] } : supabase.from("site_book_authors").select("author_id").eq("book_id", id),
  ]);
  if (!isNew && !book) notFound();
  const linked = new Set((links ?? []).map((l) => l.author_id));
  const b = book ?? {};

  return (
    <div className="max-w-3xl">
      <Link href="/admin/livros" className="text-sm text-muted underline">← Livros</Link>
      <h1 className="display mt-4 text-[2.6rem]">{isNew ? "Nova obra" : b.title}</h1>
      {!isNew && b.published && (
        <Link href={`/livros/${b.slug}`} target="_blank" className="mt-2 inline-block text-sm text-blue underline">Ver no site</Link>
      )}
      <div className="mt-10">
        <AdminForm action={saveBook}>
          {!isNew && <input type="hidden" name="id" value={id} />}
          <Section title="Obra">
            <F label="Título" name="title" defaultValue={b.title} required />
            <F label="Subtítulo" name="subtitle" defaultValue={b.subtitle} />
            <div className="grid gap-6 md:grid-cols-2">
              <F label="Categoria" name="category" defaultValue={b.category} placeholder="Ex.: Devocional" />
              <div className="field">
                <label htmlFor="a-status">Status editorial</label>
                <select id="a-status" name="status" defaultValue={b.status ?? ""} className="input">
                  <option value="">Sem status</option>
                  {(Object.keys(BOOK_STATUS_LABEL) as BookStatus[]).map((k) => <option key={k} value={k}>{BOOK_STATUS_LABEL[k]}</option>)}
                </select>
              </div>
            </div>
            <F label="Sinopse" name="synopsis" defaultValue={b.synopsis} textarea rows={7} hint="Separe parágrafos com uma linha em branco." />
            <div className="field">
              <span className="text-[0.78rem] font-semibold tracking-[0.06em] text-ink">Autoras</span>
              <div className="grid gap-2 sm:grid-cols-2">
                {(authors ?? []).map((a) => (
                  <label key={a.id} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" name="authors" value={a.id} defaultChecked={linked.has(a.id)} className="h-4 w-4 accent-ink" />
                    {a.name}
                  </label>
                ))}
              </div>
              <p className="hint">
                Não encontrou? <Link href="/admin/autoras/novo" className="underline">Cadastre a autora</Link> e volte aqui.
              </p>
            </div>
          </Section>
          <Section title="Imagens">
            <ImageUpload name="cover_url" label="Capa" defaultValue={b.cover_url} folder="livros" hint="Proporção 4:5 (vertical). JPG, PNG ou WEBP." />
            <ImageUpload
              name="portrait_url"
              label="Foto da autora com a obra"
              defaultValue={b.portrait_url}
              folder="autoras"
              hint="Aparece na galeria “As mulheres por trás das mensagens”. Use apenas fotos reais e autorizadas. Proporção 4:5."
            />
            <F label="Descrição da foto da autora (acessibilidade)" name="portrait_alt" defaultValue={b.portrait_alt} placeholder="Ex.: Fulana segurando o livro..." />
            <F
              label="Ponto focal da foto da autora"
              name="portrait_focus"
              defaultValue={b.portrait_focus}
              placeholder="50% 40%"
              hint="Dois números em %: horizontal e vertical. 50% 20% mostra mais o alto da foto (rosto); 50% 70% mostra mais a parte de baixo (livro). Vazio usa 50% 40%."
            />
            <GalleryUpload name="gallery" label="Fotografias adicionais da obra" defaultValue={b.gallery ?? []} folder="livros" />
          </Section>
          <Section title="Página da obra" description="Cada bloco só aparece no site quando estiver preenchido. Use apenas informações reais e autorizadas.">
            <F label="História por trás da mensagem" name="story" defaultValue={b.story} textarea rows={6} />
            <F label="Processo de desenvolvimento editorial" name="process" defaultValue={b.process} textarea rows={6} />
            <F label="Detalhes do projeto gráfico" name="design_notes" defaultValue={b.design_notes} textarea rows={4} />
            <GalleryUpload name="interior" label="Fotografias internas do livro" defaultValue={b.interior ?? []} folder="livros" />
            <GalleryUpload name="backstage" label="Bastidores" defaultValue={b.backstage ?? []} folder="livros" />
            <GalleryUpload name="launch" label="Registros de lançamento" defaultValue={b.launch ?? []} folder="livros" />
            <VideoListUpload name="videos" label="Vídeos de entrega e lançamento" defaultValue={b.videos ?? []} folder="livros" />
          </Section>
          <Section title="Comercial e publicação">
            <F label="Link de compra (guardado, não aparece no site por enquanto)" name="purchase_url" type="url" defaultValue={b.purchase_url} placeholder="https://" />
            <div className="grid gap-6 md:grid-cols-3">
              <F label="Data de lançamento" name="release_date" type="date" defaultValue={b.release_date} />
              <F label="Ordem de exibição (1 abre a galeria de autoras)" name="sort" type="number" defaultValue={b.sort ?? 0} />
              <F label="Endereço (slug)" name="slug" defaultValue={b.slug} hint="Gerado a partir do título se vazio." />
            </div>
            <Check name="published" label="Publicado no site" defaultChecked={isNew ? false : b.published} />
            <Check name="featured" label="Destaque na página inicial" defaultChecked={b.featured} />
          </Section>
        </AdminForm>
      </div>
      {!isNew && (
        <div className="mt-10 border-t border-line pt-6">
          <DeleteButton action={deleteBook.bind(null, id)} label="Remover esta obra" />
        </div>
      )}
    </div>
  );
}
