begin;
create type public.inquiry_status as enum ('new', 'in_review', 'replied', 'completed', 'archived');

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null check (char_length(sender_name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 254),
  project_type text not null check (project_type in ('Website Development','Embedded Systems','IoT Projects',
    'Industrial Automation','PCB Design','Creative Design','Internship Opportunity','Collaboration','Other')),
  budget text check (char_length(budget) <= 80),
  timeline text check (char_length(timeline) <= 100),
  description text not null check (char_length(description) between 10 and 2500),
  duplicate_key text not null check (duplicate_key ~ '^[a-f0-9]{64}$'),
  status public.inquiry_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index inquiries_duplicate_idx on public.inquiries(duplicate_key, created_at desc);
create index inquiries_status_created_idx on public.inquiries(status, created_at desc);
create trigger touch_updated_at before update on public.inquiries
  for each row execute function public.portfolio_updated_at();

create table public.inquiry_rate_windows (
  rate_key text not null check (rate_key ~ '^[a-f0-9]{64}$'),
  window_id bigint not null,
  attempts integer not null check (attempts between 1 and 5),
  primary key (rate_key, window_id)
);
create index inquiry_rate_windows_expiry_idx on public.inquiry_rate_windows(window_id);

alter table public.inquiries enable row level security;
alter table public.inquiry_rate_windows enable row level security;
revoke all on public.inquiries, public.inquiry_rate_windows from public, anon, authenticated;
grant select, insert, update, delete on public.inquiries, public.inquiry_rate_windows to service_role;

create function public.submit_portfolio_inquiry(
  p_name text, p_email text, p_project_type text, p_budget text, p_timeline text,
  p_description text, p_rate_key text, p_duplicate_key text
) returns text
language plpgsql security invoker set search_path = '' as $$
declare
  current_window bigint := floor(extract(epoch from now()) / 900);
  attempt_count integer;
begin
  -- A short transaction lock serializes duplicate checks for this fingerprint.
  perform pg_advisory_xact_lock(80408, hashtext(p_duplicate_key));
  insert into public.inquiry_rate_windows as windows (rate_key, window_id, attempts)
  values (p_rate_key, current_window, 1)
  on conflict (rate_key, window_id) do update set attempts = windows.attempts + 1
    where windows.attempts < 5
  returning attempts into attempt_count;
  if not found then return 'rate_limited'; end if;

  if exists (
    select 1 from public.inquiries
    where duplicate_key = p_duplicate_key and created_at >= now() - interval '15 minutes'
  ) then return 'duplicate'; end if;

  insert into public.inquiries (sender_name, email, project_type, budget, timeline, description, duplicate_key)
  values (p_name, p_email, p_project_type, p_budget, p_timeline, p_description, p_duplicate_key);
  return 'saved';
end;
$$;
revoke all on function public.submit_portfolio_inquiry(text,text,text,text,text,text,text,text) from public, anon, authenticated;
grant execute on function public.submit_portfolio_inquiry(text,text,text,text,text,text,text,text) to service_role;
commit;
