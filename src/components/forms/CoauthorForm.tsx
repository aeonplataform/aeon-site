"use client";

import { useActionState } from "react";
import { submitLead, type LeadState } from "@/lib/actions/lead";
import { Choices, Field, FormMeta, FormStatus, SubmitButton } from "./fields";
import { LeadSuccess } from "./LeadSuccess";

export function CoauthorForm({
  projectId,
  whatsapp,
  waMessage,
  cta = "Quero ser coautora",
}: {
  projectId: string;
  whatsapp: string;
  waMessage: string;
  cta?: string;
}) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead.bind(null, "coautoria"), { status: "idle" });
  const e = state.errors;
  const v = state.values ?? {};

  if (state.status === "success") {
    return (
      <LeadSuccess
        event="lead_coautoria"
        title="Seu interesse foi registrado."
        text="Que alegria saber que você deseja fazer parte desta obra. Em breve nossa equipe entra em contato com as próximas informações. Se quiser, já pode falar conosco pelo WhatsApp."
        whatsapp={whatsapp}
        message={waMessage}
        origin="coautoria_sucesso"
        leadRef={state.ref}
      />
    );
  }

  return (
    <form action={action} noValidate className="relative space-y-8">
      {projectId && <input type="hidden" name="coauthorship_id" value={projectId} />}
      <div className="grid gap-6 md:grid-cols-2">
        <Field name="name" label="Nome completo" autoComplete="name" errors={e} defaultValue={v.name} />
        <Field name="email" label="E-mail" type="email" autoComplete="email" inputMode="email" errors={e} defaultValue={v.email} />
        <Field name="whatsapp" label="WhatsApp" type="tel" autoComplete="tel" inputMode="tel" placeholder="(00) 00000-0000" errors={e} defaultValue={v.whatsapp} />
        <Field name="city_state" label="Cidade e estado" autoComplete="address-level2" placeholder="Ex.: Campinas, SP" errors={e} defaultValue={v.city_state} />
        <Field name="instagram" label="Instagram" optional placeholder="@seuperfil" errors={e} defaultValue={v.instagram} />
      </div>
      <Choices
        name="published_before"
        legend="Você já publicou algum livro?"
        options={[
          { value: "sim", label: "Sim" },
          { value: "nao", label: "Ainda não" },
        ]}
        columns={2}
        errors={e}
        value={v.published_before}
      />
      <Field name="reason" label="Por que você deseja participar desta obra?" textarea errors={e} defaultValue={v.reason} />
      <FormMeta errors={e} />
      <FormStatus status={state.status} message={state.message} />
      <SubmitButton pending={pending}>{cta}</SubmitButton>
    </form>
  );
}
