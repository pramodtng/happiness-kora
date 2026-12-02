create table public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (length(btrim(name)) > 0),
  label text not null check (length(btrim(label)) > 0),
  description text not null check (length(btrim(description)) > 0),
  highlights text not null check (length(btrim(highlights)) > 0),
  best_time text not null check (length(btrim(best_time)) > 0),
  elevation text not null default '',
  cover jsonb not null default '[]' check (jsonb_typeof(cover) = 'array'),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.destinations enable row level security;
grant select on public.destinations to anon, authenticated;
grant insert, update, delete on public.destinations to authenticated;

create policy "Anyone can read published destinations"
  on public.destinations for select to anon, authenticated using (published);

create policy "Staff can manage destinations"
  on public.destinations for all to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff')
  with check ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('destination-images', 'destination-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

create policy "Staff can upload destination images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'destination-images' and (select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff');
