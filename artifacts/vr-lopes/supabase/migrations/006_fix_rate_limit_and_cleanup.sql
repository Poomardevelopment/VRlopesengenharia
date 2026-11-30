-- Corrige a ausência de `return;` na função `consume_security_rate_limit`,
-- garante que bloqueios ativos sejam respeitados antes do reset de janela
-- e adiciona limpeza de sessões expiradas e registros antigos de rate limit.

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

create or replace function public.purge_expired_security_records()
returns void
language plpgsql
set search_path = public
as $$
declare
  now_at timestamptz := timezone('utc', now());
begin
  delete from public.admin_sessions
   where expires_at < now_at - interval '7 days'
      or (revoked_at is not null and revoked_at < now_at - interval '7 days');

  delete from public.security_rate_limits
   where updated_at < now_at - interval '24 hours'
     and (blocked_until is null or blocked_until < now_at);
end;
$$;

revoke all on function public.consume_security_rate_limit(text, text, integer, integer)
  from public, anon, authenticated;
revoke all on function public.purge_expired_security_records()
  from public, anon, authenticated;
grant execute on function public.consume_security_rate_limit(text, text, integer, integer)
  to service_role;
grant execute on function public.purge_expired_security_records()
  to service_role;
