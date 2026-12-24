"use client";

import { useEffect, useRef, useState } from "react";
import { METHOD } from "@/lib/content";

/**
 * "Do que você carrega ao que você pode construir."
 *
 * Uma cena única que se transforma conforme a rolagem, seguindo as cinco etapas do Método AEON:
 * fragmentos soltos (Discernir) encontram seus temas (Organizar), viram páginas (Estruturar),
 * ganham forma de livro (Materializar) e se propagam como onda (Propagar).
 *
 * Computador: palco fixo durante a rolagem, animado direto no DOM (sem re-render por quadro).
 * Celular e movimento reduzido: as mesmas cinco cenas, uma abaixo da outra, estáticas.
 */

const FRAGMENTS = [
  { t: "Ministrações", s: [12, 18, -7], g: 0 },
  { t: "Anotações", s: [72, 12, 5], g: 1 },
  { t: "Estudos bíblicos", s: [34, 30, 3], g: 0 },
  { t: "Experiências com Deus", s: [84, 38, -4], g: 2 },
  { t: "Áudios", s: [8, 52, 6], g: 1 },
  { t: "Cadernos", s: [58, 24, -3], g: 1 },
  { t: "Testemunhos", s: [26, 74, -5], g: 2 },
  { t: "Esboços", s: [66, 70, 4], g: 0 },
  { t: "Reflexões", s: [88, 82, -6], g: 2 },
  { t: "Ideias soltas", s: [44, 86, 7], g: 1 },
  { t: "Versículos", s: [16, 86, 3], g: 0 },
  { t: "Lembranças", s: [92, 58, -2], g: 2 },
] as const;

const THEMES = ["Espera", "Identidade", "Recomeço"];

const CAPTIONS = [
  "Tudo começa espalhado: ministrações, anotações, lembranças. Primeiro, encontramos o centro.",
  "Os fragmentos encontram seus temas e começam a conversar entre si.",
  "Os temas viram partes, capítulos e um caminho para quem vai ler.",
  "A estrutura ganha texto, identidade visual e acabamento. Vira obra.",
  "A obra sai do papel e continua alcançando pessoas, lugares e gerações.",
];

const ATMOS = ["#e6eef4", "#d3e0ea", "#c7d6e2", "#f1e6d9", "#ebe3da"];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** Progresso local de uma etapa (0 a 1) dentro do progresso total. */
const seg = (p: number, from: number, to: number) => ease(clamp((p - from) / (to - from)));

type Frame = {
  frags: { x: number; y: number; r: number; o: number; s: number }[];
  theme: number;
  center: number;
  pages: number;
  book: number;
  bookTurn: number;
  ripple: number;
  wave: number;
  stage: number;
};

/** Estado da cena para um progresso p entre 0 e 1. */
function frame(p: number): Frame {
  const org = seg(p, 0.16, 0.34);
  const str = seg(p, 0.38, 0.56);
  const mat = seg(p, 0.6, 0.76);
  const pro = seg(p, 0.8, 0.96);
  const counters = [0, 0, 0];
  const frags = FRAGMENTS.map((f) => {
    const row = counters[f.g]++;
    const ox = [18, 50, 82][f.g];
    const oy = 36 + row * 14;
    // espalhado -> colunas por tema -> pilha no centro
    let x = lerp(f.s[0], ox, org);
    let y = lerp(f.s[1], oy, org);
    let r = lerp(f.s[2], 0, org);
    x = lerp(x, 50, str);
    y = lerp(y, 52 - row * 0.6, str);
    r = lerp(r, (row - 1.5) * 1.2, str);
    return { x, y, r, o: 1 - clamp(str * 2.4), s: lerp(1, 0.6, str) };
  });
  const stage = p < 0.16 ? 0 : p < 0.38 ? 1 : p < 0.6 ? 2 : p < 0.8 ? 3 : 4;
  return {
    frags,
    theme: org * (1 - str),
    center: clamp(seg(p, 0.02, 0.14) * (1 - org)),
    pages: clamp(str * 1.6 - 0.5) * (1 - clamp(mat * 2)),
    book: mat,
    bookTurn: lerp(-38, -18, mat) + pro * 6,
    ripple: pro,
    wave: clamp(p * 1.08),
    stage,
  };
}

/** Pontos fixos para as cenas estáticas (celular e movimento reduzido). */
const STILL = [0.08, 0.3, 0.52, 0.76, 0.96];

export function Transformation() {
  const section = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"pending" | "scroll" | "still">("pending");
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)");
    const pick = () => setMode(mq.matches ? "scroll" : "still");
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  useEffect(() => {
    if (mode !== "scroll") return;
    const sec = section.current;
    const root = stageRef.current;
    if (!sec || !root) return;
    let raf = 0;
    let last = -1;
    const apply = () => {
      raf = 0;
      const rect = sec.getBoundingClientRect();
      const total = sec.offsetHeight - window.innerHeight;
      const p = clamp(-rect.top / Math.max(1, total));
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      paint(root, frame(p));
      setStage(frame(p).stage);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [mode]);

  const intro = (
    <div className="wrap reveal relative mx-auto max-w-3xl pt-20 text-center md:pt-28">
      <p className="eyebrow">04 · Transformação</p>
      <h2 className="display h-section mt-6">
        Do que você carrega ao que você pode <em>construir.</em>
      </h2>
      <p className="lead mx-auto mt-6 max-w-xl">
        Acompanhe o caminho de uma mensagem pelas cinco etapas do Método AEON, do primeiro fragmento até a obra.
      </p>
    </div>
  );

  if (mode === "scroll") {
    return (
      <section data-view="view_method" ref={section} aria-label="Do que você carrega ao que você pode construir" className="transform-story relative" style={{ height: "330vh" }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {ATMOS.map((c, i) => (
            <div key={c} aria-hidden className="absolute inset-0 transition-opacity duration-[1.2s]" style={{ background: c, opacity: stage === i ? 1 : 0 }} />
          ))}
          <div className="wrap relative grid h-full grid-cols-12 items-center gap-8 pt-16">
            <div className="col-span-4">
              <p className="eyebrow !text-deep">04 · Transformação</p>
              <h2 className="display mt-4 text-[clamp(1.7rem,1rem+1.4vw,2.35rem)] leading-[1.08]">
                Do que você carrega ao que você pode <em>construir.</em>
              </h2>
              <ol className="mt-7 space-y-1">
                {METHOD.map((m, i) => (
                  <li key={m.n} className={`transition-all duration-700 ${stage === i ? "opacity-100" : "opacity-70"}`}>
                    <p className="flex items-baseline gap-4">
                      <span className="w-6 text-[0.72rem] tracking-[0.16em] text-ink tabular-nums">{m.n}</span>
                      <span className={`display leading-none transition-all duration-700 ${stage === i ? "text-[2.3rem]" : "text-[1.25rem]"}`}>{m.name}</span>
                    </p>
                    <p
                      className={`ml-10 max-w-xs overflow-hidden text-[0.95rem] leading-relaxed text-muted transition-all duration-700 ${
                        stage === i ? "mt-2 mb-4 max-h-40 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      {CAPTIONS[i]}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                <a href="/metodo" className="link-line text-[0.72rem] tracking-[0.14em] text-ink uppercase">
                  Ver o Método na prática
                </a>
                <a href="/metodo#arquitetura" className="link-line text-[0.72rem] tracking-[0.14em] text-ink uppercase">
                  Arquitetura editorial
                </a>
              </div>
            </div>
            <div className="col-span-8 h-[min(80svh,700px)]">
              <Scene ref={stageRef} f={frame(0)} live />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Celular, tablet pequeno e movimento reduzido: sequência vertical de cenas.
  return (
    <section data-view="view_method" aria-label="Do que você carrega ao que você pode construir" className="relative overflow-hidden" style={{ background: `linear-gradient(180deg, ${ATMOS[0]}, ${ATMOS[2]} 55%, ${ATMOS[4]})` }}>
      {intro}
      <ol className="wrap relative mt-10 space-y-4 pb-8">
        {METHOD.map((m, i) => (
          <li key={m.n} className="reveal overflow-hidden" style={{ background: ATMOS[i] === ATMOS[0] ? "#f4f8fb" : ATMOS[i] }}>
            <div className="relative aspect-[16/10] w-full">
              <div className="absolute inset-x-[6%] inset-y-[6%]">
                <Scene f={frame(STILL[i])} />
              </div>
            </div>
            <div className="px-5 pt-1 pb-6 sm:px-8">
              <p className="text-[0.72rem] tracking-[0.2em] text-text uppercase">
                {m.n} · {m.element}
              </p>
              <p className="display mt-2 text-[1.75rem] leading-none">{m.name}</p>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-text">{CAPTIONS[i]}</p>
            </div>
          </li>
        ))}
      </ol>
      <MethodLinks />
    </section>
  );
}

function MethodLinks() {
  return (
    <div className="wrap flex flex-wrap gap-x-10 gap-y-4 pb-16 md:pb-20">
      <a href="/metodo" className="link-line text-sm tracking-[0.12em] text-ink uppercase">
        Ver o Método AEON na prática
      </a>
      <a href="/metodo#arquitetura" className="link-line text-sm tracking-[0.12em] text-ink uppercase">
        O que é arquitetura editorial
      </a>
    </div>
  );
}

/** Escreve o quadro direto nos elementos (usado na rolagem do computador). */
function paint(root: HTMLElement, f: Frame) {
  const frags = root.querySelectorAll<HTMLElement>("[data-frag]");
  frags.forEach((el, i) => {
    const s = f.frags[i];
    el.style.transform = fragTransform(s);
    el.style.opacity = String(s.o);
  });
  root.querySelectorAll<HTMLElement>("[data-theme]").forEach((el) => (el.style.opacity = String(f.theme)));
  setVar(root, "--center", f.center);
  setVar(root, "--pages", f.pages);
  setVar(root, "--book", f.book);
  setVar(root, "--turn", f.bookTurn);
  setVar(root, "--ripple", f.ripple);
  setVar(root, "--wave", f.wave);
}

const setVar = (el: HTMLElement, k: string, v: number) => el.style.setProperty(k, v.toFixed(4));
const fragTransform = (s: Frame["frags"][number]) =>
  `translate(calc(${s.x.toFixed(2)}cqw - 50%), calc(${s.y.toFixed(2)}cqh - 50%)) rotate(${s.r.toFixed(2)}deg) scale(${s.s.toFixed(3)})`;

type SceneProps = { f: Frame; live?: boolean; ref?: React.Ref<HTMLDivElement> };

function Scene({ f, live, ref }: SceneProps) {
  const vars = {
    "--center": f.center,
    "--pages": f.pages,
    "--book": f.book,
    "--turn": f.bookTurn,
    "--ripple": f.ripple,
    "--wave": f.wave,
  } as React.CSSProperties;
  return (
    <div ref={ref} aria-hidden className={`scene relative h-full w-full ${live ? "" : "scene-still"}`} style={vars}>
      {/* A onda da AEON atravessa a cena e se desenha com o caminho */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 600" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="wave-grad" x1="0" x2="1">
            <stop offset="0" stopColor="#8eaac4" />
            <stop offset="0.55" stopColor="#5989aa" />
            <stop offset="1" stopColor="#734221" />
          </linearGradient>
        </defs>
        <path
          className="scene-wave"
          d="M-20 330 C 120 200, 220 470, 360 330 S 600 190, 700 320 S 900 460, 1020 280"
          stroke="url(#wave-grad)"
          strokeWidth="1.6"
          pathLength={1}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Discernir: o centro da mensagem se acende */}
      <div className="scene-center absolute top-1/2 left-1/2" />
      <p className="scene-center-label accent absolute top-1/2 left-1/2 text-center text-[clamp(1rem,2.4cqw,1.6rem)] text-ink">
        a mensagem
        <span className="mt-1 block font-sans text-[0.6rem] tracking-[0.22em] text-muted uppercase not-italic">que Deus confiou</span>
      </p>

      {/* Organizar: nomes dos temas */}
      {THEMES.map((t, i) => (
        <p
          key={t}
          data-theme
          className="accent absolute top-[17%] -translate-x-1/2 text-[clamp(1.05rem,2.2cqw,1.6rem)] text-blue"
          style={{ left: `${[18, 50, 82][i]}%`, opacity: f.theme }}
        >
          {t}
        </p>
      ))}

      {/* Fragmentos */}
      {FRAGMENTS.map((fr, i) => (
        <span
          key={fr.t}
          data-frag
          className="scene-frag absolute top-0 left-0 whitespace-nowrap"
          style={{ transform: fragTransform(f.frags[i]), opacity: f.frags[i].o }}
        >
          {fr.t}
        </span>
      ))}

      {/* Estruturar: páginas e sumário */}
      <div className="scene-pages absolute top-1/2 left-1/2">
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className="scene-page" style={{ "--k": k } as React.CSSProperties} />
        ))}
        <div className="scene-page scene-page-top">
          <p className="text-[0.55rem] tracking-[0.2em] text-muted uppercase">Sumário</p>
          <ol className="serif mt-2 space-y-1 text-[clamp(0.62rem,1.1cqw,0.85rem)] leading-tight text-ink">
            <li>I. O deserto</li>
            <li className="toc-sub pl-2 text-muted">1. Quando a promessa demora</li>
            <li>II. O processo</li>
            <li className="toc-sub pl-2 text-muted">2. Raízes que ninguém vê</li>
            <li>III. A promessa</li>
            <li className="toc-sub pl-2 text-muted">3. Florescer no tempo certo</li>
          </ol>
        </div>
      </div>

      {/* Materializar: o livro em três dimensões */}
      <div className="scene-book absolute top-1/2 left-1/2">
        <div className="book3d">
          <div className="book3d-cover">
            <span className="text-[0.5rem] tracking-[0.3em] uppercase opacity-70">Uma obra</span>
            <span className="accent mt-auto text-[clamp(1.1rem,2.6cqw,1.9rem)] leading-[1.05]">A sua mensagem</span>
            <svg viewBox="0 0 120 20" className="mt-3 w-16 opacity-80" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M0 10 C 20 0, 30 20, 50 10 S 80 0, 120 10" />
            </svg>
          </div>
          <div className="book3d-spine" />
          <div className="book3d-pages" />
        </div>
      </div>

      {/* Propagar: a onda se expande */}
      <div className="scene-ripples absolute top-1/2 left-1/2">
        {[0, 1, 2].map((k) => (
          <span key={k} style={{ "--k": k } as React.CSSProperties} />
        ))}
      </div>
      {["Pessoas", "Lugares", "Gerações"].map((w, i) => (
        <p
          key={w}
          className="scene-reach accent absolute text-[clamp(1rem,2cqw,1.4rem)] text-brown"
          style={{ left: `${[16, 82, 50][i]}%`, top: `${[30, 34, 88][i]}%`, "--k": i } as React.CSSProperties}
        >
          {w}
        </p>
      ))}
    </div>
  );
}
