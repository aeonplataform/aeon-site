import type { ProductKey } from "@/lib/products";

export type UploadedFile = { path: string; name: string };
export type Answer = string | string[] | UploadedFile[];
export type Answers = Record<string, Answer | undefined>;

type Base = {
  id: string;
  title: string;
  /** Texto de apoio abaixo da pergunta. */
  hint?: string;
  optional?: boolean;
  /** A pergunta só aparece quando esta condição for verdadeira. */
  when?: (a: Answers) => boolean;
  /** Aviso mostrado depois da resposta (exemplo: preço inicial da solução escolhida). */
  note?: (a: Answers) => string | undefined;
};

export type Step =
  | (Base & {
      kind: "name" | "phone" | "email" | "instagram" | "text" | "textarea" | "number";
      placeholder?: string;
      maxLength?: number;
      min?: number;
      max?: number;
      /** Alternativa a escrever, como "Ainda não tenho clareza sobre isso". */
      skip?: string;
    })
  | (Base & { kind: "single"; options: readonly string[]; /** Abre um campo para descrever a opção "Outra" ou "Outro". */ other?: boolean })
  | (Base & { kind: "multi"; options: readonly string[]; max?: number; other?: boolean; /** Opção que desmarca as demais. */ exclusive?: string })
  | (Base & { kind: "files"; max: number });

export type Flow = {
  product: ProductKey;
  /** Mude quando as perguntas mudarem: fica gravada junto com as respostas. */
  version: string;
  /** Tempo estimado de preenchimento, em minutos. */
  minutes: number;
  intro: { eyebrow?: string; title: string; text: string; button: string };
  /** Texto da concordância. "Política de Privacidade" vira link. */
  consent: string;
  submit?: string;
  /** Quando a modalidade é uma pergunta: o clique da página já vem marcado, e a resposta final vale mais que o clique. */
  interest?: { answer: (key: string) => Answers; key: (a: Answers) => string | undefined };
  /** Modalidade ou serviço escolhido, em poucas palavras, para a conversa no WhatsApp depois do envio. */
  topic?: (a: Answers) => string | undefined;
  steps: readonly Step[];
};
