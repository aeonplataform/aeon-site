import { CONSENT_PLAIN, CONTACT_STEPS } from "./base";
import type { Flow } from "./types";

/** Perguntas mínimas. A frente responsável por esta página completa o fluxo. */
export const studio: Flow = {
  product: "studio",
  version: "0",
  minutes: 2,
  intro: { title: "Vamos desenvolver o seu projeto?", text: "Conte um pouco sobre você para começarmos.", button: "Começar" },
  consent: CONSENT_PLAIN,
  steps: [...CONTACT_STEPS],
};
