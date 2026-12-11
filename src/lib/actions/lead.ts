"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { z } from "zod";
import { CONSENT_TEXT } from "@/lib/consent";
import { publicClient } from "@/lib/supabase/public";

export type LeadState = {
  status: "idle" | "success" | "error";
  ref?: string;
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

const opt = (max: number) => z.string().trim().max(max).optional().or(z.literal("").transform(() => undefined));

const base = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo.").max(160),
  email: z.string().trim().email("Informe um e-mail válido.").max(200),
  whatsapp: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Informe um WhatsApp com DDD.")
    .refine((v) => v.replace(/\D/g, "").length <= 15, "Número muito longo."),
  instagram: opt(80),
  consent: z.literal("on", { message: "É preciso autorizar o contato para enviar." }),
});

const schemas = {
  publicacao: base.extend({
    book_type: z.string().trim().min(1, "Escolha o tipo de livro.").max(80),
    stage: z.string().trim().min(1, "Conte em que estágio está o projeto.").max(120),
    pages: opt(40),
    goal: z.string().trim().min(1, "Escolha o objetivo principal.").max(160),
    deadline: opt(80),
    materials: opt(600),
    message: z.string().trim().min(10, "Conte um pouco sobre a sua mensagem.").max(3000),
  }),
  coautoria: base.extend({
    city_state: z.string().trim().min(2, "Informe cidade e estado.").max(120),
    published_before: z.enum(["sim", "nao"], { message: "Responda se já publicou algum livro." }),
    reason: z.string().trim().min(10, "Conte por que deseja participar.").max(3000),
    coauthorship_id: opt(64),
  }),
  mapeamento: base.extend({
    station: z.string().trim().min(1, "Responda às perguntas do mapa.").max(200),
    materials: opt(600),
    build: opt(160),
    suggested_path: opt(600),
  }),
  contato: base.extend({
    whatsapp: z.string().trim().max(40).optional().or(z.literal("")),
    subject: opt(120),
    message: z.string().trim().min(5, "Escreva sua mensagem.").max(3000),
  }),
} as const;

const ANSWER_LABELS: Record<string, string> = {
  book_type: "Tipo de livro",
  stage: "Estágio do projeto",
  pages: "Estimativa de páginas",
  goal: "Objetivo com a publicação",
  deadline: "Prazo desejado",
  message: "Mensagem",
  published_before: "Já publicou livro",
  reason: "Por que deseja participar",
  subject: "Assunto",
  station: "Estágio da mensagem",
  materials: "Materiais que já possui",
  build: "O que deseja construir",
  suggested_path: "Caminho sugerido",
};

export async function submitLead(kind: keyof typeof schemas, _prev: LeadState, form: FormData): Promise<LeadState> {
  // Proteção contra robôs: campo invisível e tempo mínimo de preenchimento.
  if (form.get("website")) return { status: "success" };
  const startedAt = Number(form.get("started_at") || 0);
  if (startedAt && Date.now() - startedAt < 2500) {
    return { status: "error", message: "Envio muito rápido. Confira os dados e tente novamente." };
  }

  const raw = Object.fromEntries(
    [...form.entries()].filter(([, v]) => typeof v === "string").map(([k, v]) => [k, v as string]),
  );
  const parsed = schemas[kind].safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    const { website: _w, started_at: _s, ...values } = raw;
    void _w;
    void _s;
    return { status: "error", message: "Revise os campos destacados.", errors, values };
  }

  const data = parsed.data as Record<string, string | undefined>;
  const answers: Record<string, string> = {};
  for (const [k, label] of Object.entries(ANSWER_LABELS)) {
    const v = data[k];
    if (v) answers[label] = k === "published_before" ? (v === "sim" ? "Sim" : "Não") : v;
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim();
  const fingerprint = createHash("sha256")
    .update(`${ip}|${h.get("user-agent") || ""}|${process.env.LEAD_SALT || "aeon"}`)
    .digest("hex")
    .slice(0, 40);

  const db = publicClient();
  if (!db) {
    return { status: "error", message: "O envio ainda não está ativo. Fale conosco pelo WhatsApp." };
  }

  const { data: leadId, error } = await db.rpc("site_submit_lead", {
    payload: {
      kind,
      name: data.name,
      email: data.email,
      whatsapp: data.whatsapp,
      instagram: data.instagram,
      city_state: data.city_state,
      answers,
      coauthorship_id: data.coauthorship_id,
      source_page: String(form.get("source_page") || "").slice(0, 300),
      referrer: String(form.get("referrer") || "").slice(0, 500),
      utm_source: form.get("utm_source") || undefined,
      utm_medium: form.get("utm_medium") || undefined,
      utm_campaign: form.get("utm_campaign") || undefined,
      utm_term: form.get("utm_term") || undefined,
      utm_content: form.get("utm_content") || undefined,
      landing: String(form.get("landing") || "").slice(0, 300) || undefined,
      consent: true,
      consent_text: CONSENT_TEXT,
      client_fingerprint: fingerprint,
    },
  });

  if (error) {
    if (error.message.includes("limite")) {
      return { status: "error", message: "Recebemos vários envios seguidos. Aguarde alguns minutos ou fale pelo WhatsApp." };
    }
    console.error("site_submit_lead", error.message);
    return { status: "error", message: "Não conseguimos registrar seu envio agora. Tente novamente ou fale pelo WhatsApp." };
  }
  return { status: "success", ref: typeof leadId === "string" ? leadId : undefined };
}
