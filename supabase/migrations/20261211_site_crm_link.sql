-- Liga a captação do site e do Diagnóstico AEON ao CRM existente (aeon_os_deals).
-- Só acrescenta: nenhuma coluna, linha ou política existente é alterada ou apagada.

-- 1. Campos de origem e atividade no negócio (todos opcionais)
alter table public.aeon_os_deals
  add column if not exists instagram text,
  add column if not exists origem_recente text,
  add column if not exists utm_first jsonb,
  add column if not exists utm_last jsonb,
  add column if not exists entry_page text,
  add column if not exists diagnostic_status text,
  add column if not exists last_activity_at timestamptz;

create or replace function public.site_phone_key(p text) returns text
language sql immutable set search_path = public as $$
  select case when length(regexp_replace(coalesce(p,''), '\D', '', 'g')) >= 10
              then right(regexp_replace(p, '\D', '', 'g'), 10) end
$$;

create index if not exists aeon_os_deals_email_key on public.aeon_os_deals (lower(email)) where email <> '';
create index if not exists aeon_os_deals_phone_key on public.aeon_os_deals (public.site_phone_key(phone)) where phone <> '';

-- 2. Linha do tempo do lead (ações identificadas)
create table if not exists public.aeon_os_lead_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  deal_id uuid not null references public.aeon_os_deals(id) on delete cascade,
  kind text not null,
  title text not null default '',
  channel text,
  page text,
  ref_table text,
  ref_id uuid,
  payload jsonb not null default '{}'::jsonb,
  created_by uuid default auth.uid()
);
create index if not exists aeon_os_lead_events_deal on public.aeon_os_lead_events (deal_id, created_at desc);
alter table public.aeon_os_lead_events enable row level security;
create policy lead_events_team_read on public.aeon_os_lead_events for select to authenticated
  using (exists (select 1 from public.aeon_os_members m where m.user_id = (select auth.uid()) and m.role = any (array['admin','comercial'])));
create policy lead_events_team_insert on public.aeon_os_lead_events for insert to authenticated
  with check (exists (select 1 from public.aeon_os_members m where m.user_id = (select auth.uid()) and m.role = any (array['admin','comercial'])));
create policy lead_events_admin_delete on public.aeon_os_lead_events for delete to authenticated
  using (exists (select 1 from public.aeon_os_members m where m.user_id = (select auth.uid()) and m.role = 'admin'));

-- 3. Eventos anônimos de navegação (sem dado pessoal; contagens para a Inteligência Comercial)
create table if not exists public.site_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  section text,
  path text,
  channel text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  session text
);
create index if not exists site_events_name_at on public.site_events (name, created_at desc);
alter table public.site_events enable row level security;
create policy site_events_team_read on public.site_events for select to authenticated
  using (exists (select 1 from public.aeon_os_members m where m.user_id = (select auth.uid()) and m.role = any (array['admin','comercial','marketing'])));

-- 4. Classificação do canal de origem
create or replace function public.site_channel(src text, med text, camp text, ref text) returns text
language sql immutable set search_path = public as $$
  select case
    when lower(coalesce(med,'')) ~ '(cpc|ppc|paid|ads|pago|patrocinado)' and lower(coalesce(src,'')) ~ '(instagram|^ig$)' then 'Instagram Ads'
    when lower(coalesce(med,'')) ~ '(cpc|ppc|paid|ads|pago|patrocinado)' and lower(coalesce(src,'')) ~ '(facebook|^fb$|meta)' then 'Facebook Ads'
    when lower(coalesce(med,'')) ~ '(cpc|ppc|paid|ads|pago)' and lower(coalesce(src,'')) ~ 'google' then 'Google Ads'
    when lower(coalesce(src,'')) ~ '(instagram|^ig$)' then 'Instagram orgânico'
    when lower(coalesce(src,'')) ~ '(facebook|^fb$)' then 'Facebook orgânico'
    when lower(coalesce(src,'')) ~ '(whatsapp|^wa$)' then 'WhatsApp'
    when lower(coalesce(src,'') || coalesce(med,'')) ~ '(indica|referral|parceir)' then 'Indicação'
    when lower(coalesce(src,'')) ~ '(e-?mail|newsletter)' or lower(coalesce(med,'')) ~ 'e-?mail' then 'E-mail'
    when nullif(src,'') is not null or nullif(camp,'') is not null then 'Campanha'
    when lower(coalesce(ref,'')) ~ '(google\.|bing\.|duckduckgo\.|yahoo\.)' then 'Google orgânico'
    when lower(coalesce(ref,'')) ~ 'instagram\.com' then 'Instagram orgânico'
    when lower(coalesce(ref,'')) ~ '(facebook\.com|fb\.com)' then 'Facebook orgânico'
    when lower(coalesce(ref,'')) ~ '(whatsapp|wa\.me)' then 'WhatsApp'
    when nullif(ref,'') is not null then 'Outro site'
    else 'Direto' end
$$;

-- 5. Núcleo: encontra ou cria o negócio e registra o evento na linha do tempo.
--    Chamado só de dentro das funções públicas de captação; não é exposto ao site.
create or replace function public.site_crm_touch(
  p_name text, p_email text, p_phone text, p_instagram text, p_service text,
  p_origin jsonb, p_kind text, p_title text, p_ref_table text, p_ref_id uuid, p_payload jsonb
) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_email text := lower(btrim(coalesce(p_email,'')));
  v_phone text := btrim(coalesce(p_phone,''));
  v_key text := public.site_phone_key(p_phone);
  v_o jsonb := coalesce(p_origin, '{}'::jsonb);
  v_utm jsonb;
  v_channel text;
  v_deal uuid;
begin
  v_utm := jsonb_strip_nulls(jsonb_build_object(
    'utm_source', left(v_o->>'utm_source',200), 'utm_medium', left(v_o->>'utm_medium',200),
    'utm_campaign', left(v_o->>'utm_campaign',200), 'utm_content', left(v_o->>'utm_content',200),
    'utm_term', left(v_o->>'utm_term',200), 'referrer', left(v_o->>'referrer',300),
    'landing', left(v_o->>'landing',300), 'at', now()));
  v_channel := public.site_channel(v_o->>'utm_source', v_o->>'utm_medium', v_o->>'utm_campaign', v_o->>'referrer');

  select d.id into v_deal from public.aeon_os_deals d
   where (v_email <> '' and lower(d.email) = v_email)
      or (v_key is not null and d.phone <> '' and public.site_phone_key(d.phone) = v_key)
   order by d.created_at desc limit 1;

  if v_deal is null then
    insert into public.aeon_os_deals (name, email, phone, instagram, service, stage, notes, origem, origem_recente,
      utm_first, utm_last, entry_page, last_activity_at)
    values (left(btrim(p_name),160), v_email, left(v_phone,40), left(nullif(btrim(p_instagram),''),80),
      coalesce(nullif(p_service,''),'Livro'), 'Novo lead', '', v_channel, v_channel,
      v_utm, v_utm, left(v_o->>'landing',300), now())
    returning id into v_deal;
  else
    update public.aeon_os_deals set
      email = case when email = '' then v_email else email end,
      phone = case when phone = '' then left(v_phone,40) else phone end,
      instagram = coalesce(instagram, left(nullif(btrim(p_instagram),''),80)),
      origem = coalesce(origem, v_channel),
      origem_recente = v_channel,
      utm_first = coalesce(utm_first, v_utm),
      utm_last = v_utm,
      entry_page = coalesce(entry_page, left(v_o->>'landing',300)),
      last_activity_at = now()
    where id = v_deal;
  end if;

  insert into public.aeon_os_lead_events (deal_id, kind, title, channel, page, ref_table, ref_id, payload, created_by)
  values (v_deal, p_kind, left(coalesce(p_title,''),200), v_channel, left(v_o->>'page',300),
          p_ref_table, p_ref_id, coalesce(p_payload,'{}'::jsonb), null);
  return v_deal;
end $$;
revoke all on function public.site_crm_touch(text,text,text,text,text,jsonb,text,text,text,uuid,jsonb) from public, anon, authenticated;

-- 6. Formulários do site: mantém site_leads como registro bruto e passa a alimentar o CRM.
create or replace function public.site_submit_lead(payload jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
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
    select id into v_coauth from public.site_coauthorship_projects where id = (payload->>'coauthorship_id')::uuid and published;
  end if;

  insert into public.site_leads (kind, name, email, whatsapp, instagram, city_state, answers, coauthorship_id,
    source_page, referrer, utm_source, utm_medium, utm_campaign, utm_term, utm_content, consent, consent_text, client_fingerprint)
  values (v_kind, v_name, v_email,
    left(nullif(btrim(payload->>'whatsapp'),''), 40), left(nullif(btrim(payload->>'instagram'),''), 80),
    left(nullif(btrim(payload->>'city_state'),''), 120), coalesce(payload->'answers','{}'::jsonb), v_coauth,
    left(payload->>'source_page', 300), left(payload->>'referrer', 500),
    left(payload->>'utm_source', 200), left(payload->>'utm_medium', 200), left(payload->>'utm_campaign', 200),
    left(payload->>'utm_term', 200), left(payload->>'utm_content', 200),
    true, left(coalesce(payload->>'consent_text',''), 1000), nullif(v_fp,''))
  returning id into v_id;

  perform public.site_crm_touch(v_name, v_email, payload->>'whatsapp', payload->>'instagram',
    case v_kind when 'publicacao' then 'Livro' when 'mapeamento' then 'Livro' when 'coautoria' then 'Coautoria' else 'Contato' end,
    jsonb_build_object('utm_source', payload->>'utm_source', 'utm_medium', payload->>'utm_medium',
      'utm_campaign', payload->>'utm_campaign', 'utm_content', payload->>'utm_content', 'utm_term', payload->>'utm_term',
      'referrer', payload->>'referrer', 'landing', coalesce(payload->>'landing', payload->>'source_page'), 'page', payload->>'source_page'),
    'site_form',
    case v_kind when 'publicacao' then 'Apresentou um projeto pelo site' when 'mapeamento' then 'Respondeu o mapa da mensagem'
      when 'coautoria' then 'Inscrição na coautoria' else 'Mensagem pelo formulário de contato' end,
    'site_leads', v_id,
    jsonb_strip_nulls(jsonb_build_object('form', v_kind, 'project_stage', payload->'answers'->>'Estágio do projeto',
      'book_type', payload->'answers'->>'Tipo de livro')));
  return v_id;
end $$;

-- 7. Diagnóstico AEON: início identificado (cadastro feito, ainda sem respostas)
create or replace function public.site_diagnostic_start(payload jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_name text := left(btrim(coalesce(payload->>'name','')), 80);
  v_phone text := regexp_replace(coalesce(payload->>'phone',''), '\D', '', 'g');
  v_insta text := left(btrim(coalesce(payload->>'instagram','')), 60);
  v_email text := lower(left(btrim(coalesce(payload->>'email','')), 150));
  v_deal uuid;
begin
  if length(payload::text) > 4000 then raise exception 'conteudo muito longo'; end if;
  if coalesce((payload->>'privacy')::boolean, false) is not true then raise exception 'consentimento obrigatorio'; end if;
  if length(v_name) < 2 or length(v_phone) < 10 or length(v_phone) > 13 or length(v_insta) < 2 then raise exception 'dados invalidos'; end if;
  if v_email <> '' and v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'email invalido'; end if;
  if (select count(*) from public.aeon_os_lead_events e join public.aeon_os_deals d on d.id = e.deal_id
      where e.kind = 'diagnostic_started' and public.site_phone_key(d.phone) = public.site_phone_key(v_phone)
        and e.created_at > now() - interval '10 minutes') >= 3 then
    return;
  end if;
  v_deal := public.site_crm_touch(v_name, v_email, v_phone, v_insta, 'Livro', payload->'origin',
    'diagnostic_started', 'Começou o Diagnóstico AEON', null, null, '{}'::jsonb);
  update public.aeon_os_deals set diagnostic_status = 'iniciado'
   where id = v_deal and coalesce(diagnostic_status,'') <> 'concluido';
end $$;
revoke all on function public.site_diagnostic_start(jsonb) from public;
grant execute on function public.site_diagnostic_start(jsonb) to anon, authenticated;

-- 8. Diagnóstico AEON concluído: grava em editorial_diagnostics (como antes) e liga ao negócio.
create or replace function public.site_submit_diagnostic(payload jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_name text := left(btrim(coalesce(payload->>'name','')), 80);
  v_phone text := regexp_replace(coalesce(payload->>'phone',''), '\D', '', 'g');
  v_insta text := left(btrim(coalesce(payload->>'instagram','')), 60);
  v_email text := left(btrim(coalesce(payload->>'email','')), 150);
  v_profile text := payload->>'profile';
  v_answers jsonb := payload->'answers';
  v_id uuid;
  v_deal uuid;
begin
  if length(payload::text) > 8000 then raise exception 'conteudo muito longo'; end if;
  if coalesce((payload->>'privacy')::boolean, false) is not true then raise exception 'consentimento obrigatorio'; end if;
  if length(v_name) < 2 or length(v_phone) < 10 or length(v_phone) > 13 or length(v_insta) < 2 then raise exception 'dados invalidos'; end if;
  if v_profile not in ('A Semente','A Planta','O Manuscrito','A Obra') then raise exception 'perfil invalido'; end if;
  if v_email <> '' and v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'email invalido'; end if;
  if jsonb_typeof(v_answers) <> 'array' or jsonb_array_length(v_answers) <> 5
     or exists (select 1 from jsonb_array_elements(v_answers) a where jsonb_typeof(a) <> 'number' or (a::text)::int not between 0 and 3) then
    raise exception 'respostas invalidas';
  end if;
  if (select count(*) from public.editorial_diagnostics where phone = v_phone and created_at > now() - interval '10 minutes') >= 3 then
    raise exception 'limite de envios';
  end if;
  insert into public.editorial_diagnostics (name, phone, instagram, email, marketing_consent, privacy_accepted, answers, profile, source)
  values (v_name, v_phone, v_insta, nullif(v_email,''), coalesce((payload->>'marketing')::boolean, false), true, v_answers, v_profile,
          left(coalesce(nullif(payload->>'source',''), 'direto'), 80))
  returning id into v_id;

  v_deal := public.site_crm_touch(v_name, v_email, v_phone, v_insta, 'Livro', payload->'origin',
    'diagnostic_completed', 'Concluiu o Diagnóstico AEON: ' || v_profile, 'editorial_diagnostics', v_id,
    jsonb_build_object('profile', v_profile));
  update public.aeon_os_deals set diagnostic_id = v_id, diagnostic_status = 'concluido' where id = v_deal;
  return v_id;
end $$;
revoke all on function public.site_submit_diagnostic(jsonb) from public;
grant execute on function public.site_submit_diagnostic(jsonb) to anon, authenticated;

-- 9. Eventos de navegação. Sem nome, e-mail, telefone ou respostas. Um clique identificado
--    (logo após um envio) também entra na linha do tempo do negócio.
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
                    'diagnostic_start','diagnostic_complete','project_form_start','project_form_submit','lead_created') then
    return;
  end if;
  if (select count(*) from public.site_events where created_at > now() - interval '1 minute') > 1500 then return; end if;

  insert into public.site_events (name, section, path, channel, utm_source, utm_medium, utm_campaign, session)
  values (v_name, nullif(v_section,''), nullif(v_path,''),
    public.site_channel(v_o->>'utm_source', v_o->>'utm_medium', v_o->>'utm_campaign', v_o->>'referrer'),
    left(v_o->>'utm_source',200), left(v_o->>'utm_medium',200), left(v_o->>'utm_campaign',200),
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
