"use client";

import { useActionState } from "react";
import { submitLead, type LeadState } from "@/lib/actions/lead";
import { Choices, Field, FormMeta, FormStatus, SubmitButton } from "./fields";
import { LeadSuccess } from "./LeadSuccess";

const BOOK_TYPES = ["Devocional", "Testemunho ou história de vida", "Livro de conhecimento ou método", "Livro de mensagem ou ministração", "Infantil", "Outro"];
const STAGES = [
  { value: "Ainda não comecei a escrever", label: "Ainda não comecei a escrever, mas tenho uma mensagem" },
  { value: "Tenho ideias e anotações", label: "Tenho ideias, anotações ou conteúdos soltos" },
  { value: "Estou escrevendo", label: "Estou escrevendo" },
  { value: "Texto concluído", label: "Meu texto está concluído" },
];
const GOALS = [
  "Registrar minha história ou legado",
  "Fortalecer minha autoridade e posicionamento",
  "Alcançar e servir mais pessoas com a minha mensagem",
  "Criar produtos e experiências a partir do livro",
  "Ainda estou descobrindo",
];

export function PublishForm({ whatsapp, waMessage }: { whatsapp: string; waMessage: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead.bind(null, "publicacao"), { status: "idle" });
  const e = state.errors;
  const v = state.values ?? {};

  if (state.status === "success") {
    return (
      <LeadSuccess
        event="lead_publicacao"
        title="Recebemos o seu projeto."
        text="Obrigada por compartilhar a sua mensagem com a AEON. Nossa equipe vai ler com atenção e entrar em contato. Se preferir, você já pode iniciar a conversa pelo WhatsApp."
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
      <Choices name="book_type" legend="Que tipo de livro você deseja?" options={BOOK_TYPES} columns={2} errors={e} value={v.book_type} />
      <Choices name="stage" legend="Em que momento está o seu projeto?" options={STAGES} errors={e} value={v.stage} />
      <Choices name="goal" legend="Qual é o seu principal objetivo com a publicação?" options={GOALS} errors={e} value={v.goal} />
      <div className="grid gap-6 md:grid-cols-2">
        <Field name="pages" label="Estimativa de páginas" optional hint="Se ainda não sabe, deixe em branco." errors={e} defaultValue={v.pages} />
        <Field name="deadline" label="Prazo desejado" optional placeholder="Ex.: lançar no segundo semestre" errors={e} defaultValue={v.deadline} />
      </div>
      <Field
        name="message"
        label="Conte brevemente sobre a sua mensagem"
        textarea
        hint="Sobre o que é o livro, para quem ele é e por que ele precisa existir."
        errors={e}
        defaultValue={v.message}
      />
      <FormMeta errors={e} />
      <FormStatus status={state.status} message={state.message} />
      <SubmitButton pending={pending}>Enviar meu projeto</SubmitButton>
    </form>
  );
}
