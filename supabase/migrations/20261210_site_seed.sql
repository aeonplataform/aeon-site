-- Conteúdo inicial: somente informações reais já usadas pela AEON no Diagnóstico Editorial.
insert into public.site_settings (id, data) values (1, jsonb_build_object(
  'whatsapp', '5511982782617',
  'instagram', 'aeon.plataforma',
  'email', '',
  'company_name', 'AEON',
  'legal_name', '',
  'cnpj', '',
  'founder_name', 'Larissa Juliana',
  'founder_bio', '',
  'founder_photo_url', '',
  'hero_image_url', '',
  'seo_title', 'AEON | Ecossistema editorial',
  'seo_description', 'A AEON transforma histórias, conhecimentos e mensagens em livros, autoridade e legado. Desenvolvimento editorial, publicação e coautoria para autoras.',
  'og_image_url', '',
  'ga_id', '',
  'meta_pixel_id', '',
  'wa_msg_home', 'Olá! Conheci a AEON pelo site e gostaria de conversar sobre meu projeto editorial.',
  'wa_msg_publicacao', 'Olá! Tenho interesse em desenvolver e publicar meu livro com a AEON.',
  'wa_msg_coautoria', 'Olá! Gostaria de receber informações sobre o próximo projeto de coautoria da AEON.'
)) on conflict (id) do nothing;

with a as (
  insert into public.site_authors (slug, name, sort) values
    ('priscila-gonzaga','Priscila Gonzaga',1),
    ('suallen-calabria','Suallen Calábria',2),
    ('larissa-juliana-borges','Larissa Juliana Borges',3),
    ('zetty-solidade','Zetty Solidade',4),
    ('andressa-rabello','Andressa Rabello',5),
    ('andrea-moreira','Andrea Moreira',6)
  on conflict (slug) do nothing returning id, slug
), b as (
  insert into public.site_books (slug, title, cover_url, published, featured, sort) values
    ('forte-diante-das-afrontas','Forte diante das afrontas','/images/livros/forte.webp',true,true,1),
    ('o-avesso-perfeito','O Avesso Perfeito','/images/livros/avesso.webp',true,true,2),
    ('despertar-da-noiva','Despertar da Noiva','/images/livros/despertar.webp',true,true,3),
    ('do-meu-jeito-ou-do-dele','Do meu jeito ou do Dele?','/images/livros/do-meu-jeito.webp',true,false,4),
    ('corrida-da-vida','Corrida da Vida','/images/livros/corrida.webp',true,false,5),
    ('rainha-ovelha','Rainha Ovelha','/images/livros/rainha.webp',true,false,6)
  on conflict (slug) do nothing returning id, slug
)
insert into public.site_book_authors (book_id, author_id)
select b.id, a.id from b join a on (b.slug, a.slug) in (
  ('forte-diante-das-afrontas','priscila-gonzaga'),
  ('o-avesso-perfeito','suallen-calabria'),
  ('despertar-da-noiva','larissa-juliana-borges'),
  ('do-meu-jeito-ou-do-dele','zetty-solidade'),
  ('corrida-da-vida','andressa-rabello'),
  ('rainha-ovelha','andrea-moreira'))
on conflict do nothing;

-- Projeto de coautoria de janeiro de 2027: criado como rascunho com os textos aprovados no briefing.
insert into public.site_coauthorship_projects (slug, is_current, published, registrations_open, hero_title, hero_subtitle, description, launch_forecast, included)
values ('2027', true, true, true,
  'Sua história pode fazer parte de um legado maior.',
  'Uma experiência editorial coletiva para mulheres que desejam dar voz às suas histórias, desenvolver sua escrita e participar da construção de uma obra publicada pela AEON.',
  'Uma experiência editorial coletiva para mulheres que desejam transformar suas histórias, conhecimentos e mensagens em uma obra que ultrapasse suas próprias trajetórias.',
  'Janeiro de 2027',
  '[{"text":"Encontros de orientação","confirmed":false},{"text":"Desenvolvimento do capítulo","confirmed":false},{"text":"Acompanhamento editorial","confirmed":false},{"text":"Revisão","confirmed":false},{"text":"Diagramação","confirmed":false},{"text":"Publicação","confirmed":false},{"text":"Exemplares físicos","confirmed":false},{"text":"Materiais de divulgação","confirmed":false},{"text":"Experiência de lançamento","confirmed":false}]'::jsonb)
on conflict (slug) do nothing;
