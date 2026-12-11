-- Foto da autora com a obra (galeria "As mulheres por trás das mensagens")
alter table public.site_books add column if not exists portrait_url text;
alter table public.site_books add column if not exists portrait_alt text;
