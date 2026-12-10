import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm, Check, DeleteButton, F, ImageUpload, ListEditor, Section } from "@/components/admin/ui";
import { deleteCoauthorship, saveCoauthorship } from "@/lib/admin/actions";
import { requireStaff } from "@/lib/admin/auth";
import { SITE_URL } from "@/lib/env";

export default async function CoautoriaForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireStaff();
  const isNew = id === "novo";
  const { data } = isNew ? { data: null } : await supabase.from("site_coauthorship_projects").select("*").eq("id", id).maybeSingle();
  if (!isNew && !data) notFound();
  const p = data ?? {};
  const pageUrl = p.slug ? `${SITE_URL}/coautoria/${p.slug}` : null;

  return (
    <div className="max-w-3xl">
      <Link href="/admin/coautoria" className="text-sm text-muted underline">← Coautoria</Link>
      <h1 className="display mt-4 text-[2.6rem]">{isNew ? "Novo projeto" : p.book_title || `Projeto ${p.slug}`}</h1>
      {!isNew && (
        <p className="mt-3 text-sm text-muted">
          {p.published ? (
            <>
              Página pública: <a href={`/coautoria/${p.slug}`} target="_blank" className="break-all text-blue underline">{pageUrl}</a>
            </>
          ) : (
            <>Esta página está oculta do público. Só a equipe logada consegue ver a prévia.</>
          )}{" "}
          · <a href={`/admin/previa/coautoria/${id}`} target="_blank" className="text-blue underline">Ver prévia</a>
        </p>
      )}

      <div className="mt-10">
        <AdminForm action={saveCoauthorship}>
          {!isNew && <input type="hidden" name="id" value={id} />}

          <Section title="Publicação">
            <F label="Endereço da página (slug)" name="slug" defaultValue={p.slug} hint="Ex.: 2027 gera /coautoria/2027. Use letras, números e hífen." />
            <Check name="published" label="Página publicada" defaultChecked={p.published} />
            <Check name="is_current" label="Projeto atual" hint="Aparece em /coautoria e no destaque da página inicial. Só um projeto pode ser o atual." defaultChecked={isNew ? false : p.is_current} />
            <Check name="registrations_open" label="Inscrições abertas" defaultChecked={isNew ? true : p.registrations_open} />
          </Section>

          <Section title="Primeira dobra">
            <F label="Nome oficial do livro" name="book_title" defaultValue={p.book_title} hint="Deixe vazio enquanto não estiver definido." />
            <F label="Título principal" name="hero_title" defaultValue={p.hero_title} />
            <F label="Subtítulo" name="hero_subtitle" defaultValue={p.hero_subtitle} textarea rows={3} />
            <ImageUpload name="cover_url" label="Capa ou mockup oficial" defaultValue={p.cover_url} folder="coautoria" />
            <div className="field max-w-xs">
              <label htmlFor="a-accent">Cor de destaque do projeto</label>
              <input id="a-accent" name="accent_color" type="text" defaultValue={p.accent_color ?? ""} placeholder="#5989AA" className="input" pattern="^#[0-9A-Fa-f]{6}$" />
              <p className="hint">Opcional. Código hexadecimal da identidade do projeto.</p>
            </div>
          </Section>

          <Section title="Apresentação da obra" description="Campos vazios não aparecem na página.">
            <F label="Descrição" name="description" defaultValue={p.description} textarea rows={3} />
            <F label="Tema central" name="theme" defaultValue={p.theme} textarea rows={2} />
            <F label="Propósito da obra" name="purpose" defaultValue={p.purpose} textarea rows={3} />
            <F label="Público leitor" name="audience" defaultValue={p.audience} textarea rows={2} />
            <F label="Visão editorial" name="editorial_vision" defaultValue={p.editorial_vision} textarea rows={3} />
            <div className="grid gap-6 md:grid-cols-2">
              <F label="Número de coautoras" name="coauthor_count" type="number" defaultValue={p.coauthor_count} />
              <F label="Previsão de lançamento" name="launch_forecast" defaultValue={p.launch_forecast} placeholder="Janeiro de 2027" />
            </div>
            <div className="field">
              <span className="text-[0.78rem] font-semibold tracking-[0.06em] text-ink">Cronograma</span>
              <ListEditor name="schedule" defaultValue={p.schedule ?? []} addLabel="Adicionar etapa" columns={[{ key: "date", label: "Data" }, { key: "label", label: "Etapa" }]} />
            </div>
          </Section>

          <Section title="O que está incluído" description="Só os itens marcados como confirmados aparecem no site.">
            <ListEditor name="included" defaultValue={p.included ?? []} addLabel="Adicionar entrega" columns={[{ key: "text", label: "Entrega" }, { key: "confirmed", label: "Confirmado", type: "checkbox" }]} />
          </Section>

          <Section title="Investimento" description="Enquanto a opção abaixo estiver desmarcada, a página mostra apenas a chamada para manifestação de interesse.">
            <Check name="show_investment" label="Exibir condições comerciais no site" defaultChecked={p.show_investment} />
            <div className="grid gap-6 md:grid-cols-2">
              <F label="Valor integral" name="price_full" defaultValue={p.price_full} placeholder="R$ 0.000,00" />
              <F label="Parcelamento" name="installments" defaultValue={p.installments} placeholder="Até 10x de R$ 000,00" />
              <F label="Quantidade de vagas" name="spots" defaultValue={p.spots} />
              <F label="Prazo de inscrição" name="registration_deadline" defaultValue={p.registration_deadline} />
            </div>
            <F label="Condições de pagamento" name="payment_terms" defaultValue={p.payment_terms} textarea rows={2} />
            <F label="Link de pagamento" name="payment_url" type="url" defaultValue={p.payment_url} placeholder="https://" />
            <F label="Condições contratuais" name="contract_terms" defaultValue={p.contract_terms} textarea rows={4} />
          </Section>
        </AdminForm>
      </div>
      {!isNew && (
        <div className="mt-10 border-t border-line pt-6">
          <DeleteButton action={deleteCoauthorship.bind(null, id)} label="Remover este projeto" />
        </div>
      )}
    </div>
  );
}
