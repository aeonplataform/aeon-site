-- Página de links da bio do Instagram (/links), administrada no AEON OS (Links da Bio).
-- Só acrescenta: duas tabelas novas, uma coluna opcional em site_events, a função de indicadores
-- e a nova versão de site_track (mesmo corpo de 20261211_site_crm_link.sql + link_click e utm_content).

-- 1. Links da página
create table if not exists public.site_bio_links (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,39}$'),
  kind text not null default 'caminho' check (kind in ('whatsapp','destaque','caminho')),
  eyebrow text,
  title text not null check (length(title) between 2 and 160),
  subtitle text check (length(subtitle) <= 400),
  cta_label text check (length(cta_label) <= 60),
  href text check (href is null or href ~ '^(/|https://)'),
  wa_message text check (length(wa_message) <= 500),
  image_url text check (image_url is null or image_url ~ '^(/|https://)'),
  image_alt text,
  image_focus text not null default '50% 50%',
  sort int not null default 100,
  active boolean not null default true,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at is null or starts_at is null or ends_at > starts_at)
);
create index if not exists site_bio_links_sort on public.site_bio_links (sort, created_at);
alter table public.site_bio_links enable row level security;
create policy site_bio_links_read on public.site_bio_links for select
  using ((active and (starts_at is null or starts_at <= now()) and (ends_at is null or ends_at > now())) or public.site_can_edit());
create policy site_bio_links_write on public.site_bio_links for all to authenticated
  using (public.site_can_edit()) with check (public.site_can_edit());

-- 2. Textos e galeria da página (uma linha só)
create table if not exists public.site_bio_page (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_bio_page enable row level security;
create policy site_bio_page_read on public.site_bio_page for select using (true);
create policy site_bio_page_write on public.site_bio_page for all to authenticated
  using (public.site_can_edit()) with check (public.site_can_edit());

create or replace function public.site_bio_touch() returns trigger language plpgsql set search_path = public as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists site_bio_links_touch on public.site_bio_links;
create trigger site_bio_links_touch before update on public.site_bio_links for each row execute function public.site_bio_touch();
drop trigger if exists site_bio_page_touch on public.site_bio_page;
create trigger site_bio_page_touch before update on public.site_bio_page for each row execute function public.site_bio_touch();

-- 3. Conteúdo inicial (textos aprovados pela Larissa em 11/12/2026). Não sobrescreve o que já existir.
insert into public.site_bio_page (id, data) values (1, jsonb_build_object(
  'signature', 'Aquilo que atravessa o tempo.',
  'tagline', 'O que vem do alto pede forma.',
  'intro', 'Um ecossistema para transformar mensagens em projetos, livros e legados.',
  'paths_title', 'Outros caminhos',
  'gallery_title', 'Mensagens que encontraram forma',
  'closing', 'Toda mensagem carrega um potencial de eternidade.',
  'gallery', jsonb_build_array(
    jsonb_build_object('src','/images/livros/despertar-obra.webp','alt','Livro Despertar da Noiva, de Larissa Juliana Borges'),
    jsonb_build_object('src','/images/autoras/andressa-rabello-leitura.webp','alt','Andressa Rabello lendo'),
    jsonb_build_object('src','/images/livros/forte-obra.webp','alt','Livro Forte diante das afrontas, de Priscila Gonzaga'),
    jsonb_build_object('src','/images/autoras/zetty-solidade.webp','alt','Zetty Solidade com o livro Do meu jeito ou do Dele?'),
    jsonb_build_object('src','/images/livros/rainha-obra.webp','alt','Livro Rainha Ovelha'),
    jsonb_build_object('src','/images/autoras/regina-vilela.webp','alt','Regina Vilela com o livro Organizar por Dentro'),
    jsonb_build_object('src','/images/livros/avesso-obra.webp','alt','Livro O Avesso Perfeito, de Suallen Calábria'),
    jsonb_build_object('src','/images/autoras/priscila-gonzaga.webp','alt','Priscila Gonzaga com o livro Forte diante das afrontas'),
    jsonb_build_object('src','/images/livros/do-meu-jeito-obra.webp','alt','Livro Do meu jeito ou do Dele?, de Zetty Solidade'),
    jsonb_build_object('src','/images/livros/corrida-obra.webp','alt','Livro Corrida da Vida, de Andressa Rabello')
  )
)) on conflict (id) do nothing;

insert into public.site_bio_links (slug, kind, eyebrow, title, subtitle, cta_label, href, wa_message, image_url, image_alt, image_focus, sort) values
  ('whatsapp', 'whatsapp', null, 'Converse com nossa equipe', 'Atendimento direto pelo WhatsApp.', null, null,
   'Olá! Vim pelo Instagram da AEON e gostaria de conversar com a equipe.', null, null, '50% 50%', 10),
  ('diagnostico', 'destaque', 'Diagnóstico AEON', 'Você carrega uma mensagem, mas ainda não sabe como dar forma a ela?',
   'Descubra em qual estágio você está e conheça os próximos passos para materializar sua mensagem.',
   'Faça seu Diagnóstico AEON', '/diagnostico', null, '/images/links/diagnostico.webp',
   'Caderno AEON com as palavras Discernir, Organizar, Materializar, envelopes e caneta sobre a mesa', '50% 50%', 20),
  ('conheca-a-aeon', 'caminho', null, 'Conheça a AEON', 'Nossa visão, essência, metodologia e ecossistema.', null, '/', null, null, null, '50% 50%', 30),
  ('publique-seu-livro', 'caminho', null, 'Publique seu livro', 'Da arquitetura da mensagem à materialização da sua obra.', null, '/ecossistema#editora', null, null, null, '50% 50%', 40),
  ('consultoria', 'caminho', null, 'Consultoria estratégica', 'Clareza, posicionamento, estruturação e desenvolvimento de projetos.', null, '/ecossistema#consultoria', null, null, null, '50% 50%', 50),
  ('apresente-seu-projeto', 'caminho', null, 'Apresente seu projeto', 'Conte-nos o que você deseja construir. Queremos conhecer sua mensagem.', null, '/publique#formulario', null, null, null, '50% 50%', 60),
  ('obras', 'caminho', null, 'Conheça nossas obras', 'Descubra mensagens que já encontraram forma através da AEON.', null, '/livros', null,
   '/images/livros/do-meu-jeito-obra.webp', 'Livro Do meu jeito ou do Dele?', '50% 50%', 70)
on conflict (slug) do nothing;

-- 4. Qual link levou a visita (utm_content), sem dado pessoal
alter table public.site_events add column if not exists utm_content text;
create index if not exists site_events_path_at on public.site_events (path, created_at desc);

-- 5. site_track: corpo igual ao de 20261211_site_crm_link.sql, com link_click e utm_content.
create or replace function public.site_track(payload jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_name text := payload->>'name';
  v_ref_table text := payload->>'ref_table';
  v_ref uuid;
  v_deal uuid;
  v_section text := left(regexp_replace(coalesce(payload->>'section',''), '[^a-z0-9_\-]', '', 'g'), 60);
  v_path text := left(split_part(split_part(coalesce(payload->>'path',''), '?', 1), '#', 1), 200);
  v_o jsonb := coalesce(payload->'origin', '{}'::jsonb);
begin
  if length(payload::text) > 3000 then return; end if;
  if v_name not in ('page_view','view_method','view_ecosystem','view_portfolio','view_book','whatsapp_click',
                    'diagnostic_start','diagnostic_complete','project_form_start','project_form_submit','lead_created',
                    'link_click') then
    return;
  end if;
  if (select count(*) from public.site_events where created_at > now() - interval '1 minute') > 1500 then return; end if;

  insert into public.site_events (name, section, path, channel, utm_source, utm_medium, utm_campaign, utm_content, session)
  values (v_name, nullif(v_section,''), nullif(v_path,''),
    public.site_channel(v_o->>'utm_source', v_o->>'utm_medium', v_o->>'utm_campaign', v_o->>'referrer'),
    left(v_o->>'utm_source',200), left(v_o->>'utm_medium',200), left(v_o->>'utm_campaign',200),
    left(nullif(regexp_replace(coalesce(v_o->>'utm_content',''), '[^a-zA-Z0-9_\-]', '', 'g'),''),80),
    left(nullif(regexp_replace(coalesce(payload->>'session',''), '[^a-zA-Z0-9\-]', '', 'g'),''), 40));

  if v_name = 'whatsapp_click' and v_ref_table in ('site_leads','editorial_diagnostics')
     and coalesce(payload->>'ref_id','') ~ '^[0-9a-f\-]{36}$' then
    v_ref := (payload->>'ref_id')::uuid;
    if v_ref_table = 'editorial_diagnostics' then
      select d.id into v_deal from public.aeon_os_deals d join public.editorial_diagnostics x on x.id = d.diagnostic_id
       where x.id = v_ref and x.created_at > now() - interval '2 hours' limit 1;
    else
      select e.deal_id into v_deal from public.aeon_os_lead_events e join public.site_leads l on l.id = e.ref_id
       where e.ref_table = 'site_leads' and l.id = v_ref and l.created_at > now() - interval '2 hours' limit 1;
    end if;
    if v_deal is not null and not exists (select 1 from public.aeon_os_lead_events
        where deal_id = v_deal and kind = 'whatsapp_click' and created_at > now() - interval '10 minutes') then
      insert into public.aeon_os_lead_events (deal_id, kind, title, page, payload, created_by)
      values (v_deal, 'whatsapp_click', 'Clicou para falar no WhatsApp (conversa ainda não confirmada)', nullif(v_path,''),
              jsonb_build_object('section', v_section), null);
      update public.aeon_os_deals set last_activity_at = now() where id = v_deal;
    end if;
  end if;
end $$;
revoke all on function public.site_track(jsonb) from public;
grant execute on function public.site_track(jsonb) to anon, authenticated;

-- 6. Indicadores da página de links para o painel (só contagens; nenhum dado pessoal).
--    Visita da bio = evento com utm_medium 'bio' (a página marca os destinos) ou feito na própria /links.
create or replace function public.site_bio_stats(p_from timestamptz, p_to timestamptz default now())
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  r jsonb;
begin
  if not exists (select 1 from public.aeon_os_members m where m.user_id = auth.uid()
                 and m.role = any (array['admin','comercial','marketing'])) then
    raise exception 'sem permissao';
  end if;
  with ev as (
    select * from public.site_events where created_at >= p_from and created_at < p_to
  ), bio as (
    select * from ev where path = '/links' or lower(coalesce(utm_medium,'')) = 'bio'
      or utm_content in (select slug from public.site_bio_links)
  )
  select jsonb_build_object(
    'views', (select count(*) from ev where name = 'page_view' and path = '/links'),
    'visitors', (select count(distinct session) from ev where name = 'page_view' and path = '/links' and session is not null),
    'clicks', (select count(*) from ev where name = 'link_click' and path = '/links'),
    'whatsapp', (select count(*) from ev where name = 'whatsapp_click' and path = '/links'),
    'diagnostic_start', (select count(*) from bio where name = 'diagnostic_start'),
    'diagnostic_complete', (select count(*) from bio where name = 'diagnostic_complete'),
    'project_submit', (select count(*) from bio where name = 'project_form_submit'),
    'leads', (select count(*) from bio where name = 'lead_created'),
    'deals', (select count(*) from public.aeon_os_deals d
              where d.created_at >= p_from and d.created_at < p_to
                and (lower(coalesce(d.utm_first->>'utm_medium','')) = 'bio' or lower(coalesce(d.utm_last->>'utm_medium','')) = 'bio'
                     or coalesce(d.entry_page,'') = '/links'
                     or d.utm_last->>'utm_content' in (select slug from public.site_bio_links))),
    'by_link', coalesce((select jsonb_object_agg(section, n) from (
        select section, count(*) n from ev where name = 'link_click' and path = '/links' and section is not null group by section) x), '{}'::jsonb),
    'conversions_by_link', coalesce((select jsonb_object_agg(utm_content, n) from (
        select utm_content, count(*) n from bio where utm_content is not null
          and name in ('diagnostic_complete','project_form_submit','lead_created') group by utm_content) x), '{}'::jsonb),
    'by_channel', coalesce((select jsonb_object_agg(coalesce(channel,'Direto'), n) from (
        select channel, count(*) n from ev where name = 'page_view' and path = '/links' group by channel) x), '{}'::jsonb),
    'daily', coalesce((select jsonb_agg(jsonb_build_object('day', d, 'views', v, 'clicks', c) order by d) from (
        select date_trunc('day', created_at at time zone 'America/Sao_Paulo')::date d,
               count(*) filter (where name = 'page_view') v, count(*) filter (where name = 'link_click') c
          from ev where path = '/links' group by 1) x), '[]'::jsonb)
  ) into r;
  return r;
end $$;
revoke all on function public.site_bio_stats(timestamptz, timestamptz) from public, anon;
grant execute on function public.site_bio_stats(timestamptz, timestamptz) to authenticated;
