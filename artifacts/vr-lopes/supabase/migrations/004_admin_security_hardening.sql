create table if not exists public.admin_sessions (
  session_hash text primary key check (length(session_hash) = 64),
  created_at timestamptz not null default timezone('utc', now()),
  expires_at timestamptz not null,
  last_seen_at timestamptz,
  revoked_at timestamptz
);

create index if not exists admin_sessions_expires_at_idx
  on public.admin_sessions (expires_at);

create table if not exists public.security_rate_limits (
  scope text not null check (length(scope) between 1 and 80),
  key_hash text not null check (length(key_hash) = 64),
  attempts integer not null default 0 check (attempts >= 0),
  first_attempt_at timestamptz not null default timezone('utc', now()),
  blocked_until timestamptz,
  updated_at timestamptz not null default timezone('utc', now()),
  primary key (scope, key_hash)
);

alter table public.admin_sessions enable row level security;
alter table public.security_rate_limits enable row level security;

revoke all on table public.admin_sessions from public, anon, authenticated;
revoke all on table public.security_rate_limits from public, anon, authenticated;
grant all on table public.admin_sessions to service_role;
grant all on table public.security_rate_limits to service_role;

create or replace function public.consume_security_rate_limit(
  p_scope text,
  p_key_hash text,
  p_max_attempts integer,
  p_window_seconds integer
)
returns table (allowed boolean, retry_after_seconds integer)
language plpgsql
set search_path = public
as $$
declare
  current_row public.security_rate_limits%rowtype;
  now_at timestamptz := clock_timestamp();
  next_attempts integer;
  next_blocked_until timestamptz;
begin
  if p_scope is null or length(p_scope) not between 1 and 80
    or p_key_hash is null or length(p_key_hash) <> 64
    or p_max_attempts < 1 or p_window_seconds < 1 then
    raise exception 'invalid security rate limit arguments';
  end if;

  insert into public.security_rate_limits (scope, key_hash)
  values (p_scope, p_key_hash)
  on conflict (scope, key_hash) do nothing;

  select *
    into current_row
    from public.security_rate_limits
   where scope = p_scope and key_hash = p_key_hash
   for update;

  if current_row.blocked_until is not null and current_row.blocked_until > now_at then
    return query select false,
      greatest(1, ceil(extract(epoch from current_row.blocked_until - now_at))::integer);
    return;
  end if;

  if current_row.first_attempt_at <= now_at - make_interval(secs => p_window_seconds)
     or (current_row.blocked_until is not null and current_row.blocked_until <= now_at) then
    next_blocked_until := case
      when 1 >= p_max_attempts
        then now_at + make_interval(secs => p_window_seconds)
      else null
    end;
    update public.security_rate_limits
       set attempts = 1,
           first_attempt_at = now_at,
           blocked_until = next_blocked_until,
           updated_at = now_at
     where scope = p_scope and key_hash = p_key_hash;
    return query select true, 0;
    return;
  end if;

  if current_row.attempts >= p_max_attempts then
    next_blocked_until := now_at + make_interval(secs => p_window_seconds);
    update public.security_rate_limits
       set blocked_until = next_blocked_until,
           updated_at = now_at
     where scope = p_scope and key_hash = p_key_hash;
    return query select false, p_window_seconds;
    return;
  end if;

  next_attempts := current_row.attempts + 1;
  next_blocked_until := case
    when next_attempts >= p_max_attempts
      then now_at + make_interval(secs => p_window_seconds)
    else null
  end;

  update public.security_rate_limits
     set attempts = next_attempts,
         blocked_until = next_blocked_until,
         updated_at = now_at
   where scope = p_scope and key_hash = p_key_hash;

  return query select true, 0;
end;
$$;

create or replace function public.clear_security_rate_limit(
  p_scope text,
  p_key_hash text
)
returns void
language sql
set search_path = public
as $$
  delete from public.security_rate_limits
   where scope = p_scope and key_hash = p_key_hash;
$$;

revoke all on function public.consume_security_rate_limit(text, text, integer, integer)
  from public, anon, authenticated;
revoke all on function public.clear_security_rate_limit(text, text)
  from public, anon, authenticated;
grant execute on function public.consume_security_rate_limit(text, text, integer, integer)
  to service_role;
grant execute on function public.clear_security_rate_limit(text, text)
  to service_role;

update storage.buckets
   set file_size_limit = 8388608,
       allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']::text[]
 where id = 'project-images';
