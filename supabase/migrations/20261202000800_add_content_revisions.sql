alter table public.destinations add column revision uuid not null default gen_random_uuid();
alter table public.itineraries add column revision uuid not null default gen_random_uuid();

create function public.rotate_content_revision() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.revision := pg_catalog.gen_random_uuid();
  return new;
end;
$$;

create trigger rotate_destination_revision before update on public.destinations
for each row execute function public.rotate_content_revision();

create trigger rotate_itinerary_revision before update on public.itineraries
for each row execute function public.rotate_content_revision();
