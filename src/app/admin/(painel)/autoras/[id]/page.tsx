import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm, Check, DeleteButton, F, ImageUpload, Section } from "@/components/admin/ui";
import { deleteAuthor, saveAuthor } from "@/lib/admin/actions";
import { requireStaff } from "@/lib/admin/auth";

export default async function AutoraForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireStaff();
  const isNew = id === "novo";
  const { data } = isNew ? { data: null } : await supabase.from("site_authors").select("*").eq("id", id).maybeSingle();
  if (!isNew && !data) notFound();
  const a = data ?? {};
  return (
    <div className="max-w-3xl">
      <Link href="/admin/autoras" className="text-sm text-muted underline">← Autoras</Link>
      <h1 className="display mt-4 text-[2.6rem]">{isNew ? "Nova autora" : a.name}</h1>
      <div className="mt-10">
        <AdminForm action={saveAuthor}>
          {!isNew && <input type="hidden" name="id" value={id} />}
          <Section title="Dados">
            <F label="Nome" name="name" defaultValue={a.name} required />
            <F label="Biografia" name="bio" defaultValue={a.bio} textarea rows={6} hint="Aparece na página das obras dela. Use apenas informações confirmadas pela autora." />
            <F label="Instagram" name="instagram" defaultValue={a.instagram} placeholder="@perfil" />
            <ImageUpload name="photo_url" label="Fotografia" defaultValue={a.photo_url} folder="autoras" />
            <div className="grid gap-6 md:grid-cols-2">
              <F label="Ordem" name="sort" type="number" defaultValue={a.sort ?? 0} />
              <F label="Endereço (slug)" name="slug" defaultValue={a.slug} />
            </div>
            <Check name="published" label="Visível no site" defaultChecked={isNew ? true : a.published} />
          </Section>
        </AdminForm>
      </div>
      {!isNew && (
        <div className="mt-10 border-t border-line pt-6">
          <DeleteButton action={deleteAuthor.bind(null, id)} label="Remover esta autora" />
        </div>
      )}
    </div>
  );
}
