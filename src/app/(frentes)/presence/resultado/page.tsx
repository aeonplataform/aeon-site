import type { Metadata } from "next";
import { ContactButton } from "@/components/flow/ContactButton";
import { CtaLink } from "@/components/flow/CtaLink";
import { ResultPoller } from "@/components/flow/ResultPoller";
import { DIMENSION_LABEL, INITIAL_NOTE, LEVEL_LABEL, levelSteps, longDate, PATH_LABEL, type Reading, readingOf } from "@/components/presence/reading";
import { Rings } from "@/components/presence/Rings";
import { sample } from "@/components/presence/sample";
import { getSettings } from "@/lib/data";
import { type ProductResult, readResult } from "@/lib/result";
import "./resultado.css";

export const metadata: Metadata = {
  title: { absolute: "Minha devolutiva | AEON Presence" },
  robots: { index: false, follow: false },
};

const TALK = "Olá! Fiz o diagnóstico de presença digital da AEON e quero conversar com um especialista.";

export default async function Resultado({ searchParams }: { searchParams: Promise<{ exemplo?: string }> }) {
  const { exemplo } = await searchParams;
  const demo = sample(exemplo);
  const [found, settings] = await Promise.all([demo ?? readResult("presence"), getSettings()]);
  const reading = found && readingOf(found);
  const talk = (label: string, className?: string) => (
    <ContactButton product="presence" number={settings.whatsapp} message={TALK} className={className}>
      {label}
    </ContactButton>
  );

  return (
    <div className="prr">
      {demo && <p className="prr-demo">Demonstração com pessoa e respostas inventadas. Não aparece no site oficial.</p>}
      {!found ? (
        <Notice title={<>Não encontramos uma devolutiva <em>neste aparelho.</em></>}>
          <p>Por segurança, ela só abre no navegador em que o diagnóstico foi feito. Se você já respondeu, abra este endereço no mesmo aparelho ou fale com a nossa equipe.</p>
          <div className="prr-actions">
            <CtaLink product="presence" place="sem_devolutiva" className="btn btn-primary">
              Fazer meu diagnóstico
            </CtaLink>
            {talk("Falar com a equipe", "btn btn-ghost")}
          </div>
        </Notice>
      ) : found.status === "processando" ? (
        <Notice waiting title={<>{found.firstName}, estamos lendo <em>o que você contou.</em></>}>
          <p role="status">Seu diagnóstico já está salvo. A análise leva alguns minutos e aparece aqui sozinha. Se preferir, feche esta página e volte depois, neste mesmo aparelho.</p>
          {!demo && <ResultPoller product="presence" />}
        </Notice>
      ) : !reading ? (
        <Notice title={<>{found.firstName}, recebemos <em>seu diagnóstico.</em></>}>
          <p>Suas respostas estão salvas. A leitura do seu momento será feita pela nossa equipe, com atenção ao que você escreveu, e entraremos em contato pelo WhatsApp ou e-mail que você informou.</p>
          <p>Preferimos não mostrar um resultado automático agora a mostrar algo que não represente você.</p>
          <div className="prr-actions">{talk("Quero conversar com um especialista")}</div>
          <p className="prr-small">Recebido em {longDate(found.createdAt)}.</p>
        </Notice>
      ) : (
        <Devolutiva found={found} reading={reading} pdf={demo ? "/presence/resultado/pdf?exemplo=pronta" : "/presence/resultado/pdf"} talk={talk("Quero conversar com um especialista", "btn btn-light")} />
      )}
    </div>
  );
}

function Notice({ title, waiting, children }: { title: React.ReactNode; waiting?: boolean; children: React.ReactNode }) {
  return (
    <section className="prr-notice wrap">
      <div>
        <p className="eyebrow">Diagnóstico AEON Presence</p>
        <h1 className="display">{title}</h1>
        {children}
      </div>
      <div aria-hidden className={`prr-ripple ${waiting ? "is-waiting" : ""}`}>
        <i />
        <i />
        <i />
        <span className="serif">sua mensagem</span>
      </div>
    </section>
  );
}

function Devolutiva({ found, reading, pdf, talk }: { found: ProductResult; reading: Reading; pdf: string; talk: React.ReactNode }) {
  return (
    <>
      <header className="prr-head wrap">
        <p className="eyebrow">Diagnóstico AEON Presence, {longDate(found.createdAt)}</p>
        <h1 className="display">
          {found.firstName}, este é o <em>seu momento.</em>
        </h1>
        <p className="prr-lead">{reading.resumo}</p>
      </header>

      <section className="prr-map wrap" aria-labelledby="dimensoes">
        <div className="prr-map-fig">
          <Rings items={reading.dimensoes} />
        </div>
        <div>
          <h2 id="dimensoes" className="display">
            Seis dimensões da sua presença
          </h2>
          <dl>
            {reading.dimensoes.map((d) => (
              <div key={d.id} className={`prr-dim is-${d.nivel}`}>
                <dt>
                  {DIMENSION_LABEL[d.id].name}
                  <span className="prr-level">
                    <svg aria-hidden viewBox="0 0 44 6">
                      {[0, 1, 2].map((n) => (
                        <rect key={n} x={n * 15} width="13" height="6" className={n < levelSteps(d.nivel) ? "is-on" : ""} />
                      ))}
                    </svg>
                    {LEVEL_LABEL[d.nivel]}
                  </span>
                </dt>
                <dd>{d.leitura}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="prr-strong" aria-labelledby="fortes">
        <div className="wrap">
          <h2 id="fortes">O que já sustenta você</h2>
          <ul>
            {reading.fortes.map((f) => (
              <li key={f.titulo}>
                <h3 className="serif">{f.titulo}</h3>
                <p>{f.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="prr-two wrap">
        <List id="gargalos" title="O que está segurando" items={reading.gargalos} />
        <List id="oportunidades" title="O que pode se desenvolver" items={reading.oportunidades} />
      </section>

      <section className="prr-dir" aria-labelledby="direcionamento">
        <div className="wrap">
          <h2 id="direcionamento" className="display">
            Por onde <em>começar</em>
          </h2>
          <p>{reading.direcionamento}</p>
        </div>
      </section>

      <section className="prr-next" aria-labelledby="proximo">
        <div className="wrap">
          <div>
            <h2 id="proximo" className="display">
              Existe um próximo passo que podemos <em>construir juntos.</em>
            </h2>
            <p>Nossa equipe recebeu seu diagnóstico e poderá entrar em contato para aprofundar a análise do seu perfil e apresentar o acompanhamento mais adequado.</p>
            <div className="prr-actions">
              {talk}
              <a href={pdf} download className="btn prr-save">
                Salvar meu diagnóstico
              </a>
            </div>
          </div>
          <div className="prr-path">
            <p>Nossa recomendação</p>
            <h3 className="serif">{PATH_LABEL[reading.recomendacao.caminho]}</h3>
            <p>{reading.recomendacao.texto}</p>
          </div>
        </div>
      </section>

      <footer className="prr-notes wrap">
        <div>
          <h2>Como esta análise foi feita</h2>
          <p>{INITIAL_NOTE}</p>
          <p>Fontes usadas: {found.sources.join(", ").toLowerCase()}.</p>
        </div>
        {reading.confirmar.length > 0 && (
          <div>
            <h2>O que a nossa equipe ainda precisa confirmar</h2>
            <ul>
              {reading.confirmar.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        )}
      </footer>
    </>
  );
}

function List({ id, title, items }: { id: string; title: string; items: Reading["gargalos"] }) {
  return (
    <div className={`prr-list is-${id}`}>
      <h2 className="display">{title}</h2>
      <ul>
        {items.map((i) => (
          <li key={i.titulo}>
            <h3>{i.titulo}</h3>
            <p>{i.texto}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
