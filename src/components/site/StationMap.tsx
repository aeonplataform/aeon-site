"use client";

import { useActionState, useEffect, useState } from "react";
import { Field, FormMeta, FormStatus, SubmitButton } from "@/components/forms/fields";
import { submitLead, type LeadState } from "@/lib/actions/lead";
import { FRONTS, STATIONS, type FrontKey, type FrontStatus } from "@/lib/content";
import { track } from "@/lib/track";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = { whatsapp: string; frontStatus: Partial<Record<FrontKey, FrontStatus>> };

/** "Em qual estação está a sua mensagem?" Mapeamento interativo que termina em conversa com a equipe. */
export function StationMap({ whatsapp, frontStatus }: Props) {
  const [chosen, setChosen] = useState<number | null>(null);
  const [asking, setAsking] = useState(false);
  const station = chosen === null ? null : STATIONS[chosen];

  const fronts = station
    ? station.fronts
        .map((k) => FRONTS.find((f) => f.key === k)!)
        .filter((f) => (frontStatus[f.key] ?? "disponivel") !== "oculto")
    : [];

  const message = station
    ? `Olá! Fiz o mapeamento no site da AEON. Minha mensagem está na ${station.name.toLowerCase()}: "${station.answer}" Quero conhecer meu próximo passo.`
    : "";
  const wa = station ? whatsappUrl(whatsapp, message) : null;

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <fieldset className="lg:col-span-6">
        <legend className="sr-only">Escolha a frase que mais descreve o seu momento</legend>
        <p className="mb-6 text-sm text-cream/70">Escolha a frase que mais se parece com o seu momento.</p>
        <ul className="border-t border-cream/20">
          {STATIONS.map((s, i) => {
            const on = chosen === i;
            return (
              <li key={s.key} className="border-b border-cream/20">
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => {
                    setChosen(i);
                    setAsking(false);
                    track("mapeamento_estacao", { estacao: s.key });
                  }}
                  className={`group flex w-full items-start gap-5 py-5 text-left transition-colors duration-300 md:py-6 ${on ? "text-cream" : "text-cream/75 hover:text-cream"}`}
                >
                  <span
                    aria-hidden
                    className={`mt-2.5 h-3 w-3 shrink-0 rounded-full border transition-all duration-500 ${on ? "scale-125 border-sand bg-sand" : "border-cream/60"}`}
                  />
                  <span className="serif text-[1.3rem] leading-snug text-current md:text-[1.55rem]">{s.answer}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </fieldset>

      <div className="lg:col-span-5 lg:col-start-8" aria-live="polite">
        {!station ? (
          <div className="flex h-full min-h-56 flex-col justify-center border border-cream/20 p-8 text-cream/70 md:p-10">
            <p className="accent text-[2.2rem] leading-tight text-cream">Cada mensagem tem o seu tempo.</p>
            <p className="mt-4">Escolha uma das frases ao lado e mostramos um possível caminho dentro do ecossistema AEON.</p>
          </div>
        ) : (
          <div key={station.key} className="rise bg-cream p-8 text-text md:p-10">
            <p className="eyebrow">Sua estação</p>
            <h3 className="accent mt-3 text-[2.3rem] leading-tight text-ink">{station.name}</h3>
            <p className="serif mt-5 text-[1.2rem] italic">{station.reading}</p>
            <p className="mt-6 text-sm font-semibold tracking-[0.12em] text-ink uppercase">Um possível caminho</p>
            <p className="mt-2 text-muted">{station.path}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              {station.steps.map((s) => (
                <span key={s} className="bg-ink px-3 py-1.5 tracking-[0.1em] text-cream uppercase">
                  {s}
                </span>
              ))}
              {fronts.map((f) => (
                <span key={f.key} className="border border-ink/25 px-3 py-1.5 text-ink">
                  {f.name}
                  {(frontStatus[f.key] ?? "disponivel") === "em_breve" ? " (em breve)" : ""}
                </span>
              ))}
            </div>

            {!asking ? (
              <div className="mt-8 flex flex-col gap-3">
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    onClick={() => track("whatsapp_click", { origin: "mapeamento", estacao: station.key })}
                  >
                    Quero conhecer meu próximo passo
                  </a>
                )}
                <button type="button" className="btn btn-ghost" onClick={() => setAsking(true)}>
                  Prefiro que a equipe me chame
                </button>
              </div>
            ) : (
              <CallMeForm stationAnswer={station.answer} path={station.path} whatsapp={whatsapp} message={message} />
            )}
            <p className="mt-6 text-xs text-muted">
              Esta é uma primeira leitura. O caminho ideal é definido na conversa com a nossa equipe.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function CallMeForm({ stationAnswer, path, whatsapp, message }: { stationAnswer: string; path: string; whatsapp: string; message: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead.bind(null, "mapeamento"), { status: "idle" });
  const e = state.errors;
  const v = state.values ?? {};
  if (state.status === "success") {
    const wa = whatsappUrl(whatsapp, message);
    return (
      <div role="status" className="mt-8 border-t border-ink/15 pt-6">
        <p className="display text-[1.6rem]">Recebemos. Vamos falar com você.</p>
        <p className="mt-2 text-sm text-muted">Nossa equipe vai entrar em contato pelo WhatsApp informado.</p>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="link-line mt-4 inline-block text-sm text-ink">
            Se preferir, comece a conversa agora
          </a>
        )}
        <TrackOnce event="lead_mapeamento" />
      </div>
    );
  }
  return (
    <form action={action} noValidate className="relative mt-8 space-y-5 border-t border-ink/15 pt-6">
      <input type="hidden" name="station" value={stationAnswer} />
      <input type="hidden" name="suggested_path" value={path} />
      <Field name="name" label="Nome" autoComplete="name" errors={e} defaultValue={v.name} />
      <Field name="whatsapp" label="WhatsApp" type="tel" inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" errors={e} defaultValue={v.whatsapp} />
      <Field name="email" label="E-mail" type="email" inputMode="email" autoComplete="email" errors={e} defaultValue={v.email} />
      <FormMeta errors={e} />
      <FormStatus status={state.status} message={state.message} />
      <SubmitButton pending={pending}>Quero que me chamem</SubmitButton>
    </form>
  );
}

function TrackOnce({ event }: { event: string }) {
  useEffect(() => {
    track(event);
  }, [event]);
  return null;
}
