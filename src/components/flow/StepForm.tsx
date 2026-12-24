"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FLOWS } from "@/lib/flows";
import type { Answer, Answers, Flow, Step, UploadedFile } from "@/lib/flows/types";
import { checkStep, isOther, OTHER_PREFIX, visibleSteps } from "@/lib/flows/validate";
import { interestOf, PRODUCTS, type ProductKey } from "@/lib/products";
import { readOrigin, track } from "@/lib/track";
import { FileStep, type Picked } from "./FileStep";
import { uploadFiles } from "./upload";
import "./flow.css";

const MOCK = process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_FLOW_MOCK === "1";

type Props = {
  product: ProductKey;
  /** Endereço da devolutiva. */
  onDone?: string;
  /** Confirmação mostrada no lugar do formulário, quando não há devolutiva. */
  success?: React.ReactNode;
  /** Respostas já marcadas ao começar (exemplo: a oferta em que a pessoa clicou). A pergunta continua aparecendo. */
  initial?: Answers;
  /** Atendimento direto, na tela inicial, para quem prefere conversar antes de responder. */
  contact?: React.ReactNode;
  className?: string;
};

type Draft = { v: string; answers: Answers; at: number; key: string; interest?: string };
const draftKey = (p: ProductKey) => `aeon_rascunho_${p}`;

function readDraft(flow: Flow): Draft | null {
  try {
    const d = JSON.parse(sessionStorage.getItem(draftKey(flow.product)) || "null") as Draft | null;
    return d && d.v === flow.version && Object.keys(d.answers || {}).length ? d : null;
  } catch {
    return null;
  }
}

/** Formulário com uma pergunta por vez. As perguntas vêm de src/lib/flows e são validadas de novo no servidor. */
/** Soma as opções marcadas pelo botão às que já estavam no rascunho. `added` é a primeira pergunta alterada. */
function withInitial(flow: Flow, answers: Answers, initial: Answers = {}) {
  const merged = { ...answers };
  let added: string | undefined;
  for (const step of flow.steps) {
    const extra = initial[step.id];
    const old = answers[step.id];
    if (step.kind !== "multi" || !Array.isArray(extra)) continue;
    if (!Array.isArray(old)) {
      merged[step.id] = extra;
      continue;
    }
    const list = [...new Set([...(old as string[]).filter((o) => o !== step.exclusive), ...(extra as string[])])];
    if (list.length === old.length && list.every((o) => (old as string[]).includes(o))) continue;
    merged[step.id] = list;
    added ??= step.id;
  }
  return { answers: merged, added };
}

export function StepForm({ product, onDone, success, initial, contact, className = "" }: Props) {
  const flow = FLOWS[product];
  const router = useRouter();
  // -1 é a tela inicial; depois das perguntas vem a concordância.
  const [at, setAt] = useState(-1);
  const [answers, setAnswers] = useState<Answers>({});
  const [files, setFiles] = useState<Picked[]>([]);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [back, setBack] = useState(false);
  const sending = useRef(false);
  const requestKey = useRef("");
  const interest = useRef<string>(undefined);
  const honey = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const advance = useRef<ReturnType<typeof setTimeout>>(undefined);
  const uploaded = useRef<{ picked: Picked[]; list: UploadedFile[] } | null>(null);

  const steps = useMemo(() => visibleSteps(flow, answers), [flow, answers]);
  const step: Step | undefined = steps[at];
  const onConsent = at >= steps.length;
  const progress = at < 0 ? 0 : Math.round((Math.min(at, steps.length) / (steps.length + 1)) * 100);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- rascunho disponível só no navegador
    setDraft(readDraft(flow));
    return () => clearTimeout(advance.current);
  }, [flow]);

  // Leva o foco para a pergunta nova: leitores de tela a anunciam e o teclado segue dali.
  useEffect(() => {
    if (at < 0 && state !== "done") return;
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest(".flow")?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [at, state]);

  const save = useCallback(
    (a: Answers, index: number) => {
      try {
        const text = Object.fromEntries(Object.entries(a).filter(([id]) => flow.steps.find((s) => s.id === id)?.kind !== "files"));
        sessionStorage.setItem(draftKey(product), JSON.stringify({ v: flow.version, answers: text, at: index, key: requestKey.current, interest: interest.current }));
      } catch {}
    },
    [flow, product],
  );

  const go = (index: number, reverse = false) => {
    clearTimeout(advance.current);
    setBack(reverse);
    setError("");
    setAt(index);
  };

  const start = (from?: Draft) => {
    requestKey.current = from?.key || crypto.randomUUID();
    // Oferta em que a pessoa clicou agora; sem clique novo, vale a do rascunho.
    const clicked = new URLSearchParams(location.search).get("interesse") ?? undefined;
    interest.current = interestOf(PRODUCTS[product], clicked) ? clicked : from?.interest;
    const marked = clicked && interest.current === clicked ? flow.interest?.answer(clicked) : undefined;
    track("form_start", { section: product });
    if (from) {
      const { answers: base, added } = interest.current === from.interest ? { answers: from.answers, added: undefined } : withInitial(flow, from.answers, initial);
      const kept = { ...base, ...marked };
      const list = visibleSteps(flow, kept);
      // Um serviço novo entra no rascunho. Se a pergunta já tinha passado, volta a ela para a pessoa conferir.
      const limit = added ? list.findIndex((s) => s.id === added) : list.length;
      setAnswers(kept);
      go(Math.min(Math.max(from.at, 0), limit));
    } else {
      setAnswers({ ...initial, ...marked });
      go(0);
    }
    setDraft(null);
  };

  const next = (override?: Answer) => {
    if (!step) return;
    const raw = step.kind === "files" ? files.map((f) => ({ path: "", name: f.file.name })) : (override ?? answers[step.id]);
    const r = checkStep(step, raw);
    if (!r.ok) {
      setError(r.error);
      return;
    }
    const merged: Answers = { ...answers, [step.id]: r.value };
    // Uma resposta alterada pode esconder perguntas: segue a partir da posição desta pergunta na lista nova.
    const list = visibleSteps(flow, merged);
    const index = list.findIndex((s) => s.id === step.id) + 1;
    setAnswers(merged);
    save(merged, index);
    track("form_step", { section: `${product}_${step.id}` });
    go(index);
  };

  const set = (value: Answer | undefined) => {
    setError("");
    if (step) setAnswers((a) => ({ ...a, [step.id]: value }));
  };

  const pick = (value: string, pointer: boolean) => {
    set(value);
    if (!step || !pointer) return; // pelo teclado, a pessoa confirma com o botão
    if (step.note?.({ ...answers, [step.id]: value })) return;
    clearTimeout(advance.current);
    advance.current = setTimeout(() => next(value), 320);
  };

  // Dois toques no mesmo instante chegam antes de a tela mudar: a trava garante um pedido só.
  const submit = async () => {
    if (sending.current || state === "sending") return;
    sending.current = true;
    try {
      await send();
    } finally {
      sending.current = false;
    }
  };

  const send = async () => {
    if (!consent) {
      setError("Para enviar, é preciso autorizar o uso dos dados.");
      return;
    }
    setError("");
    setState("sending");
    try {
      if (MOCK) {
        await new Promise((ok) => setTimeout(ok, 900));
        finish("");
        return;
      }
      const fileStep = steps.find((s) => s.kind === "files");
      let final = answers;
      if (fileStep) {
        // Numa nova tentativa, não reenvia as imagens que já chegaram.
        if (uploaded.current?.picked !== files) uploaded.current = { picked: files, list: await uploadFiles(product, files.map((f) => f.file)) };
        final = { ...answers, [fileStep.id]: uploaded.current.list };
      }
      const r = await fetch("/api/formulario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product,
          request_key: requestKey.current,
          answers: final,
          interest: interest.current,
          consent: true,
          origin: readOrigin(),
          source_page: location.pathname,
          website: honey.current?.value || "",
        }),
      });
      const out = (await r.json().catch(() => ({}))) as { ref?: string; error?: string; step?: string };
      if (r.ok && out.ref) {
        finish(out.ref);
        return;
      }
      setState("idle");
      const wrong = steps.findIndex((s) => s.id === out.step);
      if (wrong >= 0) go(wrong, true);
      setError(out.error || "Não conseguimos registrar seu envio agora. Suas respostas continuam aqui: tente de novo em instantes.");
    } catch (e) {
      setState("idle");
      const img = e instanceof Error && ["ticket", "upload", "canvas"].includes(e.message);
      setError(
        img || (e instanceof DOMException && e.name === "EncodingError")
          ? "Não conseguimos receber as imagens. Tente de novo ou volte e envie sem elas."
          : "Parece que a conexão falhou. Suas respostas continuam aqui: tente de novo.",
      );
    }
  };

  const finish = (ref: string) => {
    try {
      sessionStorage.removeItem(draftKey(product));
      if (ref) sessionStorage.setItem(`aeon_envio_${product}`, ref);
      sessionStorage.setItem(`aeon_assunto_${product}`, flow.topic?.(answers) ?? "");
    } catch {}
    if (ref) {
      track("form_submit", { section: product });
      track("lead_created", { section: product });
    }
    if (onDone) router.push(onDone);
    else setState("done");
  };

  if (state === "done")
    return (
      <div className={`flow ${className}`}>
        <div className="flow-stage" role="status">
          <span ref={heading} tabIndex={-1} className="outline-none" />
          {success}
        </div>
      </div>
    );

  if (at < 0)
    return (
      <div className={`flow ${className}`}>
        <div className="flow-stage flow-enter">
          {flow.intro.eyebrow && <p className="flow-eyebrow">{flow.intro.eyebrow}</p>}
          <h1 className="flow-title flow-title--intro">{flow.intro.title}</h1>
          <p className="flow-text">{flow.intro.text}</p>
          <div className="flow-actions">
            {draft ? (
              <>
                <button type="button" className="flow-btn" onClick={() => start(draft)}>
                  Continuar de onde parei
                </button>
                <button type="button" className="flow-link" onClick={() => start()}>
                  Começar de novo
                </button>
              </>
            ) : (
              <button type="button" className="flow-btn" onClick={() => start()}>
                {flow.intro.button}
              </button>
            )}
          </div>
          <p className="flow-small">
            Leva cerca de {flow.minutes} {flow.minutes === 1 ? "minuto" : "minutos"}.
          </p>
          {contact && <p className="flow-small">{contact}</p>}
        </div>
      </div>
    );

  const errorId = `flow-erro-${step?.id ?? "consentimento"}`;
  return (
    <div className={`flow ${className}`}>
      <div className="flow-top">
        <button type="button" className="flow-link" onClick={() => go(at - 1, true)} disabled={state === "sending"}>
          Voltar
        </button>
        <div
          className="flow-bar"
          role="progressbar"
          aria-label="Progresso do formulário"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-valuetext={onConsent ? "Última etapa" : `Pergunta ${at + 1} de ${steps.length}`}
        >
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <span className="flow-count" aria-hidden>
          {onConsent ? "Última etapa" : `${at + 1} de ${steps.length}`}
        </span>
      </div>

      <form
        noValidate
        className={`flow-stage flow-enter ${back ? "flow-enter--back" : ""}`}
        key={step?.id ?? "consentimento"}
        onSubmit={(e) => {
          e.preventDefault();
          if (onConsent) submit();
          else next();
        }}
      >
        {step ? (
          <>
            <h2 ref={heading} tabIndex={-1} id={`flow-q-${step.id}`} className="flow-title">
              {step.title}
              {step.optional && <span className="flow-optional"> (opcional)</span>}
            </h2>
            {step.hint && (
              <p id={`flow-h-${step.id}`} className="flow-text">
                {step.hint}
              </p>
            )}
            <div className="flow-field">
              {step.kind === "files" ? (
                <FileStep step={step} files={files} onChange={(f) => { setError(""); setFiles(f); }} onError={setError} />
              ) : (
                <StepField step={step} value={answers[step.id] as string | string[] | undefined} set={set} pick={pick} error={error} errorId={errorId} />
              )}
            </div>
            {step.note?.(answers) && (
              <p className="flow-note" role="status">
                {step.note(answers)}
              </p>
            )}
          </>
        ) : (
          <>
            <h2 ref={heading} tabIndex={-1} className="flow-title">
              Tudo certo para enviar?
            </h2>
            <p className="flow-text">Se quiser, volte e revise suas respostas antes de enviar.</p>
            <label className="flow-consent">
              <input
                type="checkbox"
                checked={consent}
                aria-describedby={error ? errorId : undefined}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  setError("");
                }}
              />
              <span>
                {flow.consent.split("Política de Privacidade")[0]}
                <Link href="/privacidade" target="_blank">
                  Política de Privacidade
                </Link>
                {flow.consent.split("Política de Privacidade")[1]}
              </span>
            </label>
          </>
        )}

        <div aria-hidden className="flow-honey">
          <label>
            Não preencha este campo
            <input ref={honey} name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <p id={errorId} className="flow-error" role="alert">
          {error}
        </p>

        <div className="flow-actions">
          <button type="submit" className="flow-btn" disabled={state === "sending"} aria-busy={state === "sending"}>
            {onConsent ? (state === "sending" ? "Enviando…" : (flow.submit ?? "Enviar")) : step?.optional && isEmpty(step, answers, files) ? "Pular" : "Continuar"}
          </button>
        </div>
      </form>
    </div>
  );
}

function isEmpty(step: Step, a: Answers, files: Picked[]) {
  if (step.kind === "files") return !files.length;
  const v = a[step.id];
  return !v || !v.length;
}

const INPUT = {
  name: { type: "text", autoComplete: "name", autoCapitalize: "words" },
  phone: { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "(11) 91234-5678" },
  email: { type: "email", autoComplete: "email", inputMode: "email", autoCapitalize: "none", placeholder: "nome@email.com" },
  instagram: { type: "text", autoCapitalize: "none", autoCorrect: "off", spellCheck: false, placeholder: "@seuperfil" },
  number: { type: "text", inputMode: "numeric" },
  text: { type: "text" },
} as const;

function StepField({
  step,
  value,
  set,
  pick,
  error,
  errorId,
}: {
  step: Exclude<Step, { kind: "files" }>;
  value: string | string[] | undefined;
  set: (v: Answer | undefined) => void;
  pick: (v: string, pointer: boolean) => void;
  error: string;
  errorId: string;
}) {
  const label = `flow-q-${step.id}`;
  const described = [step.hint ? `flow-h-${step.id}` : "", error ? errorId : ""].filter(Boolean).join(" ") || undefined;

  if (step.kind === "single" || step.kind === "multi") {
    const list = Array.isArray(value) ? value : value ? [value] : [];
    const other = list.find((v) => v.startsWith(OTHER_PREFIX.trim()));
    const multi = step.kind === "multi";
    const full = multi && step.max ? list.length >= step.max : false;
    const toggle = (o: string, on: boolean) => {
      if (step.kind !== "multi") return;
      if (!on) return set(list.filter((v) => v !== o));
      if (o === step.exclusive) return set([o]);
      set([...list.filter((v) => v !== step.exclusive), o]);
    };
    return (
      <div role={multi ? "group" : "radiogroup"} aria-labelledby={label} aria-describedby={described} className="flow-options">
        {step.options.map((o) => {
          const asOther = Boolean(step.other && isOther(o));
          const checked = asOther ? other !== undefined : list.includes(o);
          return (
            <label key={o} className="flow-option">
              <input
                type={multi ? "checkbox" : "radio"}
                name={step.id}
                checked={checked}
                disabled={multi && full && !checked && o !== (step.kind === "multi" ? step.exclusive : undefined)}
                onChange={(e) => {
                  if (asOther) {
                    if (multi) toggle(other ?? OTHER_PREFIX, e.target.checked);
                    else set(OTHER_PREFIX);
                  } else if (multi) toggle(o, e.target.checked);
                  else set(o);
                }}
                onClick={(e) => {
                  // detail > 0 indica toque ou mouse; pelas setas do teclado a pessoa ainda está escolhendo
                  if (!multi && !asOther) pick(o, e.detail > 0);
                }}
              />
              <span>{o}</span>
            </label>
          );
        })}
        {other !== undefined && (
          <input
            className="flow-input"
            aria-label="Conte qual"
            placeholder="Conte qual"
            maxLength={120}
            autoFocus
            value={other.slice(OTHER_PREFIX.length)}
            onChange={(e) => {
              const v = OTHER_PREFIX + e.target.value;
              set(multi ? list.map((x) => (x === other ? v : x)) : v);
            }}
          />
        )}
      </div>
    );
  }

  const text = typeof value === "string" ? value : "";
  const skipped = Boolean(step.skip && text === step.skip);
  const shared = {
    className: "flow-input",
    name: step.id,
    "aria-labelledby": label,
    "aria-describedby": described,
    "aria-invalid": error ? true : undefined,
    disabled: skipped,
    value: skipped ? "" : text,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(e.target.value),
  };
  return (
    <>
      {step.kind === "textarea" ? (
        <textarea {...shared} rows={4} maxLength={step.maxLength ?? 1500} placeholder={step.placeholder} />
      ) : (
        <input {...shared} {...INPUT[step.kind]} maxLength={step.maxLength ?? 200} placeholder={step.placeholder ?? ("placeholder" in INPUT[step.kind] ? (INPUT[step.kind] as { placeholder: string }).placeholder : undefined)} />
      )}
      {step.skip && (
        <label className="flow-option flow-option--skip">
          <input type="checkbox" checked={skipped} onChange={(e) => set(e.target.checked ? step.skip : "")} />
          <span>{step.skip}</span>
        </label>
      )}
    </>
  );
}
