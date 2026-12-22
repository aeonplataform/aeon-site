import type { Metadata } from "next";
import { PageHero } from "@/components/site/ui";
import { getSettings } from "@/lib/data";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a AEON trata os dados pessoais recebidos pelo site, de acordo com a LGPD.",
  alternates: { canonical: "/privacidade" },
};

export default async function Privacidade() {
  const s = await getSettings();
  const controller = s.legal_name ? `${s.legal_name}${s.cnpj ? `, inscrita no CNPJ ${s.cnpj}` : ""}` : "AEON";
  const channel = s.email ? `pelo e-mail ${s.email}` : "pelos canais de atendimento informados no site";
  return (
    <>
      <PageHero label="LGPD" title="Política de Privacidade" />
      <section className="paper">
        <article className="wrap max-w-3xl space-y-10 py-16 text-muted md:py-24 [&_h2]:display [&_h2]:mb-4 [&_h2]:text-[1.67rem] [&_h2]:text-ink">
          <p className="text-sm">Última atualização: dezembro de 2026.</p>
          <div>
            <h2>1. Quem somos</h2>
            <p>
              Esta política explica como {controller} (&quot;AEON&quot;), controladora dos dados, trata as informações pessoais
              recebidas por meio deste site, em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018).
            </p>
          </div>
          <div>
            <h2>2. Quais dados coletamos</h2>
            <p>
              Coletamos apenas os dados que você informa nos formulários: nome, e-mail, WhatsApp, Instagram (opcional), cidade e
              estado (no formulário de coautoria), as respostas sobre o seu projeto editorial e, no Diagnóstico AEON, as cinco respostas
              e o resultado. Quando você preenche o cadastro do Diagnóstico, registramos que ele foi iniciado, mesmo que você não
              chegue ao fim. Também registramos a página de
              origem do envio, parâmetros de campanha (UTM), a data do envio e um identificador técnico cifrado usado para evitar
              envios abusivos. Se você enviar mais de um formulário, reunimos os envios no mesmo cadastro de atendimento,
              para não pedir as mesmas informações de novo.
            </p>
            <p className="mt-4">
              Nos formulários do AEON Presence, do AEON Growth, do AEON Studio e do 12 Vozes, coletamos também o que você contar
              sobre sua atuação, seus projetos, seus objetivos e a faixa de investimento considerada. No Presence, você pode enviar
              até três capturas de tela do seu perfil; pedimos que elas não mostrem informações privadas de outras pessoas. No 12
              Vozes, coletamos ainda idade, cidade e um pouco da sua história. Enquanto você responde, o rascunho fica somente no
              seu navegador e é apagado depois do envio ou ao fechar a aba.
            </p>
          </div>
          <div>
            <h2>3. Para que usamos</h2>
            <p>
              Usamos seus dados para responder ao seu contato, apresentar propostas e informações sobre o projeto de seu interesse
              e entender quais canais trazem visitantes até nós. A base legal é o seu consentimento, registrado no envio do
              formulário, e, quando houver negociação, os procedimentos preliminares relacionados a contrato.
            </p>
          </div>
          <div>
            <h2>4. Análise com inteligência artificial</h2>
            <p>
              As devolutivas do diagnóstico Presence e da análise Growth são geradas com apoio de inteligência artificial, a partir das
              respostas e das imagens que você enviar. WhatsApp e e-mail não são enviados para essa análise. É uma leitura
              inicial: nenhuma contratação, recusa ou seleção é decidida de forma automática, e você pode pedir que uma pessoa da equipe
              revise o resultado. As candidaturas do 12 Vozes são avaliadas pela equipe. A devolutiva só abre com um acesso individual,
              guardado no seu navegador por até 90 dias.
            </p>
          </div>
          <div>
            <h2>5. Compartilhamento</h2>
            <p>
              Não vendemos nem alugamos dados pessoais. Os dados ficam armazenados em provedores de infraestrutura contratados pela
              AEON (hospedagem, banco de dados e, nas análises citadas acima, inteligência artificial), que atuam como operadores e
              podem processar dados fora do Brasil. O acesso interno é
              restrito às pessoas da equipe responsáveis pelo atendimento.
            </p>
          </div>
          <div>
            <h2>6. Cookies e medição</h2>
            <p>
              O site usa cookies essenciais para funcionar. Ferramentas de medição e anúncios, como Google Analytics e Meta Pixel,
              só são carregadas se você aceitar no aviso de cookies. Você pode mudar essa escolha a qualquer momento pelo link
              &quot;Preferências de cookies&quot; no rodapé. Sem esse aceite, a AEON apenas conta, sem identificar ninguém, as
              páginas visitadas e os cliques nos botões de WhatsApp. Respostas dos formulários e diagnósticos, imagens, dados de fé, nome, e-mail e
              telefone nunca são enviados a plataformas de anúncio.
            </p>
          </div>
          <div>
            <h2>7. Por quanto tempo guardamos</h2>
            <p>
              Mantemos os dados pelo tempo necessário para o atendimento e para o relacionamento comercial, ou até que você peça a
              exclusão, salvo quando a lei exigir a guarda por mais tempo.
            </p>
          </div>
          <div>
            <h2>8. Seus direitos</h2>
            <p>
              Você pode pedir a confirmação do tratamento, o acesso, a correção, a portabilidade ou a exclusão dos seus dados, além
              de revogar o consentimento a qualquer momento. Para isso, fale conosco {channel}.
            </p>
          </div>
          <div>
            <h2>9. Segurança</h2>
            <p>
              Os dados trafegam com criptografia (HTTPS) e ficam em banco de dados com controle de acesso por usuário. Ainda assim,
              nenhum sistema é totalmente imune a riscos; caso ocorra um incidente relevante, comunicaremos as pessoas afetadas e a
              autoridade competente, conforme a lei.
            </p>
          </div>
        </article>
      </section>
    </>
  );
}
