grant delete on public.slides to authenticated;

create policy "Staff can delete slides"
  on public.slides for delete to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff');
