-- Tarjeta de Apple Wallet y Google Wallet: se guarda solo su número de serie. Se puede ejecutar más de una vez.
begin;

alter table public.customers add column if not exists wallet_serial text check (wallet_serial ~ '^[A-Za-z0-9-]{8,64}$');

-- Guarda el número la primera vez y devuelve siempre el que vale, aunque dos móviles lo intenten a la vez.
create or replace function public.set_wallet(p_code text, p_serial text) returns text
language plpgsql security definer set search_path = '' as $$
declare v text;
begin
  perform private.require_admin();
  update public.customers set wallet_serial = coalesce(wallet_serial, p_serial) where code = p_code
  returning wallet_serial into v;
  if not found then raise exception 'CLIENTE_NO_ENCONTRADO'; end if;
  return v;
end $$;
revoke all on function public.set_wallet(text, text) from public, anon, authenticated;
grant execute on function public.set_wallet(text, text) to authenticated;

create or replace function public.get_card(p_code text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'code', c.code,
    'name', split_part(c.name, ' ', 1),
    'plate', c.plate,
    'wallet', c.wallet_serial,
    'stamps', (select count(*) from public.stamps s where s.customer_id = c.id and s.cycle = c.cycle),
    'history', coalesce((
      select jsonb_agg(jsonb_build_object('kind', h.kind, 'at', h.at) order by h.at desc)
      from (
        select 'stamp' as kind, s.created_at as at from public.stamps s where s.customer_id = c.id
        union all
        select 'redeem', r.redeemed_at from public.rewards r
         where r.customer_id = c.id and r.redeemed_at is not null
      ) h), '[]'::jsonb))
  from public.customers c
  where c.code = upper(p_code)
$$;

commit;
