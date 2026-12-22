"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CtaLink } from "@/components/flow/CtaLink";

/** Demonstração: um trecho de ministração vira quatro conteúdos. Exemplo escrito pela AEON, identificado como ilustrativo. */
const FORMATS = [
  { key: "video", name: "Vídeo", from: 0, why: "A frase que faz a pessoa parar vira o gancho dos primeiros segundos." },
  { key: "carrossel", name: "Carrossel", from: 1, why: "O ensino ganha passos curtos, fáceis de guardar e de enviar para alguém." },
  { key: "legenda", name: "Legenda", from: 2, why: "A história pessoal aproxima e abre espaço para a conversa." },
  { key: "stories", name: "Stories", from: 3, why: "A pergunta final vira uma sequência que convida a responder." },
] as const;

const TALK = [
  "Recomeçar não é voltar ao início.",
  "É reconhecer o que ficou, escolher o que continua e dar um passo que caiba no seu dia.",
  "Eu precisei reaprender isso no ano em que tudo o que planejei mudou de lugar.",
  "Então me diga: qual é o passo que cabe hoje?",
];

const SKILLS = [
  "Storytelling",
  "Ganchos estratégicos",
  "Roteiros de Reels",
  "Conteúdos de autoridade",
  "Carrosséis compartilháveis",
  "Narrativas de conexão",
  "Copywriting",
  "Conteúdos de conversão",
  "Reaproveitamento estratégico de mensagens",
  "Análise de desempenho",
];

export function ContentLab() {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);

  // Avança sozinha só enquanto está visível e até a primeira escolha da pessoa.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setAuto(e.isIntersecting && !el.dataset.touched), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setI((n) => (n + 1) % FORMATS.length), 4600);
    return () => clearTimeout(t);
  }, [auto, i]);

  const pick = (n: number) => {
    if (ref.current) ref.current.dataset.touched = "1";
    setAuto(false);
    setI(n);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const n = (i + step + FORMATS.length) % FORMATS.length;
    pick(n);
    ref.current?.querySelector<HTMLElement>(`#pr-tab-${FORMATS[n].key}`)?.focus();
  };
  const f = FORMATS[i];

  return (
    <section className="pr-lab" aria-labelledby="presence-conteudo">
      <Image src="/images/marca/ondas-recorte.webp" alt="" fill sizes="100vw" className="pr-lab-bg" />
      <div className="wrap relative">
        <div className="reveal pr-lab-head">
          <h2 id="presence-conteudo" className="display h-section">
            Não é sobre produzir mais. É sobre <em>comunicar melhor.</em>
          </h2>
          <p>
            Analisamos referências, tendências, formatos, perguntas e interesses do seu público para desenvolver conteúdos que
            tenham propósito, relevância e maior potencial de conexão.
          </p>
        </div>

        <div ref={ref} className="pr-lab-demo">
          <div className="pr-talk">
            <p className="pr-talk-top">
              <span>Ministração, trecho transcrito</span>
            </p>
            {TALK.map((t, n) => (
              <p key={t} className="pr-talk-line" data-on={f.from === n}>
                <mark>{t}</mark>
              </p>
            ))}
          </div>

          <div className="pr-lab-device">
            <div className="pr-phone pr-phone-lg">
              <div
                className="pr-phone-screen"
                role="tabpanel"
                id="pr-painel"
                aria-labelledby={`pr-tab-${f.key}`}
                key={f.key}
              >
                {f.key === "video" && <VideoMock />}
                {f.key === "carrossel" && <CarouselMock />}
                {f.key === "legenda" && <CaptionMock />}
                {f.key === "stories" && <StoriesMock />}
              </div>
            </div>
          </div>

          <div className="pr-lab-tabs">
            <div role="tablist" aria-label="Formatos criados a partir da mesma mensagem" onKeyDown={onKey}>
              {FORMATS.map((x, n) => (
                <button
                  key={x.key}
                  type="button"
                  role="tab"
                  id={`pr-tab-${x.key}`}
                  aria-controls="pr-painel"
                  aria-selected={n === i}
                  tabIndex={n === i ? 0 : -1}
                  onClick={() => pick(n)}
                >
                  {x.name}
                </button>
              ))}
            </div>
            <p className="pr-lab-why">{f.why}</p>
            <p className="pr-lab-note">Exemplo ilustrativo, criado pela AEON para mostrar o processo. Não é o conteúdo de um cliente.</p>
          </div>
        </div>

        <div className="reveal pr-skills">
          <p>Trabalhamos com</p>
          <ul>
            {SKILLS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="reveal mt-12">
          <CtaLink product="presence" place="conteudo" className="btn btn-light">
            Quero analisar minha presença digital
          </CtaLink>
        </div>
      </div>
    </section>
  );
}

function VideoMock() {
  return (
    <div className="pr-m pr-m-video">
      <Image src="/images/marca/writer.webp" alt="" fill sizes="300px" className="object-cover" />
      <p className="pr-m-hook">Recomeçar não é voltar ao início.</p>
      <span className="pr-m-bar">
        <i />
      </span>
    </div>
  );
}
function CarouselMock() {
  return (
    <div className="pr-m pr-m-car">
      <div className="pr-m-slides">
        <div>
          Um passo que <em>caiba no seu dia</em>
        </div>
        <div>
          <b>1</b>Reconheça o que ficou.
        </div>
        <div>
          <b>2</b>Escolha o que continua.
        </div>
        <div>
          <b>3</b>Dê um passo possível.
        </div>
      </div>
      <span className="pr-m-dots">
        <i />
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}
function CaptionMock() {
  return (
    <div className="pr-m pr-m-cap">
      <span className="pr-m-photo">
        <Image src="/images/marca/journal.webp" alt="" fill sizes="300px" className="object-cover" />
      </span>
      <p>
        <b>seunome</b> Teve um ano em que tudo o que planejei mudou de lugar.
      </p>
      <p>Eu achava que recomeçar era apagar. Descobri que era continuar, com mais verdade.</p>
      <p>Se você está nesse ponto, me conta aqui embaixo.</p>
    </div>
  );
}
function StoriesMock() {
  return (
    <div className="pr-m pr-m-sto">
      <span className="pr-m-prog">
        <i />
        <i />
        <i />
      </span>
      <p>Qual é o passo que cabe hoje?</p>
      <span className="pr-m-box">
        <small>Responda aqui</small>
        Escreva uma frase…
      </span>
    </div>
  );
}
