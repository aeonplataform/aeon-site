"use client";

import { useState } from "react";

/** Interface conceitual da AEON IA. A ferramenta ainda está em desenvolvimento e a tela diz isso. */
const TOOLS: { name: string; ask: [string, string]; out: [string, string][] }[] = [
  {
    name: "Transformar uma ideia em conteúdo",
    ask: ["Qual é a ideia?", "Descansar também é obedecer"],
    out: [["Ângulo", "O cansaço que a gente chama de compromisso"], ["Formato", "Carrossel de seis páginas"], ["Abertura", "Você descansa ou só para quando adoece?"]],
  },
  {
    name: "Criar um roteiro de Reels",
    ask: ["Sobre o que você quer falar?", "Limites dentro da família"],
    out: [["Gancho", "Dizer não também pode ser cuidado"], ["Desenvolvimento", "Uma cena do dia a dia e o que ela ensina"], ["Convite", "Envie para quem precisa ouvir isso"]],
  },
  {
    name: "Criar um carrossel",
    ask: ["Qual ensino você quer dividir?", "Três sinais de uma liderança cansada"],
    out: [["Capa", "Você lidera ou só sustenta?"], ["Páginas 2 a 5", "Um sinal por página, com exemplo"], ["Última página", "Uma pergunta para quem lê"]],
  },
  {
    name: "Desenvolver uma narrativa",
    ask: ["Que história você quer contar?", "O começo do meu trabalho"],
    out: [["Antes", "O que você ainda não sabia"], ["Virada", "O encontro que mudou a direção"], ["Hoje", "O que essa história oferece a quem ouve"]],
  },
  {
    name: "Reaproveitar uma ministração",
    ask: ["Cole a transcrição ou o esboço", "Mensagem de domingo, 38 minutos"],
    out: [["Frases centrais", "Cinco trechos que se sustentam sozinhos"], ["Desdobramentos", "Dois vídeos, um carrossel, uma legenda"], ["Cuidado", "Referências bíblicas para você conferir"]],
  },
  {
    name: "Planejar conteúdos",
    ask: ["Qual é o foco do mês?", "Apresentar minha mentoria"],
    out: [["Semana 1", "Contar por que ela existe"], ["Semanas 2 e 3", "Ensinar e responder dúvidas"], ["Semana 4", "Fazer o convite"]],
  },
  {
    name: "Desenvolver uma chamada para ação",
    ask: ["O que a pessoa deve fazer?", "Me chamar para uma conversa"],
    out: [["Direta", "Me chame e conte onde você está"], ["Suave", "Se fez sentido, a conversa continua por lá"], ["Pergunta", "O que falta para você começar?"]],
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
            Sua mensagem. Sua voz. Inteligência que ajuda <em>você a criar.</em>
          </h2>
          <p>
            Imagine ter uma ferramenta que conhece seu posicionamento, sua mensagem, seu público e sua forma de comunicar.
          </p>
          <p>
            A AEON IA será desenvolvida para auxiliar você na construção de roteiros, conteúdos, narrativas e novas ideias,
            respeitando a sua identidade.
          </p>
          <p>Não para substituir sua autenticidade, mas para ajudá-lo a dar forma ao que já carrega.</p>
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
