"use client";

import { useRef } from "react";
import type { Step } from "@/lib/flows/types";
import { ACCEPT, MAX_FILE_MB } from "./upload";

export type Picked = { file: File; url: string };

export function FileStep({
  step,
  files,
  onChange,
  onError,
}: {
  step: Extract<Step, { kind: "files" }>;
  files: Picked[];
  onChange: (f: Picked[]) => void;
  onError: (m: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const add = (list: FileList | null) => {
    const chosen = [...(list ?? [])];
    if (input.current) input.current.value = "";
    const good = chosen.filter((f) => ACCEPT.split(",").includes(f.type) && f.size <= MAX_FILE_MB * 1024 * 1024);
    const room = step.max - files.length;
    if (good.length) onChange([...files, ...good.slice(0, room).map((file) => ({ file, url: URL.createObjectURL(file) }))]);
    if (good.length < chosen.length) onError(`Envie imagens em JPG, PNG ou WEBP, com até ${MAX_FILE_MB} MB.`);
    else if (good.length > room) onError(`Você pode enviar até ${step.max} imagens.`);
  };
  return (
    <div className="flow-files">
      {files.length > 0 && (
        <ul>
          {files.map((f, i) => (
            <li key={f.url}>
              {/* eslint-disable-next-line @next/next/no-img-element -- prévia local, ainda no aparelho */}
              <img src={f.url} alt={`Imagem ${i + 1}: ${f.file.name}`} />
              <button
                type="button"
                className="flow-link"
                aria-label={`Remover ${f.file.name}`}
                onClick={() => {
                  URL.revokeObjectURL(f.url);
                  onChange(files.filter((x) => x !== f));
                }}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
      {files.length < step.max && (
        <label className="flow-drop">
          <input ref={input} type="file" accept={ACCEPT} multiple={step.max > 1} aria-labelledby={`flow-q-${step.id}`} onChange={(e) => add(e.target.files)} />
          <span>{files.length ? "Adicionar outra imagem" : "Escolher imagens"}</span>
          <small>
            Até {step.max} em JPG, PNG ou WEBP
          </small>
        </label>
      )}
    </div>
  );
}
