alter table public.destinations add column image_key text
  check (image_key in ('paro', 'thimphu', 'punakha', 'bumthang', 'phobjikha'));
