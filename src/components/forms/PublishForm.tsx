"use client";

import { useActionState } from "react";
import { submitLead, type LeadState } from "@/lib/actions/lead";
import { Choices, Field, FormMeta, FormStatus, SubmitButton } from "./fields";
import { LeadSuccess } from "./LeadSuccess";
import { STATIONS } from "@/lib/content";

const BOOK_TYPES = [
  "Devocional",
  "Testemunho ou história de vida",
  "Estudo ou ensino bíblico",
  "Livro de mensagem ou ministração",
  "Conhecimento ou método",
  "Infantil",
  "Ainda não sei",
];
const STAGES = STATIONS.map((s) => ({ value: s.answer, label: s.answer }));
const GOALS = [
  "Registrar minha história ou legado",
  "Fortalecer minha autoridade e posicionamento",
  "Alcançar e servir mais pessoas com a minha mensagem",
  "Criar produtos e experiências a partir do livro",
  "Ainda estou discernindo",
];

export function PublishForm({ whatsapp, waMessage, station }: { whatsapp: string; waMessage: string; station?: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead.bind(null, "publicacao"), { status: "idle" });
  const e = state.errors;
  const v = state.values ?? {};
  const initialStage = v.stage ?? STATIONS.find((s) => s.key === station)?.answer;

  if (state.status === "success") {
    return (
      <LeadSuccess
        event="lead_publicacao"
        title="Recebemos a sua mensagem."
        text="Obrigada por confiar à AEON um pedaço do que você carrega. Vamos ler com atenção e entrar em contato. Se preferir, você já pode começar a conversa pelo WhatsApp."
        whatsapp={whatsapp}
        message={waMessage}
        origin="publique_sucesso"
      />
    );
  }

  return (
    <form action={action} noValidate className="relative space-y-10">
      <div className="grid gap-6 md:grid-cols-2">
        <Field name="name" label="Nome" autoComplete="name" errors={e} defaultValue={v.name} />
        <Field name="email" label="E-mail" type="email" autoComplete="email" inputMode="email" errors={e} defaultValue={v.email} />
        <Field name="whatsapp" label="WhatsApp" type="tel" autoComplete="tel" inputMode="tel" placeholder="(00) 00000-0000" errors={e} defaultValue={v.whatsapp} />
        <Field name="instagram" label="Instagram" optional placeholder="@seuperfil" errors={e} defaultValue={v.instagram} />
      </div>
      <Choices name="book_type" legend="Que tipo de obra você imagina?" options={BOOK_TYPES} columns={2} errors={e} value={v.book_type} />
      <Choices name="stage" legend="Em qual estação está a sua mensagem?" options={STAGES} errors={e} value={initialStage} />
      <Choices name="goal" legend="O que você deseja que essa mensagem faça?" options={GOALS} errors={e} value={v.goal} />
      <div className="grid gap-6 md:grid-cols-2">
        <Field name="pages" label="Estimativa de páginas" optional hint="Se ainda não sabe, deixe em branco." errors={e} defaultValue={v.pages} />
        <Field name="deadline" label="Prazo desejado" optional placeholder="Ex.: lançar no segundo semestre" errors={e} defaultValue={v.deadline} />
      </div>
      <Field
        name="message"
        label="Conte um pouco do que você carrega"
        textarea
        hint="Pode ser do seu jeito: sobre o que é, para quem é, de onde nasceu. Não precisa estar organizado."
        errors={e}
        defaultValue={v.message}
      />
      <FormMeta errors={e} />
      <FormStatus status={state.status} message={state.message} />
      <SubmitButton pending={pending}>Quero dar forma à minha mensagem</SubmitButton>
    </form>
  );
}
