"use client";

import { useState } from "react";

/** Interface conceitual da AEON IA. A ferramenta ainda está em desenvolvimento e a tela diz isso. */
const TOOLS: { name: string; ask: [string, string]; out: [string, string][] }[] = [
  {
    name: "Conteúdo",
    ask: ["Qual é a ideia?", "Explicar como é o primeiro atendimento"],
    out: [["Ângulo", "O que a pessoa imagina e o que acontece de verdade"], ["Formato", "Carrossel de seis páginas"], ["Abertura", "Você sabe o que esperar da primeira conversa?"]],
  },
  {
    name: "Roteiro",
    ask: ["Sobre o que você quer falar?", "Limites dentro da família"],
    out: [["Gancho", "Dizer não também pode ser cuidado"], ["Desenvolvimento", "Uma cena do dia a dia e o que ela ensina"], ["Convite", "Envie para quem precisa ouvir isso"]],
  },
  {
    name: "Carrossel",
    ask: ["Qual ensino você quer dividir?", "Três sinais de uma liderança cansada"],
    out: [["Capa", "Você lidera ou só sustenta?"], ["Páginas 2 a 5", "Um sinal por página, com exemplo"], ["Última página", "Uma pergunta para quem lê"]],
  },
  {
    name: "Narrativa",
    ask: ["Que história você quer contar?", "O começo do meu trabalho"],
    out: [["Antes", "O que você ainda não sabia"], ["Virada", "O encontro que mudou a direção"], ["Hoje", "O que essa história oferece a quem ouve"]],
  },
];

export function AiPreview() {
  const [i, setI] = useState(0);
  const t = TOOLS[i];
  return (
    <section className="pr-ai" aria-labelledby="presence-ia">
      <div className="wrap pr-ai-grid">
        <div className="reveal pr-ai-copy">
          <p className="pr-dev">AEON IA, ferramenta em desenvolvimento</p>
          <h2 id="presence-ia" className="display h-section">
            Uma inteligência que conhece a sua forma de <em>comunicar.</em>
          </h2>
          <p>
            A AEON IA está sendo desenvolvida para ajudar nossos clientes a criar conteúdos, roteiros, carrosséis e narrativas a
            partir do seu próprio posicionamento, da sua mensagem e dos interesses do seu público.
          </p>
          <p>
            Uma ferramenta personalizada para trazer mais clareza, criatividade e agilidade à produção de conteúdo, como parte do
            ecossistema que sustenta o acompanhamento do AEON Move.
          </p>
        </div>
        <div className="reveal pr-ai-stage">
          <div className="pr-ai-window">
            <p className="pr-ai-bar">
              <b>O que você quer desenvolver?</b>
              <span>Demonstração conceitual</span>
            </p>
            <div className="pr-ai-tools" role="group" aria-label="Opções da demonstração">
              {TOOLS.map((x, n) => (
                <button key={x.name} type="button" aria-pressed={n === i} onClick={() => setI(n)}>
                  {x.name}
                </button>
              ))}
            </div>
            <div className="pr-ai-work" aria-live="polite" key={t.name}>
              <div className="pr-ai-ask">
                <small>{t.ask[0]}</small>
                <p>{t.ask[1]}</p>
              </div>
              <dl>
                {t.out.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <p className="pr-ai-foot">Tela ilustrativa com exemplos escritos pela AEON. A ferramenta ainda não está disponível para uso.</p>
        </div>
      </div>
    </section>
  );
}
