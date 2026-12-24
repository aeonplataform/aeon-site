"use client";

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Camada de eventos da AEON.
 * - Nomes padronizados (lista abaixo). Nomes antigos dos componentes são traduzidos.
 * - Nenhum dado pessoal entra em nome, parâmetro ou URL de evento: só seção, página e etapa.
 * - Contagem própria (sem cookie e sem identificador) vai para o banco da AEON.
 * - Google e Meta só recebem eventos se a visitante aceitou cookies de medição.
 */
export const EVENTS = [
  "page_view",
  "view_method",
  "view_ecosystem",
  "view_portfolio",
  "view_book",
  "whatsapp_click",
  "diagnostic_start",
  "diagnostic_complete",
  "project_form_start",
  "project_form_submit",
  "lead_created",
  "link_click",
  "cta_click",
  "form_start",
  "form_step",
  "form_submit",
  "contact_request",
] as const;
export type EventName = (typeof EVENTS)[number];

const LEGACY: Record<string, EventName[]> = {
  lead_publicacao: ["project_form_submit", "lead_created"],
  lead_mapeamento: ["lead_created"],
  lead_coautoria: ["lead_created"],
  lead_contato: ["lead_created"],
};

/** Conversões que vão para as plataformas de anúncio (só após aceite). */
const META_EVENTS: Partial<Record<EventName, string>> = {
  whatsapp_click: "Contact",
  lead_created: "Lead",
  diagnostic_complete: "CompleteRegistration",
  view_book: "ViewContent",
  contact_request: "Contact",
};

/** Seção do site em que o clique aconteceu, a partir do nome usado no componente. */
export function sectionOf(origin = ""): string {
  if (!origin) return "";
  if (origin === "home_hero") return "primeira_dobra";
  if (origin.startsWith("flutuante")) return "flutuante";
  if (origin.endsWith("_final")) return "chamada_final";
  if (origin.endsWith("_sucesso")) return "pos_envio";
  if (origin.startsWith("ecossistema_")) return "ecossistema";
  if (origin.startsWith("livro_")) return "portfolio";
  if (origin.startsWith("coautoria")) return "coautoria";
  if (origin === "publique_hero") return "publique";
  return origin.replace(/[^a-z0-9_-]/g, "").slice(0, 60);
}

const CONSENT_KEY = "aeon_consentimento";
export const hasMeasurementConsent = () => {
  try {
    return localStorage.getItem(CONSENT_KEY) === "todos";
  } catch {
    return false;
  }
};

/** Identificador aleatório da visita, só com aceite (serve para contar visitantes únicas). */
function sessionId() {
  if (!hasMeasurementConsent()) return undefined;
  try {
    let id = sessionStorage.getItem("aeon_sessao");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("aeon_sessao", id);
    }
    return id;
  } catch {
    return undefined;
  }
}

const recent = new Map<string, number>();
const ONCE_PER_PAGE: EventName[] = ["project_form_start", "diagnostic_start", "form_start", "form_step", "form_submit"];
const done = new Set<string>();

function send(name: EventName, section: string, ref?: { table: string; id: string }) {
  const key = `${name}|${section}|${location.pathname}`;
  if (ONCE_PER_PAGE.includes(name)) {
    if (done.has(key)) return false;
    done.add(key);
  }
  const now = Date.now();
  if (now - (recent.get(key) || 0) < 1500) return false; // evita duplicar clique ou montagem dupla
  recent.set(key, now);
  const o = readOrigin();
  const body = JSON.stringify({
    name,
    section,
    path: location.pathname,
    session: sessionId(),
    origin: { utm_source: o.utm_source, utm_medium: o.utm_medium, utm_campaign: o.utm_campaign, utm_content: o.utm_content, referrer: o.referrer },
    ref_table: ref?.table,
    ref_id: ref?.id,
  });
  try {
    const blob = new Blob([body], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/evento", blob)) {
      fetch("/api/evento", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true }).catch(() => {});
    }
  } catch {}
  return true;
}

export function track(event: string, params: Params & { ref_table?: string; ref_id?: string } = {}) {
  if (typeof window === "undefined") return;
  const names: EventName[] = (EVENTS as readonly string[]).includes(event) ? [event as EventName] : (LEGACY[event] ?? []);
  const section = sectionOf(String(params.origin ?? params.section ?? ""));
  const ref = params.ref_table && params.ref_id ? { table: params.ref_table, id: params.ref_id } : undefined;
  for (const name of names) {
    if (!send(name, section, ref)) continue;
    if (!hasMeasurementConsent()) continue;
    try {
      const eventId = crypto.randomUUID();
      const safe = { section, page_path: location.pathname, event_id: eventId };
      window.dataLayer?.push({ event: name, ...safe });
      if (name !== "page_view") window.gtag?.("event", name, safe);
      const ads = (window as unknown as { __aeonAds?: string }).__aeonAds;
      if (name === "lead_created" && ads) window.gtag?.("event", "conversion", { send_to: ads, transaction_id: eventId });
      const meta = META_EVENTS[name];
      if (meta) window.fbq?.("track", meta, { content_category: section }, { eventID: eventId });
    } catch {
      /* medição nunca deve quebrar a navegação */
    }
  }
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const STORAGE = "aeon_origem";

export type Origin = Partial<Record<(typeof UTM_KEYS)[number] | "referrer" | "landing", string>>;

/** Guarda a origem da visita (UTM, referência e página de entrada). Uma nova UTM substitui a anterior. */
export function captureOrigin() {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    const hasUtm = UTM_KEYS.some((k) => url.searchParams.get(k));
    if (!hasUtm && sessionStorage.getItem(STORAGE)) return;
    const origin: Origin = { landing: url.pathname };
    UTM_KEYS.forEach((k) => {
      const v = url.searchParams.get(k);
      if (v) origin[k] = v.slice(0, 200);
    });
    if (!origin.utm_source && url.searchParams.get("gclid")) {
      origin.utm_source = "google";
      origin.utm_medium = "cpc";
    }
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) {
      try {
        origin.referrer = new URL(document.referrer).origin.slice(0, 300); // só o domínio de quem indicou
      } catch {}
    }
    sessionStorage.setItem(STORAGE, JSON.stringify(origin));
  } catch {}
}

export function readOrigin(): Origin {
  captureOrigin(); // garante que uma UTM nova na URL atual já valha para este envio
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE) || "{}");
  } catch {
    return {};
  }
}
