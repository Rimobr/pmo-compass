-- Link de status somente leitura para cliente e diretoria (22/12/2026).
-- Quem abre não tem conta: a leitura passa SÓ pela função de borda status-view (chave de serviço), que confere o hash do
-- token, a validade e a revogação. O anônimo não ganha nenhum direito no banco. O token nunca é gravado, só o SHA-256.
-- Reversão: drop table public.status_links; drop function public._status_link_audit();

create table if not exists public.status_links (
  id uuid primary key default gen_random_uuid(),
  project_id text not null references public.projects(id) on delete cascade,
  token_hash text not null unique check (token_hash ~ '^[0-9a-f]{64}$'),
  label text not null default '' check (length(label) <= 80),
  note text not null default '' check (length(note) <= 600),
  sections jsonb not null default '{}',
  created_by uuid not null default auth.uid(),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  revoked_at timestamptz,
  views int not null default 0,
  last_viewed_at timestamptz,
  constraint status_links_validade check (expires_at > created_at and expires_at <= created_at + interval '91 days')
);
create index if not exists status_links_project_idx on public.status_links(project_id);
alter table public.status_links enable row level security;

revoke all on public.status_links from anon, authenticated;
grant select, delete on public.status_links to authenticated;
grant insert (project_id, token_hash, label, note, sections, expires_at) on public.status_links to authenticated;
grant update (revoked_at) on public.status_links to authenticated;

drop policy if exists status_links_select on public.status_links;
create policy status_links_select on public.status_links for select
  using (public.has_project_access(project_id) and public.has_perm('manage_backlog'));
drop policy if exists status_links_insert on public.status_links;
create policy status_links_insert on public.status_links for insert
  with check (created_by = auth.uid() and public.has_project_access(project_id) and public.has_perm('manage_backlog')
    and (coalesce(sections ->> 'budget', 'false') <> 'true' or public.has_perm('view_costs')));
-- Alterar só serve para revogar: a linha nova precisa estar revogada (não há como "desrevogar").
drop policy if exists status_links_revoke on public.status_links;
create policy status_links_revoke on public.status_links for update
  using (public.has_project_access(project_id) and public.has_perm('manage_backlog'))
  with check (revoked_at is not null);
drop policy if exists status_links_delete on public.status_links;
create policy status_links_delete on public.status_links for delete
  using (public.has_project_access(project_id) and public.has_perm('manage_backlog'));

create or replace function public._status_link_audit()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_action text; v_text text;
begin
  if auth.uid() is null then return new; end if;
  if tg_op = 'INSERT' then
    v_action := 'status_link_create';
    v_text := 'Criou um link de status para pessoas de fora' || case when new.label <> '' then ': ' || new.label else '' end;
  elsif old.revoked_at is null and new.revoked_at is not null then
    v_action := 'status_link_revoke';
    v_text := 'Revogou um link de status' || case when new.label <> '' then ': ' || new.label else '' end;
  else return new;
  end if;
  insert into public.audit_log (project_id, actor_id, actor_email, actor_role, action, description, metadata)
  values (new.project_id, auth.uid(), (select email from auth.users where id = auth.uid()), public.current_role(),
    v_action, v_text, jsonb_build_object('link', new.id, 'expires_at', new.expires_at, 'sections', new.sections));
  return new;
end $$;
revoke all on function public._status_link_audit() from public, anon, authenticated;
drop trigger if exists status_links_audit on public.status_links;
create trigger status_links_audit after insert or update on public.status_links
  for each row execute function public._status_link_audit();
