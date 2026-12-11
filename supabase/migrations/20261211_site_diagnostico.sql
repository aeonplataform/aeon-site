-- Diagnóstico AEON servido pelo site (aeonplataform.com.br/diagnostico).
-- Registra o diagnóstico com a chave pública, sem expor a service role. Mesmas validações da antiga /api/lead.
create or replace function public.site_submit_diagnostic(payload jsonb)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text := left(btrim(coalesce(payload->>'name','')), 80);
  v_phone text := regexp_replace(coalesce(payload->>'phone',''), '\D', '', 'g');
  v_insta text := left(btrim(coalesce(payload->>'instagram','')), 60);
  v_email text := left(btrim(coalesce(payload->>'email','')), 150);
  v_profile text := payload->>'profile';
  v_answers jsonb := payload->'answers';
  v_id uuid;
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
  return v_id;
end $$;

revoke all on function public.site_submit_diagnostic(jsonb) from public;
grant execute on function public.site_submit_diagnostic(jsonb) to anon, authenticated;
