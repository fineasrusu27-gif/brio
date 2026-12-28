-- Tres cambios pagados y el cuarto es gratis: la recompensa se desbloquea con el tercer sello.
begin;

alter table public.stamps drop constraint stamps_position_check;
alter table public.stamps add constraint stamps_position_check check (position between 1 and 3);

create or replace function public.add_stamp(p_code text, p_operation uuid, p_cycle int, p_stamps int) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_admin uuid := private.require_admin();
  c public.customers;
  n int;
begin
  select * into c from public.customers where code = p_code for update;
  if not found then raise exception 'CLIENTE_NO_ENCONTRADO'; end if;
  if exists (select 1 from public.stamps where operation_id = p_operation) then return; end if;

  select count(*) into n from public.stamps where customer_id = c.id and cycle = c.cycle;
  if c.cycle is distinct from p_cycle or n is distinct from p_stamps then
    raise exception 'TARJETA_CAMBIADA';
  end if;
  if n >= 3 then raise exception 'RECOMPENSA_PENDIENTE'; end if;

  insert into public.stamps (customer_id, cycle, position, created_by, operation_id)
  values (c.id, c.cycle, n + 1, v_admin, p_operation);

  if n + 1 = 3 then
    insert into public.rewards (customer_id, cycle) values (c.id, c.cycle);
  end if;
end $$;

commit;
