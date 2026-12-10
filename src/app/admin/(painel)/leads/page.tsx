import { leadWhatsapp } from "@/lib/whatsapp";
import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { LEAD_KIND, LEAD_STATUS, type Lead, type LeadKind, type LeadStatus } from "@/lib/types";

type SP = { tipo?: string; status?: string; origem?: string; q?: string; pagina?: string };
const PAGE = 50;

export default async function Leads({ searchParams }: { searchParams: Promise<SP> }) {
  const { supabase } = await requireStaff({ leads: true });
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.pagina) || 1);

  let q = supabase
    .from("site_leads")
    .select("id,created_at,kind,name,email,whatsapp,status,utm_source,utm_campaign,source_page", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE, page * PAGE - 1);
  if (sp.tipo && sp.tipo in LEAD_KIND) q = q.eq("kind", sp.tipo);
  if (sp.status && sp.status in LEAD_STATUS) q = q.eq("status", sp.status);
  if (sp.origem) q = sp.origem === "direto" ? q.is("utm_source", null) : q.eq("utm_source", sp.origem);
  if (sp.q) {
    const term = sp.q.replace(/[%,()]/g, " ").trim();
    if (term) q = q.or(`name.ilike.%${term}%,email.ilike.%${term}%,whatsapp.ilike.%${term}%`);
  }
  const [{ data, count, error }, sources] = await Promise.all([
    q,
    supabase.from("site_leads").select("utm_source").not("utm_source", "is", null).limit(1000),
  ]);
  const origins = [...new Set((sources.data ?? []).map((s) => s.utm_source as string))].sort();
  const rows = (data ?? []) as Pick<Lead, "id" | "created_at" | "kind" | "name" | "email" | "whatsapp" | "status" | "utm_source" | "utm_campaign" | "source_page">[];
  const qs = new URLSearchParams(Object.entries(sp).filter(([k, v]) => v && k !== "pagina") as [string, string][]);
  const pages = Math.ceil((count ?? 0) / PAGE);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-[2.6rem]">Leads</h1>
          <p className="mt-2 text-sm text-muted">{count ?? 0} registros</p>
        </div>
        <a href={`/admin/leads/exportar?${qs.toString()}`} className="btn btn-ghost min-h-10 px-4 text-[0.7rem]">
          Exportar CSV
        </a>
      </div>

      <form className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" method="get">
        <input name="q" defaultValue={sp.q} placeholder="Buscar nome, e-mail ou WhatsApp" className="input lg:col-span-2" />
        <select name="tipo" defaultValue={sp.tipo ?? ""} className="input" aria-label="Tipo">
          <option value="">Todos os tipos</option>
          {(Object.keys(LEAD_KIND) as LeadKind[]).map((k) => <option key={k} value={k}>{LEAD_KIND[k]}</option>)}
        </select>
        <select name="status" defaultValue={sp.status ?? ""} className="input" aria-label="Status">
          <option value="">Todos os status</option>
          {(Object.keys(LEAD_STATUS) as LeadStatus[]).map((k) => <option key={k} value={k}>{LEAD_STATUS[k]}</option>)}
        </select>
        <select name="origem" defaultValue={sp.origem ?? ""} className="input" aria-label="Origem">
          <option value="">Todas as origens</option>
          <option value="direto">Sem UTM (direto/orgânico)</option>
          {origins.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <div className="flex gap-3 sm:col-span-2 lg:col-span-5">
          <button className="btn btn-primary min-h-10 px-5 text-[0.7rem]">Filtrar</button>
          <Link href="/admin/leads" className="btn btn-ghost min-h-10 px-5 text-[0.7rem]">Limpar</Link>
        </div>
      </form>

      {error && <p className="mt-6 text-sm text-[#a3423a]">Erro ao carregar: {error.message}</p>}

      <div className="mt-8 overflow-x-auto border border-line bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-cream text-xs tracking-[0.1em] text-muted uppercase">
            <tr>
              <th className="px-4 py-3 font-semibold">Entrada</th>
              <th className="px-4 py-3 font-semibold">Nome</th>
              <th className="px-4 py-3 font-semibold">Tipo</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Origem</th>
              <th className="px-4 py-3 font-semibold">Contato</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((l) => (
              <tr key={l.id} className="border-t border-line hover:bg-paper">
                <td className="px-4 py-3 whitespace-nowrap text-muted">
                  {new Date(l.created_at).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" })}
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/leads/${l.id}`} className="font-semibold text-ink underline-offset-2 hover:underline">{l.name}</Link>
                </td>
                <td className="px-4 py-3">{LEAD_KIND[l.kind]}</td>
                <td className="px-4 py-3">
                  <span className={`inline-block px-2 py-0.5 text-xs ${l.status === "novo" ? "bg-blue text-white" : "bg-mist text-ink"}`}>{LEAD_STATUS[l.status]}</span>
                </td>
                <td className="px-4 py-3 text-muted">{l.utm_source ? `${l.utm_source}${l.utm_campaign ? ` / ${l.utm_campaign}` : ""}` : l.source_page || "direto"}</td>
                <td className="px-4 py-3 text-muted">
                  {l.whatsapp && (
                    <a className="underline" href={`https://wa.me/${leadWhatsapp(l.whatsapp)}`} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                  )}{" "}
                  <a className="underline" href={`mailto:${l.email}`}>E-mail</a>
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-muted">Nenhum lead encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div className="mt-6 flex items-center gap-4 text-sm">
          {page > 1 && <Link className="underline" href={`?${qs.toString()}&pagina=${page - 1}`}>Anterior</Link>}
          <span className="text-muted">Página {page} de {pages}</span>
          {page < pages && <Link className="underline" href={`?${qs.toString()}&pagina=${page + 1}`}>Próxima</Link>}
        </div>
      )}
    </div>
  );
}
