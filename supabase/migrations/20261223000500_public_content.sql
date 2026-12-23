begin;
create function public.portfolio_public_content() returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'profiles', coalesce((select jsonb_agg(to_jsonb(t) order by sort_order, id) from public.profiles t where publication='published'), '[]'),
    'projects', coalesce((select jsonb_agg(to_jsonb(t) order by sort_order, id) from public.projects t where publication='published' and public.portfolio_project_visible(id)), '[]'),
    'project_categories', coalesce((select jsonb_agg(to_jsonb(t) order by sort_order, id) from public.project_categories t where publication='published'), '[]'),
    'project_media', coalesce((select jsonb_agg(to_jsonb(t) - 'storage_key' order by sort_order, id) from public.project_media t where publication='published' and public.portfolio_project_visible(project_id)), '[]'),
    'project_skills', coalesce((select jsonb_agg(to_jsonb(t) order by sort_order, project_id, skill_id) from public.project_skills t where publication='published' and public.portfolio_project_visible(project_id)), '[]'),
    'skills', coalesce((select jsonb_agg(to_jsonb(t) order by sort_order, id) from public.skills t where publication='published'), '[]'),
    'education', coalesce((select jsonb_agg(to_jsonb(t) order by sort_order, id) from public.education t where publication='published'), '[]'),
    'certificates', coalesce((select jsonb_agg(to_jsonb(t) order by sort_order, id) from public.certificates t where publication='published'), '[]'),
    'site_settings', coalesce((select jsonb_agg(to_jsonb(t) order by sort_order, id) from public.site_settings t where publication='published'), '[]')
  );
$$;
revoke all on function public.portfolio_public_content() from public, authenticated;
grant execute on function public.portfolio_public_content() to anon;
commit;
