import type { Metadata } from "next";
import Image from "next/image";
import { ContactButton } from "@/components/flow/ContactButton";
import { CtaLink } from "@/components/flow/CtaLink";
import {
  ACOMPANHAMENTO,
  COMPLEMENTARES,
  DIFERENCIAIS,
  METODOLOGIA,
  OFERTAS_COM_VALOR,
  OFERTAS_SOB_PROPOSTA,
  PROJETOS,
  PUBLICOS,
  type Oferta,
} from "@/components/studio/dados";
import { Vitrine } from "@/components/studio/Vitrine";
import { getSettings } from "@/lib/data";
import "./studio.css";

export const revalidate = 60;

const DESCRICAO = "Criamos sites, páginas de vendas e plataformas personalizadas para transformar suas ideias em experiências digitais que comunicam, conectam e geram novas oportunidades.";

export const metadata: Metadata = {
  title: { absolute: "AEON Studio | Sites, páginas de vendas e plataformas" },
  description: DESCRICAO,
  alternates: { canonical: "/studio" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "AEON",
    url: "/studio",
    title: "AEON Studio | Sua visão merece ganhar forma",
    description: DESCRICAO,
    images: [{ url: "/images/studio/og.jpg", width: 1200, height: 630, alt: "Projetos da AEON Studio em monitor, notebook e celular" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/studio/og.jpg"] },
};

const MENSAGEM = "Olá! Conheci a AEON Studio pelo site e gostaria de conversar sobre um projeto.";

export default async function Studio() {
  const { whatsapp } = await getSettings();
  return (
    <div className="studio">
      <section className="st-hero">
        <picture className="st-hero-cena">
          <source media="(min-width: 900px)" srcSet="/images/studio/abertura.webp" width={2400} height={1350} />
          <img
            src="/images/studio/abertura-celular.webp"
            alt="Site da AEON em um monitor, página da Mentoria Individual de Larissa Juliana em um notebook e Amigas na Sala em um celular"
            width={1200}
            height={1080}
            fetchPriority="high"
          />
        </picture>
        <div className="wrap st-hero-texto">
          <p className="st-marca rise">
            <strong>AEON Studio</strong>
            Desenvolvimento criativo e soluções digitais.
          </p>
          <h1 className="display rise rise-delay">
            Sua visão merece <em>ganhar forma.</em>
          </h1>
          <p className="st-hero-lead rise rise-delay">
            Criamos sites, páginas de vendas e plataformas personalizadas para transformar suas ideias em experiências digitais que comunicam,
            conectam e geram novas oportunidades.
          </p>
          <div className="st-botoes rise rise-delay-2">
            <CtaLink product="studio" place="hero" className="btn btn-primary">
              Quero desenvolver meu projeto
            </CtaLink>
            <a href="#solucoes" className="btn btn-ghost">
              Conheça nossas soluções
            </a>
          </div>
        </div>
      </section>

      <section id="projetos" data-view="view_portfolio" aria-labelledby="st-projetos">
        <div className="wrap st-projetos-topo reveal">
          <h2 id="st-projetos" className="display h-section">
            Projetos que já ganharam <em>forma.</em>
          </h2>
          <p>Da estratégia ao desenvolvimento, construímos soluções alinhadas à identidade e aos objetivos do seu projeto.</p>
        </div>
        {PROJETOS.map((p) => (
          <article key={p.id} className={`st-projeto st-projeto--${p.id}`}>
            <div className="st-projeto-cena">
              <Image src={p.img} alt={p.alt} width={1800} height={1350} sizes="(min-width: 900px) 66vw, 100vw" />
            </div>
            <div className="st-projeto-texto reveal">
              <p className="st-tipo">Projeto real. {p.tipo}</p>
              <h3 className="display">{p.nome}</h3>
              <p>{p.texto}</p>
              {p.link && (
                <a href={p.link.href} className="link-line" {...(p.link.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {p.link.label}
                </a>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="st-valor paper">
        <div className="wrap">
          <h2 className="display h-section reveal">
            O valor do que você faz precisa ser <em>percebido.</em>
          </h2>
          <div className="reveal">
            <p className="lead">
              Talvez você já tenha uma mensagem, um negócio, um ministério ou um projeto incrível, mas ainda não tenha uma estrutura digital que
              traduza tudo aquilo que está construindo.
            </p>
            <p className="lead">
              Uma comunicação confusa, uma página improvisada ou a ausência de uma presença digital profissional podem fazer com que grandes
              oportunidades sejam perdidas.
            </p>
            <p className="serif">Nós ajudamos você a construir uma experiência digital à altura da sua visão.</p>
          </div>
        </div>
      </section>

      <section id="solucoes" className="st-criar" aria-labelledby="st-criar">
        <div className="wrap st-criar-topo reveal">
          <h2 id="st-criar" className="display h-section">
            O que podemos criar <em>para você.</em>
          </h2>
          <div>
            <p className="lead">
              Da sua primeira página de vendas ao desenvolvimento de uma plataforma personalizada, construímos soluções digitais para diferentes
              projetos e momentos de expansão.
            </p>
            <p className="st-conceito">Imagens desta seção: exemplos conceituais de desenvolvimento.</p>
          </div>
        </div>
        <Vitrine />
      </section>

      <section id="ofertas" className="st-ofertas" aria-labelledby="st-ofertas">
        <div className="wrap">
          <div className="st-ofertas-topo reveal">
            <h2 id="st-ofertas" className="display h-section">
              O próximo passo da sua presença digital começa <em>aqui.</em>
            </h2>
            <p className="lead">Escolha a solução que faz sentido para o momento do seu projeto.</p>
          </div>
          <div className="st-precos">
            {OFERTAS_COM_VALOR.map((o) => (
              <article key={o.interesse} className="st-preco reveal">
                <h3 className="display">{o.nome}</h3>
                <p className="st-para">{o.para}</p>
                <p className="st-valor-entrada">
                  <span>A PARTIR DE</span> <strong>R$&nbsp;{o.valor}</strong>
                </p>
                <Itens o={o} />
                <CtaLink product="studio" place={`oferta_${o.interesse}`} interest={o.interesse} className="btn btn-light">
                  {o.botao}
                </CtaLink>
              </article>
            ))}
          </div>
          <div className="st-propostas">
            {OFERTAS_SOB_PROPOSTA.map((o) => (
              <article key={o.interesse} className="reveal">
                <h3 className="display">{o.nome}</h3>
                <p className="st-para">{o.para}</p>
                <Itens o={o} />
                <p className="st-sob-proposta">Investimento sob proposta.</p>
                <CtaLink product="studio" place={`oferta_${o.interesse}`} interest={o.interesse} className="btn btn-primary">
                  {o.botao}
                </CtaLink>
              </article>
            ))}
          </div>
          <p className="st-condicoes reveal">
            Os investimentos são personalizados de acordo com a complexidade, as funcionalidades e os objetivos de cada projeto. Domínio, hospedagem,
            ferramentas externas e funcionalidades adicionais serão considerados na proposta, quando necessários.
          </p>
          <ContactButton product="studio" place="ofertas_whatsapp" number={whatsapp} message={MENSAGEM} className="st-conversar">
            Prefere conversar antes? Fale com a nossa equipe pelo WhatsApp
          </ContactButton>
        </div>
      </section>

      <section className="st-publico" aria-labelledby="st-publico">
        <div className="wrap reveal">
          <h2 id="st-publico">Para quem desenvolvemos</h2>
          <ul className="display">
            {PUBLICOS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="st-diferenciais" aria-labelledby="st-diferenciais">
        <div className="wrap">
          <h2 id="st-diferenciais" className="display h-section reveal">
            Não entregamos apenas uma página. <em>Construímos uma experiência digital.</em>
          </h2>
          <ul>
            {DIFERENCIAIS.map((d) => (
              <li key={d.nome} className="reveal">
                <h3 className="display">{d.nome}</h3>
                <p>{d.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="st-metodo paper" aria-labelledby="st-metodo">
        <div className="wrap">
          <h2 id="st-metodo" className="display h-section reveal">
            Da sua ideia à <em>experiência digital.</em>
          </h2>
          <ol className="reveal">
            {METODOLOGIA.map((m, i) => (
              <li key={m.nome}>
                <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display">{m.nome}</h3>
                <p>{m.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="st-evoluir" aria-labelledby="st-evoluir">
        <div className="wrap st-evoluir-grade">
          <div className="reveal">
            <h2 id="st-evoluir" className="display">
              Tudo o que seu projeto precisa para continuar <em>evoluindo.</em>
            </h2>
            <p className="mt-6">Além do desenvolvimento inicial, podemos oferecer:</p>
            <ul className="st-complementares">
              {COMPLEMENTARES.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p>Esses serviços poderão ser contratados individualmente ou como complementos do projeto principal.</p>
          </div>
          <div className="st-continuo reveal">
            <h2 className="display">
              Seu projeto não precisa parar <em>na entrega.</em>
            </h2>
            <p>
              Através do nosso acompanhamento contínuo, você pode contar com a AEON para realizar atualizações, melhorias, ajustes técnicos e
              implementar novas funcionalidades conforme seu projeto evolui.
            </p>
            <ul>
              {ACOMPANHAMENTO.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <CtaLink product="studio" place="acompanhamento" interest="acompanhamento" className="btn btn-light">
              Conhecer o acompanhamento
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="st-final">
        <div className="wrap reveal">
          <h2 className="display">
            O que você deseja <em>construir?</em>
          </h2>
          <div>
            <p>
              Talvez esteja na hora de dar forma àquela ideia, profissionalizar sua presença digital ou desenvolver a estrutura que seu projeto
              precisa para crescer.
            </p>
            <p>Conte com a nossa equipe para transformar sua visão em uma experiência digital.</p>
            <div className="st-botoes">
              <CtaLink product="studio" place="final" className="btn btn-light">
                Quero iniciar meu projeto
              </CtaLink>
              <ContactButton product="studio" place="final_whatsapp" number={whatsapp} message={MENSAGEM} className="btn btn-ghost-light">
                Conversar pelo WhatsApp
              </ContactButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Itens({ o }: { o: Oferta }) {
  return (
    <div className="st-itens">
      <h4>{o.titulo}</h4>
      <ul>
        {o.itens.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
