# AEON | Site institucional e comercial

Next.js (App Router) + TypeScript + Tailwind CSS 4 + Supabase, hospedado na Vercel.

## Estrutura

```
src/app/(site)/         páginas públicas: /, /sobre, /ecossistema, /livros, /livros/[slug],
                        /publique, /coautoria, /coautoria/[slug], /contato, /privacidade
src/app/admin/          painel protegido: login, leads, livros, autoras, histórias, coautoria, configurações
src/components/site/    componentes do site (cabeçalho, rodapé, WhatsApp, consentimento, seções)
src/components/forms/   formulários de publicação, coautoria e contato
src/components/admin/   componentes do painel (formulários, upload de imagens, listas editáveis)
src/lib/                dados (data.ts), textos fixos (content.ts), ações do servidor, Supabase, rastreamento
src/proxy.ts            renova a sessão e barra /admin sem login
supabase/migrations/    banco (tabelas site_*, RLS, função de envio de leads, bucket site-public) e conteúdo inicial
```

## Segurança

- Só a chave publicável do Supabase vai para o navegador. Nenhuma chave de serviço é usada.
- Todas as tabelas `site_*` têm RLS. O público lê apenas conteúdo publicado.
- Leads não podem ser lidos nem inseridos diretamente: o site envia por `site_submit_lead()`, que valida, exige consentimento e limita envios repetidos.
- Leitura e status de leads: perfis `admin` e `comercial` do AEON OS (`aeon_os_members`). Conteúdo: `admin`, `comercial`, `marketing` e `editorial`.
- Antispam: campo invisível, tempo mínimo de preenchimento, limite por e-mail e por identificador cifrado (IP + navegador + `LEAD_SALT`).
- Google Analytics e Meta Pixel só carregam após aceite no banner de cookies.

## Variáveis de ambiente

Veja `.env.example`. Na Vercel, cadastre as mesmas variáveis em Production e Preview.

## Desenvolvimento

```
npm install
cp .env.example .env.local   # preencha a chave publicável
npm run dev
```

Sem as variáveis do Supabase, o site abre com o conteúdo inicial embutido e os formulários informam que o envio não está ativo.

## Banco

Aplique, nesta ordem, `supabase/migrations/20261210_site_aeon.sql` e `20261210_site_seed.sql`.

## Eventos de conversão

`whatsapp_click`, `lead_publicacao`, `lead_coautoria`, `lead_contato`, `book_interest`, `payment_click`.
Enviados ao GA4 (`gtag`) e ao Meta Pixel (`Contact`, `Lead`, `ViewContent`, `InitiateCheckout`) quando configurados e autorizados.

Manual de uso do painel: `docs/GERENCIAMENTO.md`.
