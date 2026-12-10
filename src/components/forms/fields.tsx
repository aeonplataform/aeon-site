"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_TEXT } from "@/lib/consent";
import { readOrigin } from "@/lib/track";

type Errors = Record<string, string> | undefined;

export function Field({
  name,
  label,
  errors,
  hint,
  optional,
  textarea,
  ...props
}: {
  name: string;
  label: string;
  errors?: Errors;
  hint?: string;
  optional?: boolean;
  textarea?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = `f-${name}`;
  const err = errors?.[name];
  const describedBy = [hint ? `${id}-hint` : "", err ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name,
    className: "input",
    "aria-invalid": err ? true : undefined,
    "aria-describedby": describedBy,
    required: !optional,
  };
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {optional && <span className="font-normal text-muted"> (opcional)</span>}
      </label>
      {textarea ? (
        <textarea {...common} {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input {...common} {...(props as React.InputHTMLAttributes<HTMLInputElement>)} />
      )}
      {hint && (
        <p id={`${id}-hint`} className="hint">
          {hint}
        </p>
      )}
      {err && (
        <p id={`${id}-err`} className="error-text">
          {err}
        </p>
      )}
    </div>
  );
}

export function Choices({
  name,
  legend,
  options,
  errors,
  columns = 1,
  value,
}: {
  value?: string;
  name: string;
  legend: string;
  options: readonly string[] | readonly { value: string; label: string }[];
  errors?: Errors;
  columns?: 1 | 2;
}) {
  const err = errors?.[name];
  return (
    <fieldset className="field" aria-invalid={err ? true : undefined}>
      <legend className="mb-2">{legend}</legend>
      <div className={`grid gap-2 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
        {options.map((o) => {
          const v = typeof o === "string" ? o : o.value;
          const label = typeof o === "string" ? o : o.label;
          return (
            <label key={v} className="choice">
              <input type="radio" name={name} value={v} required defaultChecked={value === v} />
              <span>{label}</span>
            </label>
          );
        })}
      </div>
      {err && <p className="error-text">{err}</p>}
    </fieldset>
  );
}

/** Campos ocultos: origem (UTM), página, antispam e consentimento. */
export function FormMeta({ errors }: { errors?: Errors }) {
  const [origin, setOrigin] = useState<Record<string, string>>({});
  const [startedAt, setStartedAt] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- dados disponíveis só no navegador
    setOrigin({ ...readOrigin(), source_page: window.location.pathname + window.location.search });
    setStartedAt(Date.now());
  }, []);
  return (
    <>
      {Object.entries(origin).map(([k, v]) =>
        k === "landing" ? null : <input key={k} type="hidden" name={k} value={v} />,
      )}
      <input type="hidden" name="started_at" value={startedAt || ""} />
      <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Não preencha este campo</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="field">
        <label className="flex items-start gap-3 text-[0.85rem] leading-relaxed font-normal tracking-normal text-muted">
          <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-ink" />
          <span>
            {CONSENT_TEXT.split("Política de Privacidade")[0]}
            <Link href="/privacidade" target="_blank" className="link-line text-ink">
              Política de Privacidade
            </Link>
            {CONSENT_TEXT.split("Política de Privacidade")[1]}
          </span>
        </label>
        {errors?.consent && <p className="error-text">{errors.consent}</p>}
      </div>
    </>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <button type="submit" className="btn btn-primary w-full disabled:opacity-60 sm:w-auto" disabled={pending} aria-busy={pending}>
      {pending ? "Enviando…" : children}
    </button>
  );
}

export function FormStatus({ message, status }: { message?: string; status: string }) {
  if (status !== "error" || !message) return null;
  return (
    <p role="alert" className="border-l-2 border-[#a3423a] bg-[#a3423a]/5 px-4 py-3 text-sm text-[#7d2f29]">
      {message}
    </p>
  );
}
