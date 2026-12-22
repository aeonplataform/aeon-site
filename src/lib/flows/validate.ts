import type { Answer, Answers, Flow, Step, UploadedFile } from "./types";

const OTHER = /^outr[oa]s?$/i;
export const OTHER_PREFIX = "Outro: ";
export const isOther = (option: string) => OTHER.test(option.replace(/\.$/, "").trim());

export const visibleSteps = (flow: Flow, a: Answers): Step[] => flow.steps.filter((s) => !s.when || s.when(a));

const DDDS = new Set(
  "11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99".split(" "),
);

/** WhatsApp em formato internacional, só dígitos. Número brasileiro sem código do país recebe 55. */
export function normalizePhone(raw: string): string | null {
  const international = raw.trim().startsWith("+");
  let d = raw.replace(/\D/g, "").replace(/^0+/, "");
  if (international && !d.startsWith("55")) return d.length >= 8 && d.length <= 15 ? d : null;
  if (d.length === 12 || d.length === 13) {
    if (!d.startsWith("55")) return null;
    d = d.slice(2);
  }
  if (d.length !== 10 && d.length !== 11) return null;
  if (!DDDS.has(d.slice(0, 2)) || (d.length === 11 && d[2] !== "9") || /^(\d)\1+$/.test(d.slice(2))) return null;
  return `55${d}`;
}

/** Aceita @perfil, perfil ou link. Devolve "@perfil", ou o endereço quando for um site. */
export function normalizeInstagram(raw: string): string | null {
  const v = raw.trim();
  const ig = v.match(/^(?:https?:\/\/)?(?:www\.|m\.)?instagram\.com\/([A-Za-z0-9._]{1,30})\/?(?:[?#].*)?$/i);
  if (ig) return `@${ig[1].toLowerCase()}`;
  if (/^@[A-Za-z0-9._]{1,30}$/.test(v)) return v.toLowerCase();
  if (/^(?:https?:\/\/)?(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/\S*)?$/i.test(v) && /^(https?:\/\/|www\.)|\.(com|br|org|net|site|online|app|io|me|store|art)(\/|$)/i.test(v))
    return v.slice(0, 80);
  if (/^[A-Za-z0-9._]{1,30}$/.test(v)) return `@${v.toLowerCase()}`;
  return null;
}

type Check = { ok: true; value: Answer | undefined } | { ok: false; error: string };
const fail = (error: string): Check => ({ ok: false, error });

/** Validação única de uma resposta, usada na tela e repetida no servidor. */
export function checkStep(step: Step, raw: unknown): Check {
  if (step.kind === "files") {
    const list = (Array.isArray(raw) ? raw : []) as UploadedFile[];
    if (!list.length) return step.optional ? { ok: true, value: undefined } : fail("Envie ao menos um arquivo.");
    if (list.length > step.max) return fail(`Envie no máximo ${step.max} arquivos.`);
    return { ok: true, value: list };
  }

  if (step.kind === "multi") {
    const list = [...new Set((Array.isArray(raw) ? raw : []).filter((v): v is string => typeof v === "string").map((v) => v.trim()))];
    if (!list.length) return step.optional ? { ok: true, value: undefined } : fail("Escolha ao menos uma opção.");
    if (step.max && list.length > step.max) return fail(`Escolha até ${step.max} opções.`);
    if (!list.every((v) => allowed(step, v))) return fail("Escolha uma das opções.");
    if (list.some((v) => v === OTHER_PREFIX.trim())) return fail("Conte qual é a outra opção.");
    if (step.exclusive && list.includes(step.exclusive) && list.length > 1) return fail(`"${step.exclusive}" não combina com outras opções.`);
    return { ok: true, value: list };
  }

  const v = typeof raw === "string" ? raw.trim() : "";
  if (!v) {
    if (step.optional) return { ok: true, value: undefined };
    return fail(step.kind === "single" ? "Escolha uma opção para continuar." : "Preencha este campo para continuar.");
  }

  if (step.kind === "single") {
    if (v === OTHER_PREFIX.trim()) return fail("Conte qual é a outra opção.");
    return allowed(step, v) ? { ok: true, value: v } : fail("Escolha uma das opções.");
  }

  if (step.skip && v === step.skip) return { ok: true, value: v };

  switch (step.kind) {
    case "name":
      if (v.length < 2 || !/\p{L}{2,}/u.test(v)) return fail("Escreva seu nome.");
      return v.length > 160 ? fail("Nome muito longo.") : { ok: true, value: v.replace(/\s+/g, " ") };
    case "email":
      return /^[^@\s]+@[^@\s]+\.[^@\s.]{2,}$/.test(v) && v.length <= 200 ? { ok: true, value: v.toLowerCase() } : fail("Confira o e-mail. Exemplo: nome@email.com");
    case "phone": {
      const p = normalizePhone(v);
      return p ? { ok: true, value: p } : fail("Confira o número com DDD. Exemplo: (11) 91234-5678");
    }
    case "instagram": {
      const p = normalizeInstagram(v);
      return p ? { ok: true, value: p } : fail("Escreva seu @perfil ou cole o link.");
    }
    case "number": {
      const n = Number(v);
      if (!Number.isInteger(n)) return fail("Escreva um número inteiro.");
      if (step.min !== undefined && n < step.min) return fail(`O valor mínimo é ${step.min}.`);
      if (step.max !== undefined && n > step.max) return fail(`O valor máximo é ${step.max}.`);
      return { ok: true, value: String(n) };
    }
    default: {
      const max = step.maxLength ?? (step.kind === "textarea" ? 1500 : 200);
      return v.length > max ? fail(`Use até ${max} caracteres.`) : { ok: true, value: v };
    }
  }
}

function allowed(step: Extract<Step, { kind: "single" | "multi" }>, v: string) {
  if (step.other && v.startsWith(OTHER_PREFIX.trim())) return v.length <= 160;
  return step.options.includes(v) && !(step.other && isOther(v));
}

/** Valida o fluxo inteiro. Respostas de perguntas que não aparecem são descartadas. */
export function checkFlow(flow: Flow, raw: Record<string, unknown>): { ok: true; answers: Answers } | { ok: false; step: string; error: string } {
  const answers: Answers = {};
  for (const step of flow.steps) {
    if (step.when && !step.when(answers)) continue;
    const r = checkStep(step, raw[step.id]);
    if (!r.ok) return { ok: false, step: step.id, error: r.error };
    if (r.value !== undefined) answers[step.id] = r.value;
  }
  return { ok: true, answers };
}
