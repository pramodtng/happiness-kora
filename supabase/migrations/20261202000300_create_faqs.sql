create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null check (length(btrim(question)) > 0),
  answer text not null check (length(btrim(answer)) > 0),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.faqs enable row level security;
grant select on public.faqs to anon, authenticated;
grant insert, update, delete on public.faqs to authenticated;

create policy "Anyone can read published FAQs"
  on public.faqs for select to anon, authenticated using (published);

create policy "Staff can manage FAQs"
  on public.faqs for all to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff')
  with check ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff');

insert into public.faqs (question, answer, published, created_at) values
  ('Before you book', 'Check the official entry guidance for your passport. Review what your itinerary includes and budget separately for international flights.', true, '2026-12-01T04:39:23.512Z'),
  ('What to pack', 'Bring layers for cooler mornings, sturdy shoes for uneven paths, and clothing that covers your shoulders and knees for sacred sites.', true, '2026-12-01T04:39:41.245Z'),
  ('Visiting temples and monasteries', 'Check photography rules before entering. Follow posted signs and your guide’s advice about shoes, dress, and how to move around the site.', true, '2026-12-01T04:39:59.899Z'),
  ('Planning high-altitude walks', 'Allow time to acclimatize. Tell your guide early if you feel unwell and ask about a lower-altitude option if you are unsure about a route.', true, '2026-12-01T04:40:18.141Z');
