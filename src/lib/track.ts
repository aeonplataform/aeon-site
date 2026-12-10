"use client";

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const META_EVENTS: Record<string, string> = {
  whatsapp_click: "Contact",
  lead_publicacao: "Lead",
  lead_coautoria: "Lead",
  lead_contato: "Lead",
  book_interest: "ViewContent",
  payment_click: "InitiateCheckout",
};

/** Eventos de conversão. Só chegam às ferramentas se a visitante aceitou cookies de medição. */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer?.push({ event, ...params });
    window.gtag?.("event", event, params);
    const meta = META_EVENTS[event];
    if (meta) window.fbq?.("track", meta, params);
    else window.fbq?.("trackCustom", event, params);
  } catch {
    /* medição nunca deve quebrar a navegação */
  }
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const STORAGE = "aeon_origem";

export type Origin = Partial<Record<(typeof UTM_KEYS)[number] | "referrer" | "landing", string>>;

/** Guarda a origem da primeira visita da sessão (UTM, referência e página de entrada). */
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
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) {
      origin.referrer = document.referrer.slice(0, 500);
    }
    sessionStorage.setItem(STORAGE, JSON.stringify(origin));
  } catch {}
}

export function readOrigin(): Origin {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE) || "{}");
  } catch {
    return {};
  }
}
