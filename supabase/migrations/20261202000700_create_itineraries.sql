create table public.itineraries (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-zA-Z0-9_-]{1,100}$'),
  legacy_document_id text unique,
  title text not null check (length(btrim(title)) > 0),
  categories text not null check (categories in ('Cultural & Heritage', 'Sacred Kora & Pilgrimage', 'Himalayan Treks', 'Festive Specials')),
  description text not null check (length(btrim(description)) > 0),
  highlights text not null check (length(btrim(highlights)) > 0),
  duration text not null default '',
  image jsonb not null default '[]' check (jsonb_typeof(image) = 'array'),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.itineraries enable row level security;
grant select on public.itineraries to anon, authenticated;
grant insert, update, delete on public.itineraries to authenticated;

create policy "Anyone can read published itineraries"
  on public.itineraries for select to anon, authenticated using (published);

create policy "Staff can manage itineraries"
  on public.itineraries for all to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff')
  with check ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('itinerary-images', 'itinerary-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

create policy "Staff can upload itinerary images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'itinerary-images' and (select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff');
