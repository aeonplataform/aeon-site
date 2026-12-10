-- AEON | Site institucional e comercial
-- Tabelas com prefixo site_ no mesmo projeto Supabase da AEON.
-- Não altera nenhuma tabela aeon_os_*; apenas lê aeon_os_members para autorização.

-- Papéis com acesso ao painel do site
create or replace function public.site_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.aeon_os_members where user_id = auth.uid() limit 1
$$;

create or replace function public.site_can_edit()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.site_role() in ('admin','marketing','editorial','comercial'), false)
$$;

create or replace function public.site_can_see_leads()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.site_role() in ('admin','comercial'), false)
$$;

revoke all on function public.site_role() from public, anon;
grant execute on function public.site_role() to authenticated;
grant execute on function public.site_can_edit() to authenticated, anon;
grant execute on function public.site_can_see_leads() to authenticated, anon;

create or replace function public.site_touch()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end $$;

-- Configurações gerais (linha única)
create table if not exists public.site_settings (
  id smallint primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Autoras
create table if not exists public.site_authors (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  bio text,
  photo_url text,
  instagram text,
  published boolean not null default true,
  sort integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Livros
create table if not exists public.site_books (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text,
  category text,
  synopsis text,
  cover_url text,
  gallery jsonb not null default '[]'::jsonb,
  purchase_url text,
  status text check (status in ('publicado','lancamento','desenvolvimento')),
  featured boolean not null default false,
  published boolean not null default false,
  release_date date,
  sort integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_book_authors (
  book_id uuid references public.site_books(id) on delete cascade,
  author_id uuid references public.site_authors(id) on delete cascade,
  primary key (book_id, author_id)
);

-- Histórias reais (depoimentos, vídeos, bastidores, lançamentos)
create table if not exists public.site_testimonials (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'depoimento' check (kind in ('depoimento','video','foto','bastidores','lancamento')),
  author_name text not null,
  author_role text,
  quote text,
  video_url text,
  image_url text,
  book_id uuid references public.site_books(id) on delete set null,
  published boolean not null default false,
  sort integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Projetos de coautoria (um por página comercial)
create table if not exists public.site_coauthorship_projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  is_current boolean not null default false,
  published boolean not null default false,
  registrations_open boolean not null default true,
  book_title text,
  hero_title text,
  hero_subtitle text,
  description text,
  theme text,
  purpose text,
  audience text,
  editorial_vision text,
  coauthor_count integer,
  launch_forecast text,
  schedule jsonb not null default '[]'::jsonb,       -- [{ "label": "", "date": "" }]
  included jsonb not null default '[]'::jsonb,       -- [{ "text": "", "confirmed": false }]
  show_investment boolean not null default false,
  price_full text,
  payment_terms text,
  installments text,
  spots text,
  registration_deadline text,
  payment_url text,
  contract_terms text,
  cover_url text,
  accent_color text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists site_coauthorship_one_current
  on public.site_coauthorship_projects (is_current) where is_current;

-- Leads
create table if not exists public.site_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  kind text not null check (kind in ('publicacao','mapeamento','coautoria','contato')),
  name text not null,
  email text not null,
  whatsapp text,
  instagram text,
  city_state text,
  answers jsonb not null default '{}'::jsonb,
  coauthorship_id uuid references public.site_coauthorship_projects(id) on delete set null,
  source_page text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  consent boolean not null,
  consent_text text not null,
  status text not null default 'novo' check (status in ('novo','em_atendimento','reuniao_agendada','proposta_enviada','negociacao','convertido','encerrado')),
  notes text,
  client_fingerprint text
);
create index if not exists site_leads_created on public.site_leads (created_at desc);
create index if not exists site_leads_kind on public.site_leads (kind, status);
create index if not exists site_leads_fp on public.site_leads (client_fingerprint, created_at);
create index if not exists site_leads_email on public.site_leads (email, created_at);
create index if not exists site_leads_coauth on public.site_leads (coauthorship_id);
create index if not exists site_testimonials_book on public.site_testimonials (book_id);
create index if not exists site_book_authors_author on public.site_book_authors (author_id);

-- Gatilhos de updated_at
do $$
declare t text;
begin
  foreach t in array array['site_settings','site_authors','site_books','site_testimonials','site_coauthorship_projects','site_leads'] loop
    execute format('drop trigger if exists %I_touch on public.%I', t, t);
    execute format('create trigger %I_touch before update on public.%I for each row execute function public.site_touch()', t, t);
  end loop;
end $$;

-- RLS
alter table public.site_settings enable row level security;
alter table public.site_authors enable row level security;
alter table public.site_books enable row level security;
alter table public.site_book_authors enable row level security;
alter table public.site_testimonials enable row level security;
alter table public.site_coauthorship_projects enable row level security;
alter table public.site_leads enable row level security;

-- Leitura pública apenas do que está publicado
create policy site_settings_read on public.site_settings for select using (true);
create policy site_authors_read on public.site_authors for select using (published or public.site_can_edit());
create policy site_books_read on public.site_books for select using (published or public.site_can_edit());
create policy site_book_authors_read on public.site_book_authors for select using (true);
create policy site_testimonials_read on public.site_testimonials for select using (published or public.site_can_edit());
create policy site_coauthorship_read on public.site_coauthorship_projects for select using (published or public.site_can_edit());

-- Escrita somente pela equipe autorizada
create policy site_settings_write on public.site_settings for all to authenticated using (public.site_can_edit()) with check (public.site_can_edit());
create policy site_authors_write on public.site_authors for all to authenticated using (public.site_can_edit()) with check (public.site_can_edit());
create policy site_books_write on public.site_books for all to authenticated using (public.site_can_edit()) with check (public.site_can_edit());
create policy site_book_authors_write on public.site_book_authors for all to authenticated using (public.site_can_edit()) with check (public.site_can_edit());
create policy site_testimonials_write on public.site_testimonials for all to authenticated using (public.site_can_edit()) with check (public.site_can_edit());
create policy site_coauthorship_write on public.site_coauthorship_projects for all to authenticated using (public.site_can_edit()) with check (public.site_can_edit());

-- Leads: ninguém insere direto. Leitura e atualização de status/observações só por admin e comercial.
create policy site_leads_read on public.site_leads for select to authenticated using (public.site_can_see_leads());
create policy site_leads_update on public.site_leads for update to authenticated using (public.site_can_see_leads()) with check (public.site_can_see_leads());
create policy site_leads_delete on public.site_leads for delete to authenticated using (public.site_role() = 'admin');
revoke all on public.site_leads from anon;
revoke insert, update on public.site_leads from authenticated;
grant select, delete on public.site_leads to authenticated;
grant update (status, notes) on public.site_leads to authenticated;

-- Envio de lead pelo site: função com validação e limite de envios
create or replace function public.site_submit_lead(payload jsonb)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_kind text := payload->>'kind';
  v_name text := btrim(coalesce(payload->>'name',''));
  v_email text := lower(btrim(coalesce(payload->>'email','')));
  v_fp text := left(coalesce(payload->>'client_fingerprint',''), 128);
  v_coauth uuid;
  v_id uuid;
begin
  if v_kind not in ('publicacao','mapeamento','coautoria','contato') then raise exception 'tipo invalido'; end if;
  if length(v_name) < 2 or length(v_name) > 160 then raise exception 'nome invalido'; end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(v_email) > 200 then raise exception 'email invalido'; end if;
  if coalesce((payload->>'consent')::boolean, false) is not true then raise exception 'consentimento obrigatorio'; end if;
  if length(payload::text) > 20000 then raise exception 'conteudo muito longo'; end if;

  if v_fp <> '' and (select count(*) from public.site_leads where client_fingerprint = v_fp and created_at > now() - interval '15 minutes') >= 5 then
    raise exception 'limite de envios';
  end if;
  if (select count(*) from public.site_leads where email = v_email and created_at > now() - interval '10 minutes') >= 3 then
    raise exception 'limite de envios';
  end if;

  if v_kind = 'coautoria' and nullif(payload->>'coauthorship_id','') is not null then
    select id into v_coauth from public.site_coauthorship_projects
      where id = (payload->>'coauthorship_id')::uuid and published;
  end if;

  insert into public.site_leads (kind, name, email, whatsapp, instagram, city_state, answers, coauthorship_id,
    source_page, referrer, utm_source, utm_medium, utm_campaign, utm_term, utm_content, consent, consent_text, client_fingerprint)
  values (v_kind, v_name, v_email,
    left(nullif(btrim(payload->>'whatsapp'),''), 40),
    left(nullif(btrim(payload->>'instagram'),''), 80),
    left(nullif(btrim(payload->>'city_state'),''), 120),
    coalesce(payload->'answers','{}'::jsonb), v_coauth,
    left(payload->>'source_page', 300), left(payload->>'referrer', 500),
    left(payload->>'utm_source', 200), left(payload->>'utm_medium', 200), left(payload->>'utm_campaign', 200),
    left(payload->>'utm_term', 200), left(payload->>'utm_content', 200),
    true, left(coalesce(payload->>'consent_text',''), 1000), nullif(v_fp,''))
  returning id into v_id;
  return v_id;
end $$;

revoke all on function public.site_submit_lead(jsonb) from public;
grant execute on function public.site_submit_lead(jsonb) to anon, authenticated;

-- Armazenamento público de imagens do site (capas, fotos)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-public', 'site-public', true, 10485760, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do nothing;

create policy site_public_insert on storage.objects for insert to authenticated with check (bucket_id = 'site-public' and public.site_can_edit());
create policy site_public_update on storage.objects for update to authenticated using (bucket_id = 'site-public' and public.site_can_edit());
create policy site_public_delete on storage.objects for delete to authenticated using (bucket_id = 'site-public' and public.site_can_edit());
