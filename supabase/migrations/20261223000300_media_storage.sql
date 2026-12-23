begin;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
 ('portfolio-public', 'portfolio-public', true, 26214400, array['image/jpeg','image/png','image/webp','image/avif','video/mp4','video/webm','application/pdf']),
 ('portfolio-private', 'portfolio-private', false, 26214400, array['image/jpeg','image/png','image/webp','image/avif','video/mp4','video/webm','application/pdf']);

-- Public bucket downloads are intentionally public. These restrictive policies
-- also block cross-bucket access from unrelated permissive policies.
create policy portfolio_storage_read_boundary on storage.objects as restrictive
for select to anon, authenticated using (bucket_id <> 'portfolio-private');

create policy portfolio_storage_insert_boundary on storage.objects as restrictive
for insert to anon, authenticated with check (bucket_id not in ('portfolio-public','portfolio-private'));

create policy portfolio_storage_update_boundary on storage.objects as restrictive
for update to anon, authenticated
using (bucket_id not in ('portfolio-public','portfolio-private'))
with check (bucket_id not in ('portfolio-public','portfolio-private'));

create policy portfolio_storage_delete_boundary on storage.objects as restrictive
for delete to anon, authenticated using (bucket_id not in ('portfolio-public','portfolio-private'));

create policy portfolio_public_media_read on storage.objects
for select to anon, authenticated using (bucket_id = 'portfolio-public');
commit;
