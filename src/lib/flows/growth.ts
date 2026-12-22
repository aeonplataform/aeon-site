import { CONSENT_AI, CONTACT_STEPS } from "./base";
import type { Flow } from "./types";

/** Perguntas mínimas. A frente responsável por esta página completa o fluxo. */
export const growth: Flow = {
  product: "growth",
  version: "0",
  minutes: 2,
  intro: { title: "O que você deseja construir na sua próxima estação?", text: "Conte um pouco sobre você para começarmos.", button: "Começar" },
  consent: CONSENT_AI,
  steps: [...CONTACT_STEPS],
};
