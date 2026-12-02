alter table public.travel_enquiries add column status text not null default 'new'
  check (status in ('new', 'in_progress', 'closed'));

grant update (status) on public.travel_enquiries to authenticated;

create policy "Verified staff can update enquiry status"
  on public.travel_enquiries for update to authenticated
  using ((select public.is_verified_staff()))
  with check ((select public.is_verified_staff()));

create index travel_enquiries_status_order
  on public.travel_enquiries (status, created_at desc, id desc);
