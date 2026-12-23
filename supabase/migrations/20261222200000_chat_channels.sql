-- Avisos no Teams e no Slack. O endereço do canal é um segredo: tabela sem nenhuma permissão para o cliente;
-- só o administrador grava/apaga (funções abaixo) e só a função de borda chat-notify lê.
-- Reversão: select cron.unschedule('pmo-chat'); reaplicar enqueue_notification de 20261023100500; drop table public.chat_outbox, public.chat_channels;
--           drop function public.chat_channel_save(text, text, boolean, text[], text[]), public.chat_channel_delete(text), public.chat_channel_list();

create table if not exists public.chat_channels (
  kind text primary key check (kind in ('slack','teams')),
  url text not null check (length(url) <= 1000),
  enabled boolean not null default true,
  events text[] not null default '{}',
  projects text[] not null default '{}',
  last_ok_at timestamptz,
  last_error text,
  last_digest_on date,
  updated_by uuid,
  updated_at timestamptz not null default now(),
  constraint chat_channels_url check ((kind = 'slack' and url ~ '^https://hooks\.slack\.com/services/[A-Za-z0-9/_-]+$') or (kind = 'teams' and url ~ '^https://([a-z0-9-]+\.)+(logic\.azure\.com|powerplatform\.com|webhook\.office\.com)(:443)?/[^ "<>]*$'))
);
alter table public.chat_channels enable row level security;
revoke all on public.chat_channels from anon, authenticated;

create table if not exists public.chat_outbox (
  id bigint generated always as identity primary key,
  kind text not null references public.chat_channels(kind) on delete cascade,
  project_id text not null references public.projects(id) on delete cascade,
  event text not null,
  title text not null,
  detail text,
  dedupe_key text not null,
  created_at timestamptz not null default now(),
  sent_at timestamptz,
  attempts int not null default 0,
  unique (kind, dedupe_key)
);
create index if not exists chat_outbox_pending_idx on public.chat_outbox(created_at) where sent_at is null;
alter table public.chat_outbox enable row level security;
revoke all on public.chat_outbox from anon, authenticated;

create or replace function public.chat_channel_save(p_kind text, p_url text, p_enabled boolean, p_events text[], p_projects text[])
returns void language plpgsql security definer set search_path = public as $$
declare v_url text := nullif(btrim(coalesce(p_url, '')), '');
begin
  if coalesce(public.current_role(), '') <> 'admin' then raise exception 'Somente o Administrador configura o Teams e o Slack.'; end if;
  if p_kind not in ('slack','teams') then raise exception 'Canal desconhecido.'; end if;
  if v_url is null then select url into v_url from public.chat_channels where kind = p_kind; end if;
  if v_url is null then raise exception 'Informe o endereço do canal.'; end if;
  begin
    insert into public.chat_channels (kind, url, enabled, events, projects, updated_by)
    values (p_kind, v_url, coalesce(p_enabled, true),
      array(select e from unnest(coalesce(p_events, '{}')) e where e in ('decisao_critica','farol_vermelho','risco_alto','resumo_diario')),
      array(select x.id from public.projects x where x.id = any(coalesce(p_projects, '{}'))), auth.uid())
    on conflict (kind) do update set url = excluded.url, enabled = excluded.enabled, events = excluded.events, projects = excluded.projects,
      updated_by = excluded.updated_by, updated_at = now(), last_error = null;
  exception when check_violation then
    raise exception 'Endereço não reconhecido: cole o webhook gerado pelo %.', case p_kind when 'slack' then 'Slack (https://hooks.slack.com/services/…)' else 'Teams (fluxo “Quando uma solicitação de webhook do Teams é recebida”)' end;
  end;
  insert into public.audit_log (project_id, actor_id, actor_email, actor_role, action, description, metadata)
  values ('org', auth.uid(), (select email from auth.users where id = auth.uid()), public.current_role(), 'chat_channel_save',
    'Canal ' || p_kind || ' configurado', jsonb_build_object('kind', p_kind, 'projects', coalesce(array_length(p_projects, 1), 0), 'enabled', coalesce(p_enabled, true)));
end $$;

create or replace function public.chat_channel_delete(p_kind text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(public.current_role(), '') <> 'admin' then raise exception 'Somente o Administrador configura o Teams e o Slack.'; end if;
  delete from public.chat_channels where kind = p_kind;
  if found then
    insert into public.audit_log (project_id, actor_id, actor_email, actor_role, action, description, metadata)
    values ('org', auth.uid(), (select email from auth.users where id = auth.uid()), public.current_role(), 'chat_channel_delete', 'Canal ' || p_kind || ' removido', jsonb_build_object('kind', p_kind));
  end if;
end $$;

-- Devolve tudo MENOS o endereço
create or replace function public.chat_channel_list()
returns table (kind text, enabled boolean, events text[], projects text[], last_ok_at timestamptz, last_error text)
language sql security definer set search_path = public as $$
  select c.kind, c.enabled, c.events, c.projects, c.last_ok_at, c.last_error from public.chat_channels c
   where coalesce(public.current_role(), '') = 'admin'
$$;

revoke all on function public.chat_channel_save(text, text, boolean, text[], text[]) from public, anon;
revoke all on function public.chat_channel_delete(text) from public, anon;
revoke all on function public.chat_channel_list() from public, anon;
grant execute on function public.chat_channel_save(text, text, boolean, text[], text[]) to authenticated;
grant execute on function public.chat_channel_delete(text) to authenticated;
grant execute on function public.chat_channel_list() to authenticated;

create or replace function public.enqueue_notification(
  p_event text, p_project text, p_title text, p_detail text, p_key text
) returns int
language plpgsql security definer set search_path = public as $$
declare s public.messaging_settings; r public.message_recipients; n int := 0;
begin
  -- Canais do Teams/Slack não dependem da chave geral de WhatsApp/e-mail
  insert into public.chat_outbox (kind, project_id, event, title, detail, dedupe_key)
  select c.kind, p_project, p_event, p_title, p_detail, p_key from public.chat_channels c
   where c.enabled and p_event = any(c.events) and p_project = any(c.projects)
  on conflict do nothing;
  select * into s from public.messaging_settings where id = 1;
  if s.id is null or not s.enabled then return 0; end if;
  for r in
    select mr.* from public.message_recipients mr
      join public.message_recipient_projects mp on mp.recipient_id = mr.id and mp.project_id = p_project
     where mr.active and p_event = any(mr.events)
  loop
    if s.whatsapp_enabled and r.whatsapp is not null and r.whatsapp_status = 'ativo' then
      insert into public.notification_outbox (recipient_id, channel, event_type, project_id, title, detail, dedupe_key)
      values (r.id, 'whatsapp', p_event, p_project, p_title, p_detail, p_key) on conflict do nothing;
      if found then n := n + 1; end if;
    end if;
    if s.email_enabled and r.email is not null and r.email_status = 'ativo' then
      insert into public.notification_outbox (recipient_id, channel, event_type, project_id, title, detail, dedupe_key)
      values (r.id, 'email', p_event, p_project, p_title, p_detail, p_key) on conflict do nothing;
      if found then n := n + 1; end if;
    end if;
  end loop;
  return n;
end $$;
revoke all on function public.enqueue_notification(text, text, text, text, text) from public, anon, authenticated;

select cron.unschedule(jobid) from cron.job where jobname = 'pmo-chat';
select cron.schedule('pmo-chat', '*/2 * * * *', $$select private.call_function('chat-notify')$$);
