"use client";

import { useEffect } from "react";
import { captureOrigin, readOrigin, track } from "@/lib/track";

const ORIGIN_KEY = "aeon_origem";

/** Visita vinda do Instagram (navegador interno do app ou link da bio), sem UTM na URL. */
function fromInstagram(referrer?: string) {
  const ua = navigator.userAgent || "";
  return /Instagram/i.test(ua) || /instagram\.com/i.test(referrer || "") || /instagram\.com/i.test(document.referrer || "");
}

/**
 * Medição da página de links (sem dados pessoais):
 * - registra a visita e cada clique (link_click com o identificador do link);
 * - marca os destinos internos com utm_medium=bio e utm_content=<link>, para que diagnósticos,
 *   projetos e contatos que nascerem dali cheguem ao CRM com a origem certa.
 */
export function BioTracker() {
  useEffect(() => {
    try {
      const url = new URL(location.href);
      const hasUtm = [...url.searchParams.keys()].some((k) => k.startsWith("utm_"));
      if (!hasUtm && !sessionStorage.getItem(ORIGIN_KEY) && fromInstagram()) {
        const origin: Record<string, string> = { landing: "/links", utm_source: "instagram", utm_medium: "bio", utm_campaign: "links_bio" };
        if (document.referrer && !document.referrer.startsWith(location.origin)) {
          try {
            origin.referrer = new URL(document.referrer).origin;
          } catch {}
        }
        sessionStorage.setItem(ORIGIN_KEY, JSON.stringify(origin));
      }
    } catch {}
    captureOrigin();
    track("page_view");

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[data-bio-link]");
      if (!a) return;
      const slug = a.dataset.bioLink || "";
      track("link_click", { section: slug });
      if (a.dataset.bioKind === "whatsapp") track("whatsapp_click", { origin: "links" });
      tagDestination(a, slug);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}

/** Acrescenta a origem ao destino interno no momento do clique (o href sem JavaScript continua limpo). */
function tagDestination(a: HTMLAnchorElement, slug: string) {
  try {
    const dest = new URL(a.href);
    if (dest.origin !== location.origin || dest.pathname === "/links") return;
    const o = readOrigin();
    const ig = (o.utm_source || "").toLowerCase().includes("instagram") || fromInstagram(o.referrer);
    const source = o.utm_source || (ig ? "instagram" : "");
    const params: Record<string, string> = {
      utm_medium: o.utm_medium || "bio",
      utm_content: slug,
    };
    if (source) params.utm_source = source;
    const campaign = o.utm_campaign || (source === "instagram" ? "links_bio" : "");
    if (campaign) params.utm_campaign = campaign;
    if (o.utm_term) params.utm_term = o.utm_term;
    Object.entries(params).forEach(([k, v]) => dest.searchParams.set(k, v));
    a.href = dest.toString();
  } catch {}
}
