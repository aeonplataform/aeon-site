# Manual do painel da AEON

Endereço: **aeonplataform.com.br/admin**. Entre com a mesma conta do AEON OS. Se esquecer a senha, use "Esqueci minha senha" na tela de login.

Quem acessa: contas com perfil admin, comercial, marketing ou editorial no AEON OS. A central de leads aparece só para admin e comercial. Para liberar alguém, atribua o perfil no AEON OS (gestao.aeonplataform.com.br).

As alterações aparecem no site em até um minuto.

## Leads

- Lista todos os envios dos formulários de Publique conosco, Coautoria e Contato.
- Filtre por tipo, status, origem (utm_source) ou busque por nome, e-mail ou WhatsApp.
- Clique no nome para ver as respostas, abrir o WhatsApp da pessoa, mudar o status e registrar observações internas.
- Status: Novo lead, Em atendimento, Reunião agendada, Proposta enviada, Negociação, Convertido, Encerrado.
- "Exportar CSV" baixa a lista com os filtros aplicados (abre no Excel e no Google Planilhas).
- Se alguém pedir a exclusão dos dados, abra o lead e use "Excluir este lead" (somente admin).

### Links de campanha

Acrescente parâmetros UTM aos links para saber de onde vêm os leads. Exemplo para um story:

`aeonplataform.com.br/coautoria?utm_source=instagram&utm_medium=stories&utm_campaign=coautoria2027`

## Livros

- "Nova obra": título, autoras, categoria, status (publicado, próximo lançamento, em desenvolvimento), sinopse, capa, fotos extras, link de compra.
- "Publicado no site" controla se a obra aparece. "Destaque na página inicial" coloca a obra na galeria da home (até 4).
- Capa ideal: vertical, proporção 4:5.

## Autoras

Cadastre a autora antes de vinculá-la a uma obra. A biografia aparece na página do livro.

## Histórias reais

Depoimentos escritos, vídeos (link do YouTube, Vimeo ou arquivo), fotos, bastidores e lançamentos. A seção só aparece na home quando houver ao menos um registro publicado. Publique apenas com autorização da autora.

## Coautoria

- Cada projeto tem sua página própria: aeonplataform.com.br/coautoria/ENDERECO.
- O projeto marcado como "atual" também aparece em aeonplataform.com.br/coautoria e no destaque da home.
- Campos vazios não aparecem no site.
- "O que está incluído": só os itens marcados como "Confirmado" são exibidos.
- "Investimento": enquanto "Exibir condições comerciais" estiver desmarcado, a página mostra apenas a chamada para manifestação de interesse.
- "Inscrições abertas" liga ou desliga o formulário.
- Para um novo projeto, clique em "Novo projeto", preencha, marque como publicado e, se for o principal, como atual.

## Configurações

- WhatsApp oficial (só números, com 55 e DDD) e as três mensagens automáticas (site, publicação, coautoria).
- Instagram, e-mail, razão social e CNPJ (aparecem no rodapé e na Política de Privacidade).
- Texto e foto da fundadora, foto da primeira dobra da home.
- Perguntas frequentes.
- SEO: título, descrição e imagem de compartilhamento.
- IDs do Google Analytics 4 e do Meta Pixel. Eles só carregam para quem aceitar os cookies.

## Página de links da bio (/links)

- Endereço para a bio do Instagram: `aeonplataform.com.br/links`. Quem chega pelo app do Instagram é identificado como origem Instagram sem precisar de UTM. Para anúncios, use `?utm_source=instagram&utm_medium=paid&utm_campaign=<nome>`.
- Administração: AEON OS, menu Links da Bio (tabelas `site_bio_links` e `site_bio_page`). Mudanças aparecem em até 1 minuto. Campanhas entram e saem sozinhas pelas datas.
- Tipos: WhatsApp (abre a conversa direto, sem formulário), Destaque com foto (card grande) e Caminho (lista numerada).
- Medição: `page_view` e `link_click` (com o identificador do link) em `site_events`. Os destinos internos recebem `utm_medium=bio` e `utm_content=<link>`, então diagnósticos, projetos e contatos que nascem dali chegam ao CRM com essa origem. Nenhum dado pessoal vai para os eventos.
- A prévia do painel usa `/links/previa`, que só pode ser aberta dentro do AEON OS e não registra visitas.
