-- Eliminar un cliente con sus sellos y recompensas. Devuelve el número de su tarjeta del Wallet para anularla. Se puede ejecutar más de una vez.
begin;

create or replace function public.delete_customer(p_code text) returns text
language plpgsql security definer set search_path = '' as $$
declare v_serial text;
begin
  perform private.require_admin();
  delete from public.customers where code = p_code returning wallet_serial into v_serial;
  if not found then raise exception 'CLIENTE_NO_ENCONTRADO'; end if;
  return v_serial;
end $$;
revoke all on function public.delete_customer(text) from public, anon, authenticated;
grant execute on function public.delete_customer(text) to authenticated;

commit;
