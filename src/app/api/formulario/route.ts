import { cookies } from "next/headers";
import { after } from "next/server";
import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/env";
import { FLOWS } from "@/lib/flows";
import type { Answer, UploadedFile } from "@/lib/flows/types";
import { checkFlow, visibleSteps } from "@/lib/flows/validate";
import { interestOf, isProduct, PRODUCTS } from "@/lib/products";
import { clientFingerprint, noStore, readJson, sameOrigin } from "@/lib/request";
import { RESULT_COOKIE_OPTIONS, resultCookie, TOKEN } from "@/lib/result";
import { publicClient } from "@/lib/supabase/public";

export const maxDuration = 120;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const UTMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const str = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined);
const reply = (body: unknown, status: number) => Response.json(body, { status, headers: noStore });

const readable = (v: Answer): string =>
  typeof v === "string" ? v : v.map((x) => (typeof x === "string" ? x : x.name)).join("; ");

/** Recebe o formulário de qualquer frente comercial, valida de novo no servidor e registra no CRM. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return reply({ error: "Envio não permitido." }, 403);
  const body = await readJson(req, 40_000);
  if (!body || !isProduct(body.product)) return reply({ error: "Dados inválidos." }, 400);
  if (body.website) return reply({ error: "Dados inválidos." }, 400); // campo invisível: só robôs preenchem
  const requestKey = str(body.request_key, 40);
  if (!requestKey || !UUID.test(requestKey)) return reply({ error: "Dados inválidos." }, 400);
  if (body.consent !== true) return reply({ error: "É preciso autorizar o uso dos dados para enviar.", step: "consentimento" }, 422);

  const product = PRODUCTS[body.product];
  const flow = FLOWS[body.product];
  const checked = checkFlow(flow, (body.answers ?? {}) as Record<string, unknown>);
  if (!checked.ok) return reply({ error: checked.error, step: checked.step }, 422);
  const { answers } = checked;

  const db = publicClient();
  if (!db) return reply({ error: "O envio ainda não está ativo nesta página." }, 503);

  const view = visibleSteps(flow, answers)
    .filter((s) => answers[s.id] !== undefined)
    .map((s) => ({ id: s.id, q: s.title, a: readable(answers[s.id]!) }));
  // Contexto que a pessoa não digita: a oferta em que clicou e o projeto da frente.
  const interest = interestOf(product, flow.interest ? flow.interest.key(answers) : body.interest);
  if (interest) {
    answers.interesse = interest;
    view.unshift({ id: "interesse", q: product.interestLabel ?? "Interesse", a: interest });
  }
  if (product.project) {
    answers.projeto = product.project;
    view.unshift({ id: "projeto", q: "Projeto", a: product.project });
  }
  const files = flow.steps.flatMap((s) => (s.kind === "files" ? ((answers[s.id] as UploadedFile[] | undefined) ?? []) : []));
  const origin = (body.origin && typeof body.origin === "object" ? body.origin : {}) as Record<string, unknown>;

  const { data, error } = await db.rpc("site_submit_product_lead", {
    payload: {
      product: product.key,
      flow_version: flow.version,
      request_key: requestKey,
      name: answers.nome,
      email: answers.email,
      whatsapp: answers.whatsapp,
      instagram: instagramOf(answers.instagram),
      city_state: str(answers.cidade, 120),
      answers,
      answers_view: view,
      files: files.map((f) => ({ path: str(f?.path, 200), name: str(f?.name, 160) })),
      wants_result: Boolean(product.resultPath),
      source_page: str(body.source_page, 300)?.split(/[?#]/)[0],
      referrer: str(origin.referrer, 500),
      landing: str(origin.landing, 300),
      ...Object.fromEntries(UTMS.map((k) => [k, str(origin[k], 200)])),
      consent: true,
      consent_text: flow.consent,
      client_fingerprint: clientFingerprint(req.headers),
    },
  });

  const saved = data as { lead_id?: string; token?: string } | null;
  if (error || !saved?.lead_id) {
    if (error?.message.includes("limite")) return reply({ error: "Recebemos vários envios seguidos. Aguarde alguns minutos e tente de novo." }, 429);
    console.error("site_submit_product_lead", error?.message ?? "sem retorno");
    return reply({ error: "Não conseguimos registrar seu envio agora. Suas respostas continuam aqui: tente de novo em instantes." }, 502);
  }

  const { token } = saved;
  if (product.resultPath && token && TOKEN.test(token)) {
    (await cookies()).set(resultCookie(product.key), token, RESULT_COOKIE_OPTIONS);
    after(() => requestAnalysis(token));
  }
  return reply({ ref: saved.lead_id }, 201);
}

function instagramOf(v: Answer | undefined) {
  return typeof v === "string" && /^(@|https?:|www\.|\S+\.\S+$)/.test(v) ? v.slice(0, 80) : undefined;
}

/** Pede a análise. Se falhar, o registro já está salvo e segue para revisão da equipe. */
async function requestAnalysis(token: string) {
  try {
    const r = await fetch(`${SUPABASE_URL}/functions/v1/aeon-lead-analysis`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY },
      body: JSON.stringify({ token }),
      signal: AbortSignal.timeout(110_000),
    });
    if (!r.ok) console.error("aeon-lead-analysis", r.status);
  } catch (e) {
    console.error("aeon-lead-analysis", e instanceof Error ? e.name : "falha");
  }
}
