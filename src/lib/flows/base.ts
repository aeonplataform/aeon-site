import type { Step } from "./types";

/** Perguntas mínimas de contato. Cada fluxo pode reescrever os títulos, mantendo os ids. */
export const CONTACT_STEPS = [
  { id: "nome", kind: "name", title: "Como podemos chamar você?" },
  { id: "whatsapp", kind: "phone", title: "Qual é o seu melhor WhatsApp?" },
  { id: "email", kind: "email", title: "Qual é o seu e-mail?" },
] as const satisfies readonly Step[];

export const CONSENT_AI =
  "Autorizo a AEON a tratar os dados e materiais que enviei para analisar o meu momento, inclusive com apoio de inteligência artificial, e para entrar em contato sobre este serviço, conforme a Política de Privacidade.";
export const CONSENT_PLAIN =
  "Autorizo a AEON a tratar os dados que enviei para analisar o meu pedido e entrar em contato sobre este serviço, conforme a Política de Privacidade.";
