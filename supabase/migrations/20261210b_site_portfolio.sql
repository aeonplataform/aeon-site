-- Portfólio editorial: campos das páginas de obra e vídeos.
alter table public.site_books
  add column if not exists story text,
  add column if not exists process text,
  add column if not exists design_notes text,
  add column if not exists interior jsonb not null default '[]'::jsonb,
  add column if not exists backstage jsonb not null default '[]'::jsonb,
  add column if not exists launch jsonb not null default '[]'::jsonb,
  add column if not exists videos jsonb not null default '[]'::jsonb;

alter table public.site_testimonials
  add column if not exists poster_url text;

-- Vídeos verticais (até 50 MB) no bucket público do site.
update storage.buckets
  set file_size_limit = 52428800,
      allowed_mime_types = array['image/jpeg','image/png','image/webp','image/avif','video/mp4','video/webm','video/quicktime']
  where id = 'site-public';
