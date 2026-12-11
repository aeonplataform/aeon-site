"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Field, FormMeta, FormStatus, SubmitButton } from "@/components/forms/fields";
import { submitLead, type LeadState } from "@/lib/actions/lead";
import { FRONTS, GOAL_NOTE, MAP_GOALS, MAP_MATERIALS, STATIONS, type FrontKey, type FrontStatus } from "@/lib/content";
import { track } from "@/lib/track";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = { whatsapp: string; frontStatus: Partial<Record<FrontKey, FrontStatus>> };
type GoalKey = (typeof MAP_GOALS)[number]["key"];

const QUESTIONS = ["Em que momento está a sua mensagem?", "O que você já tem em mãos?", "O que você deseja construir?"];

/** Mapa da Sua Mensagem: três perguntas, uma recomendação inicial e a conversa com a equipe. */
export function MessageMap({ whatsapp, frontStatus }: Props) {
  const [step, setStep] = useState(0);
  const [stage, setStage] = useState<number | null>(null);
  const [materials, setMaterials] = useState<string[]>([]);
  const [goal, setGoal] = useState<GoalKey | null>(null);
  const [asking, setAsking] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  const done = step === 3;
  const station = stage === null ? null : STATIONS[stage];
  const goalLabel = MAP_GOALS.find((g) => g.key === goal)?.label ?? "";

  useEffect(() => {
    if (step > 0) headingRef.current?.focus();
  }, [step]);

  const fronts = station
    ? station.fronts
        .map((k) => FRONTS.find((f) => f.key === k)!)
        .filter((f) => (frontStatus[f.key] ?? "disponivel") === "disponivel")
    : [];

  const summary = station
    ? [
        `Momento: ${station.answer}`,
        `O que já tenho: ${materials.length ? materials.join(", ") : "ainda nada reunido"}`,
        `Quero construir: ${goalLabel}`,
      ]
    : [];
  const message = station
    ? `Olá! Fiz o Mapa da Sua Mensagem no site da AEON.\n\n${summary.join("\n")}\n\nQuero conversar sobre o meu próximo passo.`
    : "";
  const wa = whatsappUrl(whatsapp, message);
  const pathText = station && goal ? `${station.path} ${GOAL_NOTE[goal]}` : "";

  const canNext = (step === 0 && stage !== null) || (step === 1 && materials.length > 0) || (step === 2 && goal !== null);

  function next() {
    if (!canNext) return;
    if (!started.current) {
      started.current = true;
      track("mapeamento_inicio");
    }
    if (step === 2 && station) track("mapeamento_estacao", { estacao: station.key, objetivo: goal ?? "" });
    setStep((s) => s + 1);
  }

  function restart() {
    setStep(0);
    setStage(null);
    setMaterials([]);
    setGoal(null);
    setAsking(false);
  }

  return (
    <div className="mx-auto max-w-4xl">
      {/* Progresso */}
      <ol className="mb-10 grid grid-cols-4 gap-2" aria-label="Etapas do mapa">
        {["Momento", "Materiais", "Desejo", "Caminho"].map((label, i) => (
          <li key={label} className="text-[0.7rem] tracking-[0.16em] uppercase" aria-current={i === step ? "step" : undefined}>
            <span
              aria-hidden
              className={`mb-3 block h-[2px] transition-colors duration-700 ${i <= step ? "bg-sand" : "bg-cream/20"}`}
            />
            <span className={i <= step ? "text-cream" : "text-cream/50"}>{label}</span>
          </li>
        ))}
      </ol>

      {!done ? (
        <div key={step} className="rise">
          <p className="eyebrow text-sand">Pergunta {step + 1} de 3</p>
          <h3 ref={headingRef} tabIndex={-1} className="display mt-4 text-[1.9rem] leading-tight text-cream outline-none md:text-[2.6rem]">
            {QUESTIONS[step]}
          </h3>
          {step === 1 && <p className="mt-3 text-cream/70">Pode marcar mais de uma opção.</p>}

          <fieldset className="mt-8">
            <legend className="sr-only">{QUESTIONS[step]}</legend>
            <div className={`grid gap-3 ${step === 1 ? "sm:grid-cols-2 lg:grid-cols-3" : step === 2 ? "sm:grid-cols-2" : ""}`}>
              {step === 0 &&
                STATIONS.map((s, i) => (
                  <MapOption key={s.key} type="radio" name="map-stage" checked={stage === i} onChange={() => setStage(i)} serif>
                    {s.answer}
                  </MapOption>
                ))}
              {step === 1 &&
                MAP_MATERIALS.map((m) => (
                  <MapOption
                    key={m}
                    type="checkbox"
                    name="map-materials"
                    checked={materials.includes(m)}
                    onChange={() =>
                      setMaterials((cur) => {
                        if (m === "Por enquanto, só a mensagem") return cur.includes(m) ? [] : [m];
                        const base = cur.filter((x) => x !== "Por enquanto, só a mensagem");
                        return base.includes(m) ? base.filter((x) => x !== m) : [...base, m];
                      })
                    }
                  >
                    {m}
                  </MapOption>
                ))}
              {step === 2 &&
                MAP_GOALS.map((g) => (
                  <MapOption key={g.key} type="radio" name="map-goal" checked={goal === g.key} onChange={() => setGoal(g.key)} serif>
                    {g.label}
                  </MapOption>
                ))}
            </div>
          </fieldset>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button type="button" onClick={next} disabled={!canNext} className="btn btn-light disabled:cursor-not-allowed disabled:opacity-40">
              {step === 2 ? "Ver meu caminho" : "Continuar"}
            </button>
            {step > 0 && (
              <button type="button" onClick={() => setStep((s) => s - 1)} className="text-sm tracking-[0.12em] text-cream/80 uppercase underline-offset-4 hover:underline">
                Voltar
              </button>
            )}
          </div>
        </div>
      ) : (
        station && (
          <div className="rise grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-sand">Uma primeira leitura</p>
              <h3 ref={headingRef} tabIndex={-1} className="accent mt-4 text-[2.4rem] leading-tight text-cream outline-none md:text-[3rem]">
                {station.name}
              </h3>
              <p className="serif mt-6 text-[1.25rem] leading-relaxed text-cream/90">{station.reading}</p>
              <p className="mt-8 text-xs font-semibold tracking-[0.16em] text-sand uppercase">Um caminho possível</p>
              <p className="mt-3 text-cream/85">{pathText}</p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                {station.steps.map((s) => (
                  <span key={s} className="bg-cream px-3 py-1.5 tracking-[0.1em] text-ink uppercase">
                    {s}
                  </span>
                ))}
                {fronts.map((f) => (
                  <span key={f.key} className="border border-cream/40 px-3 py-1.5 text-cream">
                    {f.name}
                  </span>
                ))}
              </div>
              <p className="mt-8 max-w-lg text-sm text-cream/60">
                Esta é uma recomendação inicial a partir das suas respostas, e não um diagnóstico. O caminho de cada projeto é
                definido junto com você, na conversa com a nossa equipe.
              </p>
            </div>

            <div className="bg-cream p-7 text-text md:p-9 lg:col-span-5">
              <p className="eyebrow">Suas respostas</p>
              <ul className="mt-4 space-y-3 text-sm">
                {summary.map((line) => (
                  <li key={line} className="border-b border-ink/10 pb-3">
                    {line}
                  </li>
                ))}
              </ul>
              {!asking ? (
                <div className="mt-7 flex flex-col gap-3">
                  {wa && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      onClick={() => track("whatsapp_click", { origin: "mapa_mensagem", estacao: station.key })}
                    >
                      Enviar para a AEON no WhatsApp
                    </a>
                  )}
                  <button type="button" className="btn btn-ghost" onClick={() => setAsking(true)}>
                    Prefiro que a equipe me chame
                  </button>
                  <button type="button" onClick={restart} className="mt-1 text-xs tracking-[0.12em] text-muted uppercase underline-offset-4 hover:underline">
                    Refazer o mapa
                  </button>
                </div>
              ) : (
                <CallMeForm
                  station={station.answer}
                  materials={materials.join(", ")}
                  build={goalLabel}
                  path={pathText}
                  whatsapp={whatsapp}
                  message={message}
                />
              )}
            </div>
          </div>
        )
      )}
    </div>
  );
}

function MapOption({
  type,
  name,
  checked,
  onChange,
  serif,
  children,
}: {
  type: "radio" | "checkbox";
  name: string;
  checked: boolean;
  onChange: () => void;
  serif?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label
      className={`group flex cursor-pointer items-start gap-4 border px-5 py-4 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-sand ${
        checked ? "border-sand bg-cream/10 text-cream" : "border-cream/20 text-cream/80 hover:border-cream/50 hover:text-cream"
      }`}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span
        aria-hidden
        className={`mt-2 h-3 w-3 shrink-0 border transition-all duration-500 ${type === "radio" ? "rounded-full" : ""} ${
          checked ? "scale-110 border-sand bg-sand" : "border-cream/60"
        }`}
      />
      <span className={`text-current ${serif ? "serif text-[1.2rem] leading-snug md:text-[1.35rem]" : "text-[1rem]"}`}>{children}</span>
    </label>
  );
}

function CallMeForm({
  station,
  materials,
  build,
  path,
  whatsapp,
  message,
}: {
  station: string;
  materials: string;
  build: string;
  path: string;
  whatsapp: string;
  message: string;
}) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead.bind(null, "mapeamento"), { status: "idle" });
  const e = state.errors;
  const v = state.values ?? {};
  useEffect(() => {
    if (state.status === "success") track("lead_mapeamento");
  }, [state.status]);

  if (state.status === "success") {
    const wa = whatsappUrl(whatsapp, message);
    return (
      <div role="status" className="mt-7 border-t border-ink/15 pt-6">
        <p className="display text-[1.6rem]">Recebemos. Vamos falar com você.</p>
        <p className="mt-2 text-sm text-muted">A nossa equipe vai entrar em contato pelo WhatsApp que você informou.</p>
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="link-line mt-4 inline-block text-sm text-ink"
            onClick={() =>
              track("whatsapp_click", state.ref ? { origin: "mapa_mensagem", ref_table: "site_leads", ref_id: state.ref } : { origin: "mapa_mensagem" })
            }
          >
            Se preferir, comece a conversa agora
          </a>
        )}
      </div>
    );
  }
  return (
    <form action={action} noValidate className="relative mt-7 space-y-5 border-t border-ink/15 pt-6">
      <input type="hidden" name="station" value={station} />
      <input type="hidden" name="materials" value={materials} />
      <input type="hidden" name="build" value={build} />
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
