-- Alta por el propio cliente desde el QR del mostrador. Nombre y matrícula opcionales. Se puede ejecutar más de una vez.
begin;

-- Sin created_by: la tarjeta la creó el cliente, no un administrador
alter table public.customers alter column created_by drop not null;
create unique index if not exists customers_wallet_serial on public.customers (wallet_serial);

-- Solo crea tarjetas vacías. p_operation hace que un doble toque no cree dos.
create or replace function public.join_program(p_name text, p_plate text, p_operation uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_code text;
  v_name text := left(regexp_replace(btrim(coalesce(p_name, '')), '\s+', ' ', 'g'), 80);
begin
  select code into v_code from public.customers where operation_id = p_operation and created_by is null;
  if found then return v_code; end if;
  if (select count(*) from public.customers where created_by is null and created_at > now() - interval '1 hour') >= 40 then
    raise exception 'DEMASIADAS_ALTAS';
  end if;
  v_code := private.new_code();
  insert into public.customers (code, name, plate, operation_id)
  values (v_code, coalesce(nullif(v_name, ''), 'Cliente ' || left(v_code, 4)), private.clean_plate(p_plate), p_operation);
  return v_code;
end $$;

-- Quien acaba de darse de alta (y conoce su operación) puede enlazar su tarjeta del Wallet, una sola vez.
create or replace function public.claim_wallet(p_operation uuid, p_serial text) returns void
language sql security definer set search_path = '' as $$
  update public.customers set wallet_serial = p_serial
   where operation_id = p_operation and created_by is null and wallet_serial is null
$$;

revoke all on function public.join_program(text, text, uuid), public.claim_wallet(uuid, text) from public, anon, authenticated;
grant execute on function public.join_program(text, text, uuid), public.claim_wallet(uuid, text) to anon, authenticated;

commit;
