import Link from "next/link";
import { ContactButton } from "@/components/flow/ContactButton";
import { CtaLink } from "@/components/flow/CtaLink";
import { ResultPoller } from "@/components/flow/ResultPoller";
import { parseGrowthResult } from "@/lib/growth-result";
import type { ProductResult } from "@/lib/result";

const MESSAGE = "Olá! Enviei minha análise estratégica do AEON Growth e gostaria de conversar com a equipe.";

function NextSteps() {
  const steps = [
    "Nossa equipe lê suas respostas e avalia se o Growth combina com o seu momento.",
    "Havendo alinhamento, você recebe pelo WhatsApp um convite para a sessão estratégica.",
    "Se outro serviço da AEON fizer mais sentido, vamos dizer isso com transparência.",
  ];
  return (
    <ol className="gr-next">
      {steps.map((s, i) => (
        <li key={s}>
          <span className="gr-stair-n">{i + 1}</span>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}

/** Devolutiva do Growth em seus quatro estados: sem acesso, em análise, com a equipe e pronta. */
export function ResultView({ data, whatsapp }: { data: ProductResult | null; whatsapp: string }) {
  if (!data)
    return (
      <div className="wrap gr-res-in">
        <h1 className="display gr-h2">Não encontramos uma análise neste navegador.</h1>
        <p className="gr-res-lead">
          Por segurança, a devolutiva só abre no mesmo aparelho e navegador em que a análise foi enviada.
        </p>
        <div className="gr-res-actions">
          <CtaLink product="growth" place="resultado_sem_acesso" className="btn btn-primary gr-cta">
            Solicitar minha análise estratégica
          </CtaLink>
          <Link href="/growth" className="gr-link">
            Conhecer o Growth
          </Link>
        </div>
      </div>
    );

  const contact = (
    <ContactButton product="growth" number={whatsapp} message={MESSAGE} className="btn btn-primary gr-cta">
      Conversar com a equipe
    </ContactButton>
  );

  if (data.status === "processando")
    return (
      <div className="wrap gr-res-in" role="status">
        <h1 className="display gr-h2">{data.firstName}, recebemos sua análise.</h1>
        <p className="gr-res-lead">Estamos lendo suas respostas. Isso costuma levar menos de um minuto, e esta página se atualiza sozinha.</p>
        <div aria-hidden className="gr-pulse" />
        <ResultPoller product="growth" />
      </div>
    );

  const r = data.status === "pronta" ? parseGrowthResult(data.result) : null;
  if (!r)
    return (
      <div className="wrap gr-res-in">
        <h1 className="display gr-h2">{data.firstName}, recebemos sua análise.</h1>
        <p className="gr-res-lead">
          Suas respostas estão guardadas e serão lidas por uma pessoa da nossa equipe. Obrigada por contar um pouco do que você carrega e
          do que deseja construir.
        </p>
        <NextSteps />
        <div className="gr-res-actions">
          {contact}
          <Link href="/growth" className="gr-link">
            Voltar ao Growth
          </Link>
        </div>
      </div>
    );

  const date = new Date(data.createdAt).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });
  return (
    <article className="wrap gr-res-in">
      <p className="gr-res-meta">Análise inicial de {date}</p>
      <h1 className="display gr-h2">
        {data.firstName}, este é o ponto <em>de onde você parte.</em>
      </h1>
      <div className="gr-doc">
        <section className="gr-doc-now">
          <h2>Seu momento atual</h2>
          <p>{r.momento}</p>
        </section>
        <section>
          <h2>Principal desafio</h2>
          <p>{r.desafio}</p>
        </section>
        <section className="gr-doc-paths">
          <h2>Possibilidades de expansão</h2>
          <ul>
            {r.possibilidades.map((p) => (
              <li key={p.titulo}>
                <strong>{p.titulo}</strong>
                <p>{p.texto}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="gr-doc-first">
          <h2>Por onde sugerimos começar</h2>
          <strong>{r.prioridade.titulo}</strong>
          <p>{r.prioridade.texto}</p>
        </section>
        <section>
          <h2>Próximo passo</h2>
          <p>{r.proximo_passo}</p>
          <div className="gr-res-actions">{contact}</div>
        </section>
        <p className="gr-doc-foot">
          Esta é uma leitura inicial, feita com apoio de inteligência artificial a partir das suas respostas. Nossa equipe ainda vai
          analisar o seu momento e entra em contato quando houver alinhamento.
        </p>
      </div>
    </article>
  );
}
