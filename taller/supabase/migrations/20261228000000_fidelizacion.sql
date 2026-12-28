-- Fidelización del taller: clientes, sellos, recompensas y permisos.
--
-- Reglas:
--   · Las tablas solo se pueden LEER, y solo con una cuenta de administrador.
--   · Nadie escribe directamente en ellas: todo pasa por las funciones de abajo,
--     que comprueban quién llama y aplican las reglas del programa.
--   · Un cliente sin cuenta solo puede llamar a get_card() con su código.

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

-- ───────────────────────────── Tablas ─────────────────────────────

create table public.admins (
  user_id    uuid primary key references auth.users (id) on delete restrict,
  name       text not null check (length(btrim(name)) between 1 and 80),
  active     boolean not null default true,
  created_at timestamptz not null default now()
);

-- Código personal: 8 caracteres de un alfabeto de 32 sin 0/O ni 1/I (≈ 1 billón de combinaciones).
create function private.new_code() returns text
language sql volatile set search_path = '' as $$
  select string_agg(
    substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', (get_byte(b.bytes, i) & 31) + 1, 1), '')
  from (select decode(replace(gen_random_uuid()::text, '-', ''), 'hex') as bytes) b,
       unnest(array[0, 1, 2, 3, 4, 5, 10, 11]) as i
$$;

create table public.customers (
  id           uuid primary key default gen_random_uuid(),
  code         text not null unique default private.new_code(),
  name         text not null check (length(name) between 1 and 80),
  plate        text unique check (plate ~ '^[A-Z0-9]{2,12}$'),
  cycle        integer not null default 1 check (cycle >= 1),
  created_at   timestamptz not null default now(),
  created_by   uuid not null references public.admins (user_id),
  operation_id uuid not null unique
);

create table public.stamps (
  id           uuid primary key default gen_random_uuid(),
  customer_id  uuid not null references public.customers (id) on delete cascade,
  cycle        integer not null,
  position     smallint not null check (position between 1 and 4),
  created_at   timestamptz not null default now(),
  created_by   uuid not null references public.admins (user_id),
  operation_id uuid not null unique,
  unique (customer_id, cycle, position)
);
create index stamps_created_at on public.stamps (created_at desc);

create table public.rewards (
  id           uuid primary key default gen_random_uuid(),
  customer_id  uuid not null references public.customers (id) on delete cascade,
  cycle        integer not null,
  unlocked_at  timestamptz not null default now(),
  redeemed_at  timestamptz,
  redeemed_by  uuid references public.admins (user_id),
  operation_id uuid unique,
  unique (customer_id, cycle),
  check (num_nulls(redeemed_at, redeemed_by, operation_id) in (0, 3))
);
create index rewards_redeemed_at on public.rewards (redeemed_at desc);

-- ──────────────────────────── Permisos ────────────────────────────

create function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.admins a where a.user_id = (select auth.uid()) and a.active)
$$;
revoke all on function private.is_admin(), private.new_code() from public;
grant execute on function private.is_admin() to authenticated;

alter table public.admins    enable row level security;
alter table public.customers enable row level security;
alter table public.stamps    enable row level security;
alter table public.rewards   enable row level security;

revoke all on public.admins, public.customers, public.stamps, public.rewards from anon, authenticated;
grant select on public.admins, public.customers, public.stamps, public.rewards to authenticated;

create policy "solo administradores" on public.admins    for select to authenticated using ((select private.is_admin()));
create policy "solo administradores" on public.customers for select to authenticated using ((select private.is_admin()));
create policy "solo administradores" on public.stamps    for select to authenticated using ((select private.is_admin()));
create policy "solo administradores" on public.rewards   for select to authenticated using ((select private.is_admin()));

-- ─────────────────────── Vistas para el panel ───────────────────────
-- security_invoker: respetan las políticas RLS de quien consulta.

create view public.customer_overview with (security_invoker = true) as
  select c.id, c.code, c.name, c.plate, c.cycle, c.created_at,
    (select count(*) from public.stamps s where s.customer_id = c.id and s.cycle = c.cycle)::int as stamps,
    ((select count(*) from public.stamps s where s.customer_id = c.id)
      + (select count(*) from public.rewards r where r.customer_id = c.id and r.redeemed_at is not null))::int as total_changes,
    (select max(s.created_at) from public.stamps s where s.customer_id = c.id) as last_stamp_at,
    exists (select 1 from public.rewards r where r.customer_id = c.id and r.redeemed_at is null) as reward_pending
  from public.customers c;

create view public.activity with (security_invoker = true) as
  select s.id, 'stamp'::text as kind, s.position, s.cycle, s.created_at as at,
         a.name as admin, c.code, c.name as customer, c.plate
    from public.stamps s
    join public.customers c on c.id = s.customer_id
    join public.admins a on a.user_id = s.created_by
  union all
  select r.id, 'redeem'::text, null, r.cycle, r.redeemed_at,
         a.name, c.code, c.name, c.plate
    from public.rewards r
    join public.customers c on c.id = r.customer_id
    join public.admins a on a.user_id = r.redeemed_by
   where r.redeemed_at is not null;

revoke all on public.customer_overview, public.activity from anon, authenticated;
grant select on public.customer_overview, public.activity to authenticated;

-- ──────────────────────────── Funciones ────────────────────────────

create function private.require_admin() returns uuid
language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.is_admin() then
    raise exception 'NO_AUTORIZADO' using errcode = '42501';
  end if;
  return auth.uid();
end $$;
revoke all on function private.require_admin() from public;

create function private.clean_plate(p text) returns text
language sql immutable set search_path = '' as $$
  select nullif(upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')), '')
$$;
create function private.fold(p text) returns text
language sql immutable set search_path = '' as $$
  select translate(lower(p), 'áàäâãéèëêíìïîóòöôõúùüûñç', 'aaaaaeeeeiiiiooooouuuunc')
$$;
revoke all on function private.clean_plate(text), private.fold(text) from public;
grant execute on function private.clean_plate(text), private.fold(text) to authenticated;

-- Tarjeta pública. Única puerta abierta sin iniciar sesión: hace falta el código exacto
-- y solo devuelve lo que el cliente ve en su pantalla.
create function public.get_card(p_code text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'code', c.code,
    'name', split_part(c.name, ' ', 1),
    'plate', c.plate,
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

-- p_operation identifica cada pulsación: repetirla (doble toque, reintento por mala
-- cobertura) devuelve el mismo resultado sin volver a escribir.
create function public.create_customer(p_name text, p_plate text, p_operation uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare v_admin uuid := private.require_admin(); v_code text;
begin
  insert into public.customers (name, plate, created_by, operation_id)
  values (regexp_replace(btrim(p_name), '\s+', ' ', 'g'), private.clean_plate(p_plate), v_admin, p_operation)
  on conflict (operation_id) do nothing
  returning code into v_code;
  if v_code is null then
    select code into v_code from public.customers where operation_id = p_operation;
  end if;
  return v_code;
end $$;

create function public.update_customer(p_code text, p_name text, p_plate text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.require_admin();
  update public.customers
     set name = regexp_replace(btrim(p_name), '\s+', ' ', 'g'), plate = private.clean_plate(p_plate)
   where code = p_code;
  if not found then raise exception 'CLIENTE_NO_ENCONTRADO'; end if;
end $$;

-- p_cycle y p_stamps son lo que el mecánico tenía en pantalla. Si la tarjeta ha cambiado
-- entretanto (otro móvil, otra pestaña), se rechaza en vez de sellar dos veces.
create function public.add_stamp(p_code text, p_operation uuid, p_cycle int, p_stamps int) returns void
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
  if n >= 4 then raise exception 'RECOMPENSA_PENDIENTE'; end if;

  insert into public.stamps (customer_id, cycle, position, created_by, operation_id)
  values (c.id, c.cycle, n + 1, v_admin, p_operation);

  if n + 1 = 4 then
    insert into public.rewards (customer_id, cycle) values (c.id, c.cycle);
  end if;
end $$;

create function public.redeem_reward(p_code text, p_operation uuid, p_cycle int) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_admin uuid := private.require_admin();
  c public.customers;
begin
  select * into c from public.customers where code = p_code for update;
  if not found then raise exception 'CLIENTE_NO_ENCONTRADO'; end if;
  if exists (select 1 from public.rewards where operation_id = p_operation) then return; end if;

  update public.rewards
     set redeemed_at = now(), redeemed_by = v_admin, operation_id = p_operation
   where customer_id = c.id and cycle = p_cycle and redeemed_at is null;
  if not found then raise exception 'RECOMPENSA_NO_DISPONIBLE'; end if;

  update public.customers set cycle = cycle + 1 where id = c.id;
end $$;

-- Búsqueda por nombre (sin distinguir acentos), matrícula o código. Respeta RLS.
create function public.search_customers(p_query text, p_offset int default 0)
returns setof public.customer_overview
language sql stable set search_path = '' as $$
  select o.* from public.customer_overview o
  where position(private.fold(btrim(p_query)) in private.fold(o.name)) > 0
     or position(private.clean_plate(p_query) in o.plate) > 0
     or o.code = private.clean_plate(p_query)
  order by greatest(o.last_stamp_at, o.created_at) desc, o.id
  limit 50 offset greatest(p_offset, 0)
$$;

-- Supabase da permiso de ejecución a todos por defecto: se quita y se concede uno a uno.
revoke all on function
  public.get_card(text), public.create_customer(text, text, uuid), public.update_customer(text, text, text),
  public.add_stamp(text, uuid, int, int), public.redeem_reward(text, uuid, int),
  public.search_customers(text, int)
from public, anon, authenticated;
grant execute on function public.get_card(text) to anon, authenticated;
grant execute on function
  public.create_customer(text, text, uuid), public.update_customer(text, text, text),
  public.add_stamp(text, uuid, int, int), public.redeem_reward(text, uuid, int),
  public.search_customers(text, int)
to authenticated;

-- Alta de administradores. Solo se puede ejecutar desde el editor SQL de Supabase:
--   select private.make_admin('correo@taller.es', 'Nombre');
create function private.make_admin(p_email text, p_name text) returns void
language plpgsql set search_path = '' as $$
declare v_id uuid;
begin
  select id into v_id from auth.users where lower(email) = lower(btrim(p_email));
  if v_id is null then
    raise exception 'No hay ningún usuario con el correo %. Créalo antes en Authentication → Users.', p_email;
  end if;
  insert into public.admins (user_id, name) values (v_id, p_name)
  on conflict (user_id) do update set name = excluded.name, active = true;
end $$;
revoke all on function private.make_admin(text, text) from public;
