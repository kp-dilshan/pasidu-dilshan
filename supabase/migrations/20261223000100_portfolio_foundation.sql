begin;
create type public.portfolio_publication as enum ('draft', 'published', 'archived');

create function public.portfolio_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
revoke all on function public.portfolio_updated_at() from public, anon, authenticated;

create table public.profiles (
  id text primary key,
  full_name text not null,
  display_name text not null,
  content jsonb not null default '{}'::jsonb,
  publication public.portfolio_publication not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
revoke all on public.profiles from public, anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant select, insert, update, delete on public.profiles to service_role;
create policy published_read on public.profiles for select to anon, authenticated using (publication = 'published');
create trigger touch_updated_at before update on public.profiles
  for each row execute function public.portfolio_updated_at();

create table public.project_categories (
  id text primary key,
  label text not null,
  publication public.portfolio_publication not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.project_categories enable row level security;
revoke all on public.project_categories from public, anon, authenticated;
grant select on public.project_categories to anon, authenticated;
grant select, insert, update, delete on public.project_categories to service_role;
create policy published_read on public.project_categories for select to anon, authenticated using (publication = 'published');
create trigger touch_updated_at before update on public.project_categories
  for each row execute function public.portfolio_updated_at();

create table public.projects (
  id text primary key,
  slug text not null unique,
  title text not null,
  category_id text not null references public.project_categories(id),
  parent_id text references public.projects(id),
  summary text not null,
  content jsonb not null default '{}'::jsonb,
  publication public.portfolio_publication not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.projects enable row level security;
revoke all on public.projects from public, anon, authenticated;
grant select on public.projects to anon, authenticated;
grant select, insert, update, delete on public.projects to service_role;
create policy published_read on public.projects for select to anon, authenticated using (publication = 'published' and exists (select 1 from public.project_categories c where c.id = category_id and c.publication = 'published'));
create trigger touch_updated_at before update on public.projects
  for each row execute function public.portfolio_updated_at();

create table public.project_media (
  id text primary key,
  project_id text not null references public.projects(id) on delete cascade,
  kind text not null check (kind in ('image','video','document')),
  url text not null,
  alt_text text not null default '',
  storage_key text,
  publication public.portfolio_publication not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.project_media enable row level security;
revoke all on public.project_media from public, anon, authenticated;
grant select on public.project_media to anon, authenticated;
grant select, insert, update, delete on public.project_media to service_role;
create policy published_read on public.project_media for select to anon, authenticated using (publication = 'published' and exists (select 1 from public.projects p where p.id = project_id and p.publication = 'published'));
create trigger touch_updated_at before update on public.project_media
  for each row execute function public.portfolio_updated_at();

create table public.skills (
  id text primary key,
  name text not null,
  category text not null,
  description text not null,
  proficiency text,
  publication public.portfolio_publication not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.skills enable row level security;
revoke all on public.skills from public, anon, authenticated;
grant select on public.skills to anon, authenticated;
grant select, insert, update, delete on public.skills to service_role;
create policy published_read on public.skills for select to anon, authenticated using (publication = 'published');
create trigger touch_updated_at before update on public.skills
  for each row execute function public.portfolio_updated_at();

create table public.project_skills (
  project_id text not null references public.projects(id) on delete cascade,
  skill_id text not null references public.skills(id) on delete cascade,
  primary key (project_id, skill_id),
  publication public.portfolio_publication not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.project_skills enable row level security;
revoke all on public.project_skills from public, anon, authenticated;
grant select on public.project_skills to anon, authenticated;
grant select, insert, update, delete on public.project_skills to service_role;
create policy published_read on public.project_skills for select to anon, authenticated using (publication = 'published' and exists (select 1 from public.projects p where p.id = project_id and p.publication = 'published') and exists (select 1 from public.skills s where s.id = skill_id and s.publication = 'published'));
create trigger touch_updated_at before update on public.project_skills
  for each row execute function public.portfolio_updated_at();

create table public.education (
  id text primary key,
  title text not null,
  institution text not null,
  period text,
  content jsonb not null default '{}'::jsonb,
  publication public.portfolio_publication not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.education enable row level security;
revoke all on public.education from public, anon, authenticated;
grant select on public.education to anon, authenticated;
grant select, insert, update, delete on public.education to service_role;
create policy published_read on public.education for select to anon, authenticated using (publication = 'published');
create trigger touch_updated_at before update on public.education
  for each row execute function public.portfolio_updated_at();

create table public.certificates (
  id text primary key,
  title text not null,
  issuer text not null,
  issued_on date,
  credential_status text not null,
  verification_url text,
  image_url text,
  publication public.portfolio_publication not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.certificates enable row level security;
revoke all on public.certificates from public, anon, authenticated;
grant select on public.certificates to anon, authenticated;
grant select, insert, update, delete on public.certificates to service_role;
create policy published_read on public.certificates for select to anon, authenticated using (publication = 'published');
create trigger touch_updated_at before update on public.certificates
  for each row execute function public.portfolio_updated_at();

create table public.services (
  id text primary key,
  title text not null,
  description text not null,
  publication public.portfolio_publication not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.services enable row level security;
revoke all on public.services from public, anon, authenticated;
grant select on public.services to anon, authenticated;
grant select, insert, update, delete on public.services to service_role;
create policy published_read on public.services for select to anon, authenticated using (publication = 'published');
create trigger touch_updated_at before update on public.services
  for each row execute function public.portfolio_updated_at();

create table public.site_settings (
  id text primary key,
  value jsonb not null,
  publication public.portfolio_publication not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
revoke all on public.site_settings from public, anon, authenticated;
grant select on public.site_settings to anon, authenticated;
grant select, insert, update, delete on public.site_settings to service_role;
create policy published_read on public.site_settings for select to anon, authenticated using (publication = 'published');
create trigger touch_updated_at before update on public.site_settings
  for each row execute function public.portfolio_updated_at();

create index projects_category_order_idx on public.projects(category_id, sort_order);
create index project_media_project_order_idx on public.project_media(project_id, sort_order);
commit;
