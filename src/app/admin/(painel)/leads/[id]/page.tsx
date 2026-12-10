import { leadWhatsapp } from "@/lib/whatsapp";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm, DeleteButton } from "@/components/admin/ui";
import { deleteLead, updateLead } from "@/lib/admin/actions";
import { requireStaff } from "@/lib/admin/auth";
import { LEAD_KIND, LEAD_STATUS, type Lead, type LeadStatus } from "@/lib/types";

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, role } = await requireStaff({ leads: true });
  const { data } = await supabase.from("site_leads").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const l = data as Lead;
  let project: string | null = null;
  if (l.coauthorship_id) {
    const { data: p } = await supabase.from("site_coauthorship_projects").select("book_title,slug").eq("id", l.coauthorship_id).maybeSingle();
    project = p?.book_title || p?.slug || null;
  }
  const wa = leadWhatsapp(l.whatsapp);
  const info: [string, string | null][] = [
    ["E-mail", l.email],
    ["WhatsApp", l.whatsapp],
    ["Instagram", l.instagram],
    ["Cidade e estado", l.city_state],
    ["Projeto de coautoria", project],
    ...Object.entries(l.answers ?? {}),
  ];
  const origin: [string, string | null][] = [
    ["Data de entrada", new Date(l.created_at).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })],
    ["Página", l.source_page],
    ["Referência", l.referrer],
    ["utm_source", l.utm_source],
    ["utm_medium", l.utm_medium],
    ["utm_campaign", l.utm_campaign],
    ["utm_term", l.utm_term],
    ["utm_content", l.utm_content],
  ];

  return (
    <div className="max-w-4xl">
      <Link href="/admin/leads" className="text-sm text-muted underline">← Leads</Link>
      <p className="eyebrow mt-6">{LEAD_KIND[l.kind]}</p>
      <h1 className="display mt-2 text-[2.6rem]">{l.name}</h1>
      <div className="mt-6 flex flex-wrap gap-3">
        {wa && (
          <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary min-h-10 px-4 text-[0.7rem]">
            Abrir WhatsApp
          </a>
        )}
        <a href={`mailto:${l.email}`} className="btn btn-ghost min-h-10 px-4 text-[0.7rem]">Enviar e-mail</a>
      </div>

      <dl className="mt-10 divide-y divide-line border-y border-line">
        {info.filter(([, v]) => v).map(([k, v]) => (
          <div key={k} className="grid gap-1 py-4 md:grid-cols-3">
            <dt className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">{k}</dt>
            <dd className="whitespace-pre-line md:col-span-2">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10">
        <h2 className="display text-[1.65rem]">Atendimento</h2>
        <div className="mt-6">
          <AdminForm action={updateLead}>
            <input type="hidden" name="id" value={l.id} />
            <div className="field max-w-xs">
              <label htmlFor="status">Status comercial</label>
              <select id="status" name="status" defaultValue={l.status} className="input">
                {(Object.keys(LEAD_STATUS) as LeadStatus[]).map((k) => <option key={k} value={k}>{LEAD_STATUS[k]}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="notes">Observações internas</label>
              <textarea id="notes" name="notes" defaultValue={l.notes ?? ""} rows={6} className="input" />
            </div>
          </AdminForm>
        </div>
      </div>

      <details className="mt-10 border-t border-line pt-6">
        <summary className="cursor-pointer text-sm font-semibold text-ink">Origem e consentimento</summary>
        <dl className="mt-4 space-y-2 text-sm">
          {origin.filter(([, v]) => v).map(([k, v]) => (
            <div key={k} className="flex gap-4"><dt className="w-36 shrink-0 text-muted">{k}</dt><dd className="break-all">{v}</dd></div>
          ))}
          <div className="flex gap-4"><dt className="w-36 shrink-0 text-muted">Consentimento</dt><dd>{l.consent_text}</dd></div>
        </dl>
      </details>

      {role === "admin" && (
        <div className="mt-10 border-t border-line pt-6">
          <p className="mb-3 text-sm text-muted">Remova o registro quando a pessoa pedir a exclusão dos dados (LGPD).</p>
          <DeleteButton action={deleteLead.bind(null, l.id)} label="Excluir este lead" />
        </div>
      )}
    </div>
  );
}
