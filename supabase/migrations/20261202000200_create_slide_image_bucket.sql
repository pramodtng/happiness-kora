insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('slide-images', 'slide-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

create policy "Staff can upload slide images"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'slide-images'
    and (select auth.jwt()) -> 'app_metadata' ->> 'role' = 'staff'
  );
