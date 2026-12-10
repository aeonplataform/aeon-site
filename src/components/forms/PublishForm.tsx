"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitLead, type LeadState } from "@/lib/actions/lead";
import { MAP_MATERIALS, STATIONS } from "@/lib/content";
import { track } from "@/lib/track";
import { Choices, Field, FormMeta, FormStatus, SubmitButton } from "./fields";
import { LeadSuccess } from "./LeadSuccess";

const BOOK_TYPES = [
  "Devocional",
  "Testemunho ou história de vida",
  "Estudo ou ensino bíblico",
  "Livro de mensagem ou ministração",
  "Conhecimento ou método",
  "Infantil",
  "Ainda não sei",
];
const STAGES = STATIONS.map((s) => s.answer);
const GOALS = [
  "Registrar minha história ou legado",
  "Alcançar e servir mais pessoas com a minha mensagem",
  "Fortalecer meu ministério ou meu posicionamento",
  "Criar cursos, conteúdos ou projetos a partir da obra",
  "Ainda estou discernindo",
];

const STEPS = [
  { title: "Sua mensagem", fields: ["stage", "materials", "book_type"] },
  { title: "O que você deseja", fields: ["goal", "message", "pages", "deadline"] },
  { title: "Seu contato", fields: ["name", "email", "whatsapp", "instagram", "consent"] },
];

export function PublishForm({ whatsapp, waMessage, station }: { whatsapp: string; waMessage: string; station?: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead.bind(null, "publicacao"), { status: "idle" });
  const [step, setStep] = useState(0);
  const [materials, setMaterials] = useState<string[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headRef = useRef<HTMLParagraphElement>(null);
  const touched = useRef(false);
  const e = state.errors;
  const v = state.values ?? {};
  const initialStage = v.stage ?? STATIONS.find((s) => s.key === station)?.answer;

  // Depois de um erro do servidor, volta para a etapa do primeiro campo com problema.
  useEffect(() => {
    if (state.status !== "error" || !state.errors) return;
    const first = Object.keys(state.errors)[0];
    const idx = STEPS.findIndex((s) => s.fields.includes(first));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sincroniza a etapa com o retorno do servidor
    if (idx >= 0) setStep(idx);
  }, [state]);

  useEffect(() => {
    if (touched.current) headRef.current?.focus();
  }, [step]);

  if (state.status === "success") {
    return (
      <LeadSuccess
        event="lead_publicacao"
        title="Recebemos a sua mensagem."
        text="Obrigada por confiar à AEON um pedaço do que você carrega. Vamos ler com atenção e entrar em contato pelo WhatsApp informado. Se preferir, você já pode começar a conversa agora."
        whatsapp={whatsapp}
        message={waMessage}
        origin="publique_sucesso"
      />
    );
  }

  function go(to: number) {
    touched.current = true;
    if (to > step) {
      const box = stepRefs.current[step];
      const fields = box ? [...box.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input:not([type=hidden]), textarea")] : [];
      const invalid = fields.find((f) => !f.checkValidity());
      if (invalid) {
        invalid.reportValidity();
        invalid.focus();
        return;
      }
      if (step === 0) track("form_etapa", { etapa: 2 });
      if (step === 1) track("form_etapa", { etapa: 3 });
    }
    setStep(to);
  }

  return (
    <form action={action} noValidate className="relative">
      <ol className="mb-10 grid grid-cols-3 gap-3" aria-label="Etapas do formulário">
        {STEPS.map((s, i) => (
          <li key={s.title} aria-current={i === step ? "step" : undefined}>
            <span aria-hidden className={`block h-[2px] transition-colors duration-500 ${i <= step ? "bg-ink" : "bg-line"}`} />
            <span className={`mt-3 block text-[0.7rem] tracking-[0.14em] uppercase ${i <= step ? "text-ink" : "text-muted"}`}>
              {i + 1}. {s.title}
            </span>
          </li>
        ))}
      </ol>
      <p ref={headRef} tabIndex={-1} className="sr-only" aria-live="polite">
        Etapa {step + 1} de 3: {STEPS[step].title}
      </p>

      <div ref={(el) => { stepRefs.current[0] = el; }} hidden={step !== 0} className="space-y-10">
        <Choices name="stage" legend="Em que momento está a sua mensagem?" options={STAGES} errors={e} value={initialStage} />
        <fieldset className="field">
          <legend className="mb-2">
            O que você já tem? <span className="font-normal text-muted">(opcional, pode marcar vários)</span>
          </legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {MAP_MATERIALS.map((m) => (
              <label key={m} className="choice">
                <input
                  type="checkbox"
                  checked={materials.includes(m)}
                  onChange={() => setMaterials((cur) => (cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m]))}
                />
                <span>{m}</span>
              </label>
            ))}
          </div>
          <input type="hidden" name="materials" value={materials.join(", ") || v.materials || ""} />
        </fieldset>
        <Choices name="book_type" legend="Que forma você imagina para essa mensagem?" options={BOOK_TYPES} columns={2} errors={e} value={v.book_type} />
      </div>

      <div ref={(el) => { stepRefs.current[1] = el; }} hidden={step !== 1} className="space-y-10">
        <Choices name="goal" legend="O que você deseja que essa mensagem faça?" options={GOALS} errors={e} value={v.goal} />
        <Field
          name="message"
          label="Conte um pouco do que você carrega"
          textarea
          minLength={10}
          hint="Do seu jeito: sobre o que é, para quem é, de onde nasceu. Não precisa estar organizado."
          errors={e}
          defaultValue={v.message}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <Field name="pages" label="Estimativa de páginas" optional hint="Se ainda não sabe, deixe em branco." errors={e} defaultValue={v.pages} />
          <Field name="deadline" label="Prazo desejado" optional placeholder="Ex.: lançar no segundo semestre" errors={e} defaultValue={v.deadline} />
        </div>
      </div>

      <div ref={(el) => { stepRefs.current[2] = el; }} hidden={step !== 2} className="space-y-7">
        <div className="grid gap-6 md:grid-cols-2">
          <Field name="name" label="Nome" autoComplete="name" errors={e} defaultValue={v.name} />
          <Field name="whatsapp" label="WhatsApp" type="tel" autoComplete="tel" inputMode="tel" placeholder="(00) 00000-0000" errors={e} defaultValue={v.whatsapp} />
          <Field name="email" label="E-mail" type="email" autoComplete="email" inputMode="email" errors={e} defaultValue={v.email} />
          <Field name="instagram" label="Instagram" optional placeholder="@seuperfil" errors={e} defaultValue={v.instagram} />
        </div>
        <FormMeta errors={e} />
      </div>

      <div className="mt-10 space-y-5">
        <FormStatus status={state.status} message={state.message} />
        <div className="flex flex-wrap items-center gap-4">
          {step < 2 ? (
            <button type="button" className="btn btn-primary" onClick={() => go(step + 1)}>
              Continuar
            </button>
          ) : (
            <SubmitButton pending={pending}>Enviar meu projeto</SubmitButton>
          )}
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)} className="text-sm tracking-[0.12em] text-ink uppercase underline-offset-4 hover:underline">
              Voltar
            </button>
          )}
          <span className="text-sm text-muted">Etapa {step + 1} de 3</span>
        </div>
      </div>
    </form>
  );
}
