import Image from "next/image";
import { METHOD } from "@/lib/content";

/**
 * O Método AEON na prática: o que acontece em cada etapa, o resultado buscado e um exemplo
 * ilustrativo do tipo de material produzido. Os exemplos são fictícios e sinalizados como tal.
 */

const PRACTICE: { result: string; examples: string[]; artifact: React.ReactNode }[] = [
  {
    result: "Clareza sobre a mensagem central, sua origem, seu propósito e quem ela pode servir.",
    examples: ["Mapeamento da mensagem", "Escuta guiada", "Leitura dos materiais existentes"],
    artifact: <MessageMapDoc />,
  },
  {
    result: "Os temas que sempre voltam ficam visíveis, e o conteúdo disperso ganha agrupamento e direção.",
    examples: ["Identificação de temas recorrentes", "Organização de conteúdos"],
    artifact: <ThemesDoc />,
  },
  {
    result: "Uma obra com arquitetura: cada parte e cada capítulo têm motivo para existir e conduzem o leitor.",
    examples: ["Arquitetura editorial", "Sumário estratégico", "Estruturação de capítulos", "Jornada do leitor"],
    artifact: <SummaryDoc />,
  },
  {
    result: "A mensagem vira obra, com texto, identidade visual e acabamento à altura do que ela carrega.",
    examples: ["Desenvolvimento textual", "Identidade visual", "Produção editorial"],
    artifact: <MaterializeDoc />,
  },
  {
    result: "A obra encontra o seu público e abre caminho para novos desdobramentos da mensagem.",
    examples: ["Estratégia de posicionamento", "Desdobramentos da obra"],
    artifact: <PositioningDoc />,
  },
];

export function MethodPractice() {
  return (
    <div className="space-y-28 md:space-y-40">
      {METHOD.map((m, i) => {
        const p = PRACTICE[i];
        return (
          <article key={m.n} id={m.name.toLowerCase()} className="grid scroll-mt-24 gap-12 lg:grid-cols-12 lg:items-center">
            <div className={`reveal lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
              <p className="text-xs tracking-[0.24em] text-blue uppercase">
                {m.n} · {m.element} · {m.meaning}
              </p>
              <h3 className="display mt-4 text-[2.6rem] leading-none md:text-[3.6rem]">{m.name}</h3>
              <p className="accent mt-4 text-[1.45rem] leading-snug text-blue">{m.lead}</p>
              <p className="mt-6 text-muted">{m.text}</p>
              <p className="mt-8 text-xs font-semibold tracking-[0.16em] text-ink uppercase">Na prática</p>
              <ul className="mt-3 space-y-2">
                {p.examples.map((e) => (
                  <li key={e} className="flex gap-3 text-ink">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: m.tone }} />
                    {e}
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-l-2 pl-5" style={{ borderColor: m.tone }}>
                <p className="text-xs font-semibold tracking-[0.16em] text-ink uppercase">O resultado que buscamos</p>
                <p className="serif mt-2 text-[1.2rem] leading-snug text-ink">{p.result}</p>
              </div>
            </div>
            <div className={`reveal lg:col-span-6 ${i % 2 ? "lg:order-1" : "lg:col-start-7"}`}>
              <div className="relative overflow-hidden px-5 py-12 sm:px-10 md:py-16" style={{ backgroundColor: m.tone }}>
                <Image src={m.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-90" />
                <div className="relative">
                  <span className="absolute -top-3 left-5 z-10 bg-ink px-3 py-1 text-[0.62rem] tracking-[0.18em] text-cream uppercase">
                    Exemplo ilustrativo
                  </span>
                  {p.artifact}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function DocShell({ title, children, tilt = 0 }: { title: string; children: React.ReactNode; tilt?: number }) {
  return (
    <div className="doc p-7 md:p-10" style={{ transform: `rotate(${tilt}deg)` }}>
      <p className="eyebrow text-[0.62rem] text-muted">{title}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function MessageMapDoc() {
  const nodes = [
    ["Origem", "Um tempo de espera vivido como deserto"],
    ["Propósito", "Fortalecer quem está esperando uma promessa"],
    ["Para quem", "Mulheres em tempos de transição"],
    ["Tom", "Pastoral, próximo e honesto"],
  ];
  return (
    <DocShell title="Mapa da mensagem" tilt={-1}>
      <div className="sm:hidden">
        <div className="rounded-full px-4 py-5 text-center text-cream" style={{ background: "#5989aa" }}>
          <p className="text-[0.6rem] tracking-[0.16em] uppercase opacity-80">Mensagem central</p>
          <p className="serif mt-1 text-[1.05rem] leading-tight">Deus trabalha no tempo da espera</p>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-4 text-[0.78rem] leading-snug">
          {nodes.map(([k, v]) => (
            <div key={k}>
              <dt className="font-semibold tracking-[0.12em] text-ink uppercase">{k}</dt>
              <dd className="text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="relative mx-auto hidden aspect-square max-w-[340px] items-center justify-center sm:flex">
        <div aria-hidden className="absolute inset-[12%] rounded-full border border-dashed border-pale" />
        <div className="relative z-10 w-[46%] rounded-full bg-sky px-3 py-6 text-center text-cream" style={{ background: "#5989aa" }}>
          <p className="text-[0.6rem] tracking-[0.16em] uppercase opacity-80">Mensagem central</p>
          <p className="serif mt-1 text-[1.05rem] leading-tight">Deus trabalha no tempo da espera</p>
        </div>
        {nodes.map(([k, v], i) => (
          <div
            key={k}
            className="absolute w-[44%] text-[0.78rem] leading-snug"
            style={{ ...[{ top: 0, left: 0 }, { top: 0, right: 0, textAlign: "right" }, { bottom: 0, left: 0 }, { bottom: 0, right: 0, textAlign: "right" }][i] } as React.CSSProperties}
          >
            <p className="font-semibold tracking-[0.12em] text-ink uppercase">{k}</p>
            <p className="text-muted">{v}</p>
          </div>
        ))}
      </div>
    </DocShell>
  );
}

function ThemesDoc() {
  const groups = [
    { theme: "Espera", items: ["Ministração em um retiro", "Esboço sobre Abraão", "Anotações de um caderno pessoal"] },
    { theme: "Identidade", items: ["Estudo sobre Gideão", "Áudio de uma live"] },
    { theme: "Recomeço", items: ["Testemunho pessoal", "Pregação de culto de mulheres"] },
  ];
  return (
    <DocShell title="Temas recorrentes e organização de conteúdos" tilt={1}>
      <div className="grid gap-5 sm:grid-cols-3">
        {groups.map((g, i) => (
          <div key={g.theme}>
            <p className="display text-[1.3rem]" style={{ color: ["#5989aa", "#254b64", "#734221"][i] }}>
              {g.theme}
            </p>
            <ul className="mt-3 space-y-2">
              {g.items.map((x) => (
                <li key={x} className="border border-line bg-white px-3 py-2 text-[0.8rem] text-text">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[0.78rem] text-muted">Materiais reunidos, lidos e agrupados pelos temas que mais se repetem.</p>
    </DocShell>
  );
}

function SummaryDoc() {
  const parts = [
    { part: "Parte I · O deserto", chapters: ["1. Quando a promessa demora", "2. O que a espera revela"], purpose: "Acolher" },
    { part: "Parte II · O processo", chapters: ["3. Raízes que ninguém vê", "4. A voz no silêncio"], purpose: "Confrontar com graça" },
    { part: "Parte III · A promessa", chapters: ["5. Florescer no tempo certo", "6. Uma vida que testemunha"], purpose: "Enviar" },
  ];
  return (
    <DocShell title="Sumário estratégico e jornada do leitor" tilt={-0.6}>
      <ol className="space-y-5">
        {parts.map((p) => (
          <li key={p.part} className="flex flex-col-reverse items-start gap-2 border-b sm:grid sm:grid-cols-[1fr_auto] sm:gap-4 border-line pb-4">
            <div>
              <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-ink uppercase">{p.part}</p>
              <ul className="serif mt-2 space-y-1 text-[1rem] text-text">
                {p.chapters.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <p className="self-start bg-mist px-2.5 py-1 text-[0.68rem] tracking-[0.1em] text-ink uppercase">{p.purpose}</p>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex items-center gap-3 text-[0.75rem] text-muted">
        <span>Leitora chega cansada</span>
        <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-pale via-blue to-brown" />
        <span>sai fortalecida e enviada</span>
      </div>
    </DocShell>
  );
}

function MaterializeDoc() {
  return (
    <DocShell title="Desenvolvimento textual, identidade visual e produção" tilt={0.8}>
      <div className="grid gap-6 sm:grid-cols-[1.2fr_1fr]">
        <div className="border border-line bg-white p-4">
          <p className="serif text-[0.95rem] leading-relaxed text-text">
            Existem estações em que Deus parece calado. <mark className="bg-sand/60 px-0.5">Mas o silêncio não é ausência</mark>, é o
            lugar onde as raízes descem.
          </p>
          <p className="mt-3 border-l-2 border-brown pl-3 text-[0.72rem] text-brown">
            Nota editorial: abrir o capítulo com a cena do caderno, antes da reflexão.
          </p>
        </div>
        <div>
          <div className="flex gap-1.5">
            {["#5989aa", "#8eaac4", "#e1ccb3", "#734221"].map((c) => (
              <span key={c} className="h-10 flex-1" style={{ background: c }} />
            ))}
          </div>
          <p className="accent mt-3 text-[1.6rem] leading-none text-ink">Aa</p>
          <p className="mt-1 text-[0.72rem] text-muted">Paleta e tipografia da capa</p>
          <ul className="mt-4 space-y-1 text-[0.75rem] text-text">
            {["Revisão", "Projeto gráfico e capa", "Diagramação", "Prova e ajustes", "Preparação para publicação"].map((x) => (
              <li key={x} className="flex items-center gap-2">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brown" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DocShell>
  );
}

function PositioningDoc() {
  const rows = [
    ["Mensagem", "Deus trabalha no tempo da espera"],
    ["Para quem", "Mulheres em tempos de transição"],
    ["Onde ela chega", "Comunidade, encontros, redes e lançamento"],
    ["O que pode nascer depois", "Encontro presencial, série de conteúdos, estudo em grupo"],
  ];
  return (
    <DocShell title="Estratégia de posicionamento" tilt={-0.8}>
      <dl className="divide-y divide-line">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]">
            <dt className="text-[0.7rem] font-semibold tracking-[0.14em] text-ink uppercase">{k}</dt>
            <dd className="serif text-[1rem] text-text">{v}</dd>
          </div>
        ))}
      </dl>
    </DocShell>
  );
}
