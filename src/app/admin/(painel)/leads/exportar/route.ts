import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { LEAD_KIND, LEAD_STATUS, leadAnswers, type Lead } from "@/lib/types";

export const dynamic = "force-dynamic";

function cell(v: unknown) {
  let s = v === null || v === undefined ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // evita injeção de fórmula em planilhas
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: role } = await supabase.rpc("site_role");
  if (role !== "admin" && role !== "comercial") return new NextResponse("Acesso negado", { status: 403 });

  const sp = request.nextUrl.searchParams;
  let q = supabase.from("site_leads").select("*").order("created_at", { ascending: false }).limit(10000);
  const tipo = sp.get("tipo");
  const status = sp.get("status");
  const origem = sp.get("origem");
  if (tipo && tipo in LEAD_KIND) q = q.eq("kind", tipo);
  if (status && status in LEAD_STATUS) q = q.eq("status", status);
  if (origem) q = origem === "direto" ? q.is("utm_source", null) : q.eq("utm_source", origem);
  const { data, error } = await q;
  if (error) return new NextResponse(error.message, { status: 500 });

  const leads = (data ?? []) as Lead[];
  const answers = new Map(leads.map((l) => [l.id, Object.fromEntries(leadAnswers(l))]));
  const answerKeys = [...new Set([...answers.values()].flatMap((a) => Object.keys(a)))];
  const header = [
    "Data de entrada", "Tipo", "Status", "Nome", "E-mail", "WhatsApp", "Instagram", "Cidade/UF",
    ...answerKeys,
    "Página de origem", "Referência", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "Observações",
  ];
  const lines = leads.map((l) =>
    [
      new Date(l.created_at).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
      LEAD_KIND[l.kind], LEAD_STATUS[l.status], l.name, l.email, l.whatsapp, l.instagram, l.city_state,
      ...answerKeys.map((k) => answers.get(l.id)?.[k]),
      l.source_page, l.referrer, l.utm_source, l.utm_medium, l.utm_campaign, l.utm_term, l.utm_content, l.notes,
    ].map(cell).join(";"),
  );
  const csv = "﻿" + [header.map(cell).join(";"), ...lines].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-aeon-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
