import type { Metadata } from "next";
import Image from "next/image";
import { CtaLink } from "@/components/flow/CtaLink";
import { PAGINA_INCLUI, PROJETOS, SITE_INCLUI, SOLUCOES_MAIORES, type Projeto } from "@/components/studio/dados";
import { Galeria } from "@/components/studio/Galeria";
import { Palco } from "@/components/studio/Palco";
import type { SolucaoSlug } from "@/lib/flows/studio";
import "./studio.css";

export const revalidate = 3600;

const DESCRICAO = "Sites, páginas de vendas, plataformas e identidades visuais que traduzem seu trabalho e comunicam seu valor. Da estratégia ao design, do texto à implementação.";

export const metadata: Metadata = {
  title: { absolute: "AEON Studio | Sites, páginas de vendas e plataformas" },
  description: DESCRICAO,
  alternates: { canonical: "/studio" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "AEON",
    url: "/studio",
    title: "AEON Studio | Uma presença digital à altura do que você entrega",
    description: DESCRICAO,
    images: [{ url: "/images/studio/og.jpg", width: 1200, height: 630, alt: "Projetos do AEON Studio em computador, tablet e celular" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/studio/og.jpg"] },
};

const orcamento = (s: SolucaoSlug) => `/studio/orcamento?solucao=${s}`;

export default function Studio() {
  return (
    <div className="studio">
      <section className="st-hero">
        <div className="wrap st-hero-grid">
          <div className="st-hero-texto">
            <p className="st-marca rise">AEON Studio</p>
            <h1 className="display rise rise-delay">
              Seu projeto merece uma presença digital <em>à altura do que você entrega.</em>
            </h1>
            <p className="st-hero-lead rise rise-delay">
              Desenvolvemos sites, páginas de vendas, plataformas e identidades visuais que traduzem seu trabalho, comunicam seu valor e
              facilitam a chegada de novas pessoas até você.
            </p>
            <div className="rise rise-delay-2">
              <CtaLink product="studio" place="hero" className="btn btn-primary">
                Quero desenvolver meu projeto
              </CtaLink>
            </div>
          </div>
          <Palco />
        </div>
        <p className="wrap st-hero-pe serif">Da estratégia ao design. Do texto à implementação.</p>
      </section>

      <section className="st-chegada paper">
        <div className="wrap st-chegada-grid">
          <div className="reveal">
            <h2 className="display h-section">
              A forma como você se apresenta também comunica o <em>valor</em> do seu trabalho.
            </h2>
            <p className="lead mt-7 max-w-xl">Uma pessoa pode conhecer seu Instagram, ouvir falar do seu trabalho ou receber uma indicação.</p>
            <p className="lead mt-4 max-w-xl">
              Mas, quando desejar entender melhor o que você oferece, precisa encontrar uma apresentação profissional, clara e confiável.
            </p>
            <p className="serif mt-8 text-[1.6rem] md:text-[2rem]">Nós desenvolvemos esse espaço para você.</p>
          </div>
          <figure className="st-conversa reveal">
            <ol>
              <li>Oi! Uma amiga me indicou o seu trabalho e fui olhar o seu Instagram.</li>
              <li>Gostei muito. Onde consigo entender melhor como funciona?</li>
              <li className="st-minha">
                <span className="st-cartao">
                  <Image src="/images/studio/tela-mentoria.webp" alt="Página da mentoria individual com Larissa Juliana" width={960} height={600} sizes="20rem" />
                  <span>
                    <strong>Mentoria Individual</strong>
                    <small>Larissa Juliana</small>
                  </span>
                </span>
                Está tudo explicado aqui.
              </li>
              <li>Era isso que eu precisava ver.</li>
            </ol>
            <figcaption>Conversa ilustrativa. A página enviada é um projeto real.</figcaption>
          </figure>
        </div>
      </section>

      <section className="st-galeria" aria-labelledby="st-criar">
        <div className="wrap st-galeria-topo reveal">
          <h2 id="st-criar" className="display h-section">
            O que podemos <em>criar.</em>
          </h2>
          <p>
            Cada projeto pede um espaço próprio. As telas marcadas como estudo conceitual foram desenhadas por nós para mostrar possibilidades e
            não representam clientes.
          </p>
        </div>
        <Galeria />
      </section>

      <section id="projetos" data-view="view_portfolio" aria-labelledby="st-projetos" className="st-portfolio">
        <div className="wrap reveal">
          <h2 id="st-projetos" className="display st-portfolio-titulo">
            Projetos que já ganharam <em>forma.</em>
          </h2>
        </div>
        <div className="st-projetos">
          {PROJETOS.map((p) => (
            <ProjetoBloco key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section id="ofertas" className="st-ofertas paper" aria-labelledby="st-estrutura">
        <div className="wrap">
          <h2 id="st-estrutura" className="display h-section reveal max-w-4xl">
            Escolha a estrutura que seu projeto <em>precisa.</em>
          </h2>

          <article className="st-oferta">
            <div className="st-rolo reveal" aria-hidden>
              <div>
                <Image src="/images/studio/pagina-inteira.webp" alt="" width={520} height={9000} sizes="(min-width: 1024px) 20rem, 60vw" />
              </div>
            </div>
            <div className="reveal">
              <h3 className="display h-card st-oferta-nome">Página de vendas</h3>
              <p className="st-preco">R$ 997</p>
              <p className="st-oferta-para">Ideal para apresentar uma mentoria, serviço, curso, evento ou oferta específica.</p>
              <Inclui itens={PAGINA_INCLUI} />
              <p className="st-prazo">
                <strong>Prazo estimado de sete dias úteis</strong>, contados após briefing completo, pagamento inicial e recebimento dos
                materiais.
              </p>
              <CtaLink product="studio" place="oferta_pagina" href={orcamento("pagina-de-vendas")} className="btn btn-primary">
                Quero minha página de vendas
              </CtaLink>
            </div>
          </article>

          <article className="st-oferta st-oferta--site">
            <div className="st-leque reveal" aria-hidden>
              {[4, 3, 2, 1].map((n) => (
                <Image key={n} src={`/images/studio/pagina-${n}.webp`} alt="" width={620} height={799} sizes="(min-width: 1024px) 18rem, 50vw" style={{ "--k": n - 1 } as React.CSSProperties} />
              ))}
            </div>
            <div className="reveal">
              <h3 className="display h-card st-oferta-nome">Site institucional</h3>
              <p className="st-preco">R$ 1.997</p>
              <p className="st-oferta-para">
                Ideal para empresas, organizações, igrejas, ministérios e profissionais que precisam apresentar seu trabalho de forma completa.
              </p>
              <Inclui itens={SITE_INCLUI} />
              <p className="st-prazo">
                <strong>Prazo estimado de quinze dias úteis</strong>, contados após briefing completo, pagamento inicial e recebimento dos
                materiais.
              </p>
              <CtaLink product="studio" place="oferta_site" href={orcamento("site-institucional")} className="btn btn-primary">
                Quero meu site institucional
              </CtaLink>
            </div>
          </article>

          <div className="st-condicoes reveal">
            <p>Os dois serviços incluem trinta dias de suporte para correção de problemas dentro do escopo entregue.</p>
            <p>Domínio, hospedagem, licenças, funcionalidades complexas e custos externos não estão inclusos nos valores anunciados.</p>
          </div>
        </div>
      </section>

      <section className="st-maiores" aria-labelledby="st-maiores-titulo">
        <div className="wrap">
          <h2 id="st-maiores-titulo" className="display h-section reveal max-w-4xl">
            Alguns projetos precisam de estruturas ainda <em>maiores.</em>
          </h2>
          <div className="st-lista reveal">
            {SOLUCOES_MAIORES.map((s, i) => (
              <details key={s.nome} name="st-solucao" open={i === 0}>
                <summary>
                  <h3 className="display">{s.nome}</h3>
                  <span className="st-apartir">
                    <small>A partir de</small> {s.preco}
                  </span>
                </summary>
                <div className="st-lista-corpo">
                  <div>
                    <p className="text-[1.1rem]">{s.texto}</p>
                    {s.possibilidades && (
                      <>
                        <p className="mt-6 font-semibold text-cream">Possibilidades</p>
                        <ul>
                          {s.possibilidades.map((x) => (
                            <li key={x}>{x}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                  <figure>
                    <Image src={s.img} alt={s.alt} width={1280} height={800} sizes="(min-width: 1024px) 34rem, 90vw" />
                    <figcaption>{s.legenda}</figcaption>
                  </figure>
                </div>
              </details>
            ))}
          </div>
          <div className="st-maiores-pe reveal">
            <p>
              As funcionalidades são exemplos do que é possível, e não a lista de um pacote fixo. Integrações avançadas, pagamentos, segurança,
              permissões, grandes volumes de dados e automações complexas são avaliados tecnicamente e orçados à parte.
            </p>
            <CtaLink product="studio" place="personalizadas" className="btn btn-light">
              Quero solicitar uma proposta personalizada
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="st-cuidado" aria-labelledby="st-cuidado-titulo">
        <div className="wrap">
          <div className="st-cuidado-topo reveal">
            <h2 id="st-cuidado-titulo" className="display h-section">
              Seu projeto pode continuar <em>evoluindo.</em>
            </h2>
            <p className="lead">Após a entrega, você pode contratar nosso acompanhamento digital.</p>
          </div>
          <div className="st-planos reveal">
            <article>
              <p className="st-horas" aria-hidden>
                1h
              </p>
              <div>
                <h3 className="display h-card">Cuidado Digital</h3>
                <p className="st-mensal">R$ 197 mensais</p>
                <p>Suporte, monitoramento básico e pequenas alterações, limitadas a uma hora mensal.</p>
              </div>
            </article>
            <article>
              <p className="st-horas" aria-hidden>
                3h
              </p>
              <div>
                <h3 className="display h-card">Evolução Digital</h3>
                <p className="st-mensal">R$ 497 mensais</p>
                <p>Suporte, atualizações, análise básica de desempenho e evolução de conteúdo, limitadas a três horas mensais.</p>
              </div>
            </article>
          </div>
          <p className="st-cuidado-nota reveal">
            Infraestrutura, licenças, horas excedentes e funcionalidades adicionais são orçadas separadamente. Plataformas personalizadas mais
            complexas recebem uma proposta própria de manutenção.
          </p>
        </div>
      </section>

      <section className="st-final">
        <Image src="/images/marca/ceu-mar.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="wrap reveal">
          <h2 className="display">
            Vamos desenvolver o espaço digital que seu projeto <em>precisa?</em>
          </h2>
          <p>Conte um pouco sobre o que deseja construir. Nossa equipe poderá orientar a solução mais adequada e apresentar os próximos passos.</p>
          <CtaLink product="studio" place="final" className="btn btn-light">
            Quero solicitar meu orçamento
          </CtaLink>
        </div>
      </section>
    </div>
  );
}

function Inclui({ itens }: { itens: string[] }) {
  return (
    <ul className="st-inclui" aria-label="O que está incluso">
      {itens.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

function ProjetoBloco({ p }: { p: Projeto }) {
  return (
    <article className={`st-projeto st-projeto--${p.id}`}>
      <div className="st-projeto-cena">
        <Image src={p.img} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 1024px) 62vw, 110vw" />
      </div>
      <div className="st-projeto-texto reveal">
        <p className="st-tipo">{p.tipo}</p>
        <h3 className="display">{p.nome}</h3>
        <p>{p.texto}</p>
        {p.aviso && <p className="st-aviso">{p.aviso}</p>}
        {p.links && (
          <p className="st-links">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} className="link-line" {...(l.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {l.label}
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}
