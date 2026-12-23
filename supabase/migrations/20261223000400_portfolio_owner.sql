begin;
create schema if not exists portfolio_private;
revoke all on schema portfolio_private from public, anon, authenticated;
create table portfolio_private.owner (
  singleton boolean primary key default true check (singleton),
  user_id uuid not null unique references auth.users(id) on delete cascade
);
alter table portfolio_private.owner enable row level security;
revoke all on portfolio_private.owner from public, anon, authenticated, service_role;

create function public.is_portfolio_owner() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from portfolio_private.owner where user_id = (select auth.uid()));
$$;
revoke all on function public.is_portfolio_owner() from public, anon, authenticated;
grant execute on function public.is_portfolio_owner() to authenticated;

do $$
declare entry text;
begin
  foreach entry in array array['profiles','project_categories','projects','project_media','skills','project_skills',
    'education','certificates','services','site_settings'] loop
    execute format('grant select, insert, update, delete on public.%I to authenticated', entry);
    execute format('create policy portfolio_owner_all on public.%I for all to authenticated using ((select public.is_portfolio_owner())) with check ((select public.is_portfolio_owner()))', entry);
  end loop;
end;
$$;

grant select, delete on public.inquiries to authenticated;
grant update (status) on public.inquiries to authenticated;
create policy portfolio_owner_inquiry_read on public.inquiries for select to authenticated using ((select public.is_portfolio_owner()));
create policy portfolio_owner_inquiry_status on public.inquiries for update to authenticated using ((select public.is_portfolio_owner())) with check ((select public.is_portfolio_owner()));
create policy portfolio_owner_inquiry_delete on public.inquiries for delete to authenticated using ((select public.is_portfolio_owner()));

-- A direct public read must also respect the visibility of a project's parent.
-- The definer reads only a published predicate and never returns row contents.
create function public.portfolio_project_visible(project_id text) returns boolean
language sql stable security definer set search_path = '' as $$
  with recursive ancestors as (
    select p.id, p.parent_id, array[p.id] as visited
    from public.projects p where p.id = project_id
    union all
    select p.id, p.parent_id, a.visited || p.id
    from ancestors a join public.projects p on p.id = a.parent_id
    where not p.id = any(a.visited)
  )
  select exists (select 1 from ancestors where parent_id is null)
    and not exists (
      select 1 from ancestors a join public.projects p on p.id = a.id
      join public.project_categories c on c.id = p.category_id
      where p.publication <> 'published' or c.publication <> 'published'
    );
$$;
revoke all on function public.portfolio_project_visible(text) from public;
grant execute on function public.portfolio_project_visible(text) to anon, authenticated;
alter policy published_read on public.projects using (public.portfolio_project_visible(id));

-- Separate role policies keep the owner function unavailable to anonymous requests.
drop policy portfolio_storage_read_boundary on storage.objects;
drop policy portfolio_storage_insert_boundary on storage.objects;
drop policy portfolio_storage_update_boundary on storage.objects;
drop policy portfolio_storage_delete_boundary on storage.objects;
create policy portfolio_anon_boundary on storage.objects as restrictive for all to anon
using (bucket_id <> 'portfolio-private')
with check (bucket_id not in ('portfolio-private','portfolio-public'));
create policy portfolio_anon_delete_boundary on storage.objects as restrictive for delete to anon
using (bucket_id not in ('portfolio-private','portfolio-public'));
create policy portfolio_anon_update_boundary on storage.objects as restrictive for update to anon
using (bucket_id not in ('portfolio-private','portfolio-public'));
create policy portfolio_storage_owner_read_boundary on storage.objects as restrictive for select to authenticated
using (bucket_id <> 'portfolio-private' or (select public.is_portfolio_owner()));
create policy portfolio_storage_owner_insert_boundary on storage.objects as restrictive for insert to authenticated
with check (bucket_id not in ('portfolio-private','portfolio-public') or (select public.is_portfolio_owner()));
create policy portfolio_storage_owner_update_boundary on storage.objects as restrictive for update to authenticated
using (bucket_id not in ('portfolio-private','portfolio-public') or (select public.is_portfolio_owner()))
with check (bucket_id not in ('portfolio-private','portfolio-public') or (select public.is_portfolio_owner()));
create policy portfolio_storage_owner_delete_boundary on storage.objects as restrictive for delete to authenticated
using (bucket_id not in ('portfolio-private','portfolio-public') or (select public.is_portfolio_owner()));
create policy portfolio_storage_owner_all on storage.objects for all to authenticated
using (bucket_id in ('portfolio-private','portfolio-public') and (select public.is_portfolio_owner()))
with check (bucket_id in ('portfolio-private','portfolio-public') and (select public.is_portfolio_owner()));
alter table public.certificates add column category text;
commit;
