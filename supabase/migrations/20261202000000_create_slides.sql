create table public.slides (
  id uuid primary key default gen_random_uuid(),
  image_url text not null check (image_url ~ '^https://' and length(image_url) <= 2048),
  caption text not null default '' check (length(caption) <= 200),
  position integer not null default 0 check (position >= 0),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.slides enable row level security;
grant select on public.slides to anon, authenticated;
grant insert, update on public.slides to authenticated;

create policy "Anyone can read published slides"
  on public.slides for select to anon, authenticated using (published);

create policy "Staff can read slides"
  on public.slides for select to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff');

create policy "Staff can add slides"
  on public.slides for insert to authenticated
  with check ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff');

create policy "Staff can update slides"
  on public.slides for update to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff')
  with check ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff');
