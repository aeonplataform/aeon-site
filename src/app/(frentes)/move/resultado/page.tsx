import type { Metadata } from "next";
import Link from "next/link";
import { ContactButton } from "@/components/flow/ContactButton";
import { CtaLink } from "@/components/flow/CtaLink";
import { ResultPoller } from "@/components/flow/ResultPoller";
import { DIMENSION_LABEL, INVITE, LEVEL_LABEL, levelSteps, longDate, METHOD_NOTE, type Reading, readingOf, sourceNote } from "@/components/presence/reading";
import { Rings } from "@/components/presence/Rings";
import { isSample, sample, SAMPLES } from "@/components/presence/sample";
import { getSettings } from "@/lib/data";
import { type ProductResult, readResult } from "@/lib/result";
import { WA_PRODUCT, WA_SENT } from "@/lib/whatsapp-messages";
import "./resultado.css";

export const metadata: Metadata = {
  title: { absolute: "Minha devolutiva | AEON Move" },
  robots: { index: false, follow: false },
};

export default async function Resultado({ searchParams }: { searchParams: Promise<{ exemplo?: string }> }) {
  const { exemplo } = await searchParams;
  const demo = sample(exemplo);
  const [found, settings] = await Promise.all([demo ?? readResult("presence"), getSettings()]);
  const reading = found && readingOf(found);
  const talk = (label: string, className?: string) => (
    <ContactButton product="presence" number={settings.whatsapp} message={found ? WA_SENT.presence : WA_PRODUCT.presence} withTopic className={className}>
      {label}
    </ContactButton>
  );

  return (
    <div className="prr">
      {demo && <Demo current={exemplo} />}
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
          <p role="status">Seu diagnóstico já está salvo. A análise leva alguns instantes e aparece aqui sozinha. Se preferir, feche esta página e volte depois, neste mesmo aparelho.</p>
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
        <Devolutiva found={found} reading={reading} pdf={demo ? `/move/resultado/pdf?exemplo=${exemplo}` : "/move/resultado/pdf"} talk={talk("Quero conversar com um especialista", "btn btn-light")} />
      )}
    </div>
  );
}

function Notice({ title, waiting, children }: { title: React.ReactNode; waiting?: boolean; children: React.ReactNode }) {
  return (
    <section className="prr-notice wrap">
      <div>
        <p className="eyebrow">Diagnóstico AEON Move</p>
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

/** Barra da demonstração: troca de perfil fictício e mostra as respostas que geraram cada devolutiva. */
function Demo({ current }: { current?: string }) {
  const answers = isSample(current) ? Object.values(SAMPLES[current].respostas) : [];
  return (
    <aside className="prr-demo" aria-label="Demonstração">
      <div className="wrap">
        <p>Demonstração com pessoas e respostas fictícias. Não aparece no site oficial.</p>
        <nav aria-label="Perfis de exemplo">
          {Object.entries(SAMPLES).map(([k, p]) => (
            <Link key={k} href={`/move/resultado?exemplo=${k}`} aria-current={k === current ? "page" : undefined}>
              {p.rotulo}
            </Link>
          ))}
        </nav>
        {answers.length > 0 && (
          <details>
            <summary>Ver as respostas que geraram esta devolutiva</summary>
            <ul>
              {answers.flat().map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </aside>
  );
}

function Devolutiva({ found, reading, pdf, talk }: { found: ProductResult; reading: Reading; pdf: string; talk: React.ReactNode }) {
  return (
    <>
      <header className="prr-cover">
        <div className="wrap">
          <p className="prr-brand">AEON Move</p>
          <h1 className="display">
            {found.firstName}, este é o seu diagnóstico <em>estratégico.</em>
          </h1>
          <p>Uma nova perspectiva sobre sua presença digital.</p>
        </div>
      </header>

      <section className="prr-map wrap" aria-labelledby="percepcao">
        <div className="prr-map-text">
          <h2 id="percepcao" className="display">
            O que identificamos na sua comunicação
          </h2>
          <p className="prr-lead">{reading.percepcao}</p>
        </div>
        <div className="prr-map-fig">
          <Rings items={reading.dimensoes} />
        </div>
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
      </section>

      <section className="prr-strong" aria-labelledby="fortes">
        <div className="wrap">
          <h2 id="fortes">O que já fortalece você</h2>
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

      <section className="prr-focus" aria-labelledby="atencao">
        <div className="wrap">
          <div>
            <h2 id="atencao">Seu principal ponto de atenção</h2>
            <p className="display">{reading.gargalo.titulo}</p>
            <p>{reading.gargalo.texto}</p>
          </div>
          <div className="prr-first">
            <h3 className="serif">Por onde começar</h3>
            <p>{reading.recomendacao}</p>
          </div>
        </div>
      </section>

      <section className="prr-chances wrap" aria-labelledby="oportunidades">
        <h2 id="oportunidades" className="display">
          {["Uma oportunidade identificada", "Duas oportunidades identificadas", "Três oportunidades identificadas"][reading.oportunidades.length - 1]}
        </h2>
        <ul>
          {reading.oportunidades.map((o) => (
            <li key={o.titulo}>
              <h3>{o.titulo}</h3>
              <p>{o.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="prr-next" aria-labelledby="proximo">
        <div className="wrap">
          <div>
            <h2 id="proximo" className="display">
              Existe mais potencial <em>na sua mensagem.</em>
            </h2>
            <p>Nossa equipe poderá ajudar você a transformar {reading.oportunidades.length > 1 ? "essas oportunidades" : "essa oportunidade"} em uma estratégia personalizada.</p>
          </div>
          <div>
            <p>{INVITE[reading.caminho]}</p>
            <div className="prr-actions">
              {talk}
              <a href={pdf} download className="btn prr-save">
                Salvar em PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="prr-notes wrap">
        <h2>Como esta análise foi feita</h2>
        <div>
          <p>{METHOD_NOTE}</p>
          <p>
            {sourceNote(reading)} Preparada em {longDate(found.createdAt)}.
          </p>
        </div>
      </footer>
    </>
  );
}
