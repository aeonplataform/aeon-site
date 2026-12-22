"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

const KEY = "aeon_consentimento";
type Choice = "todos" | "essenciais" | null;

/**
 * Banner de cookies (LGPD). Google Analytics e Meta Pixel só carregam após aceite.
 * autoConfig desligado: o Pixel não lê sozinho textos de botões, que nos formulários são respostas da pessoa.
 */
export function Consent({
  gaId,
  pixelId,
  gtmId = "",
  adsId = "",
  adsLabel = "",
}: {
  gaId: string;
  pixelId: string;
  gtmId?: string;
  adsId?: string;
  adsLabel?: string;
}) {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const hasTools = Boolean(gaId || pixelId || gtmId || adsId);
  const gtagId = gaId || adsId;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- leitura única do localStorage após hidratar
    setChoice((localStorage.getItem(KEY) as Choice) ?? null);
    setReady(true);
    const open = () => setChoice(null);
    window.addEventListener("aeon:cookies", open);
    return () => window.removeEventListener("aeon:cookies", open);
  }, []);

  const decide = (c: Exclude<Choice, null>) => {
    localStorage.setItem(KEY, c);
    setChoice(c);
  };

  const allowed = choice === "todos";

  return (
    <>
      {allowed && (gtagId || gtmId) && (
        <Script id="aeon-datalayer" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.__aeonAds=${JSON.stringify(adsId && adsLabel ? `${adsId}/${adsLabel}` : "")};`}
        </Script>
      )}
      {allowed && gtmId && (
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+${JSON.stringify(encodeURIComponent(gtmId))};document.head.appendChild(s);`}
        </Script>
      )}
      {allowed && gtagId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gtagId)}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());${[gaId, adsId]
              .filter(Boolean)
              .map((id) => `gtag('config',${JSON.stringify(id)});`)
              .join("")}`}
          </Script>
        </>
      )}
      {allowed && pixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('set','autoConfig',false,${JSON.stringify(pixelId)});fbq('init',${JSON.stringify(pixelId)});fbq('track','PageView');`}
        </Script>
      )}

      {ready && hasTools && choice === null && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Preferências de cookies"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl border border-ink/10 bg-cream p-5 text-sm shadow-[0_20px_50px_-20px_rgba(23,60,86,0.45)] md:bottom-6"
        >
          <p className="text-text">
            Usamos cookies essenciais para o site funcionar e, com a sua permissão, cookies de medição para entender como as
            visitantes chegam até nós. Saiba mais na{" "}
            <Link href="/privacidade" className="link-line text-ink">
              Política de Privacidade
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary min-h-11 px-5" onClick={() => decide("todos")}>
              Aceitar
            </button>
            <button type="button" className="btn btn-ghost min-h-11 px-5" onClick={() => decide("essenciais")}>
              Apenas essenciais
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function CookiePreferencesButton() {
  return (
    <button
      type="button"
      className="link-line"
      onClick={() => {
        localStorage.removeItem(KEY);
        window.dispatchEvent(new Event("aeon:cookies"));
      }}
    >
      Preferências de cookies
    </button>
  );
}
