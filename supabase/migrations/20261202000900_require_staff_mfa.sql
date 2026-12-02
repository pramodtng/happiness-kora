create function public.is_verified_staff() returns boolean
language sql stable set search_path = '' as $$
  select coalesce(
    auth.jwt() -> 'app_metadata' ->> 'role' = 'staff'
    and auth.jwt() ->> 'aal' = 'aal2',
    false
  );
$$;

revoke execute on function public.is_verified_staff() from public, anon;
grant execute on function public.is_verified_staff() to authenticated;

alter policy "Staff can read slides" on public.slides
  using ((select public.is_verified_staff()));
alter policy "Staff can add slides" on public.slides
  with check ((select public.is_verified_staff()));
alter policy "Staff can update slides" on public.slides
  using ((select public.is_verified_staff())) with check ((select public.is_verified_staff()));
alter policy "Staff can delete slides" on public.slides
  using ((select public.is_verified_staff()));

alter policy "Staff can manage FAQs" on public.faqs
  using ((select public.is_verified_staff())) with check ((select public.is_verified_staff()));
alter policy "Staff can manage destinations" on public.destinations
  using ((select public.is_verified_staff())) with check ((select public.is_verified_staff()));
alter policy "Staff can manage itineraries" on public.itineraries
  using ((select public.is_verified_staff())) with check ((select public.is_verified_staff()));
alter policy "Staff can read travel enquiries" on public.travel_enquiries
  using ((select public.is_verified_staff()));

alter policy "Staff can upload slide images" on storage.objects
  with check (bucket_id = 'slide-images' and (select public.is_verified_staff()));
alter policy "Staff can upload destination images" on storage.objects
  with check (bucket_id = 'destination-images' and (select public.is_verified_staff()));
alter policy "Staff can upload itinerary images" on storage.objects
  with check (bucket_id = 'itinerary-images' and (select public.is_verified_staff()));
