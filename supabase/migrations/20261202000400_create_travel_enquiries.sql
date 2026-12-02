create table public.travel_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 1 and 100),
  email text not null check (length(btrim(email)) between 1 and 254),
  tour text not null default '' check (length(tour) <= 100),
  nights integer not null check (nights between 3 and 16),
  adults integer not null check (adults between 1 and 20),
  children_count integer not null check (children_count between 0 and 20),
  message text not null default '' check (length(message) <= 1500),
  submission_key text not null unique check (submission_key ~ '^[a-f0-9]{64}$'),
  created_at timestamptz not null default now()
);

alter table public.travel_enquiries enable row level security;
revoke all on public.travel_enquiries from public, anon, authenticated;
grant select on public.travel_enquiries to authenticated;
grant insert, select on public.travel_enquiries to service_role;

create policy "Staff can read travel enquiries"
  on public.travel_enquiries for select to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff');

create index travel_enquiries_inbox_order on public.travel_enquiries (created_at desc, id desc);
