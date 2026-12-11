"use client";

import { useActionState } from "react";
import { submitLead, type LeadState } from "@/lib/actions/lead";
import { Field, FormMeta, FormStatus, SubmitButton } from "./fields";
import { LeadSuccess } from "./LeadSuccess";

export function ContactForm({ whatsapp, waMessage }: { whatsapp: string; waMessage: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead.bind(null, "contato"), { status: "idle" });
  const e = state.errors;
  const v = state.values ?? {};

  if (state.status === "success") {
    return (
      <LeadSuccess
        event="lead_contato"
        title="Mensagem recebida."
        text="Obrigada pelo contato. Respondemos o quanto antes pelo canal que você indicou."
        whatsapp={whatsapp}
        message={waMessage}
        origin="contato_sucesso"
        leadRef={state.ref}
      />
    );
  }

  return (
    <form action={action} noValidate className="relative space-y-7">
      <div className="grid gap-6 md:grid-cols-2">
        <Field name="name" label="Nome" autoComplete="name" errors={e} defaultValue={v.name} />
        <Field name="email" label="E-mail" type="email" autoComplete="email" inputMode="email" errors={e} defaultValue={v.email} />
        <Field name="whatsapp" label="WhatsApp" type="tel" autoComplete="tel" inputMode="tel" optional errors={e} defaultValue={v.whatsapp} />
        <Field name="subject" label="Assunto" optional errors={e} defaultValue={v.subject} />
      </div>
      <Field name="message" label="Mensagem" textarea errors={e} defaultValue={v.message} />
      <FormMeta errors={e} />
      <FormStatus status={state.status} message={state.message} />
      <SubmitButton pending={pending}>Enviar mensagem</SubmitButton>
    </form>
  );
}
