-- Brío Premium. Ejecuta esto entero en el editor SQL. Se puede repetir sin perder nada.
create table if not exists public.foto_uso (
  usuario uuid not null references auth.users (id) on delete cascade,
  dia date not null,
  n int not null default 0,
  primary key (usuario, dia)
);
alter table public.foto_uso enable row level security;
revoke all on public.foto_uso from anon, authenticated;

create table if not exists public.coach_uso (
  usuario uuid not null references auth.users (id) on delete cascade,
  dia date not null,
  n int not null default 0,
  primary key (usuario, dia)
);
alter table public.coach_uso enable row level security;
revoke all on public.coach_uso from anon, authenticated;

-- Quién es Premium y hasta cuándo. Solo lo escribe la función "pago"; cada persona puede leer lo suyo
create table if not exists public.premium (
  usuario uuid primary key references auth.users (id) on delete cascade,
  cliente text unique,
  suscripcion text,
  estado text not null default 'ninguno',
  hasta timestamptz,
  cancela boolean not null default false,
  actualizado timestamptz not null default now()
);
alter table public.premium enable row level security;
revoke all on public.premium from anon, authenticated;
grant select, insert, update on public.premium to service_role;

-- Regalos: un código da Premium a una sola persona. Los códigos solo están en la base de datos
create table if not exists public.regalo (
  codigo text primary key check (length(codigo) >= 12),
  nota text,
  usuario uuid unique references auth.users (id) on delete set null,
  usado timestamptz
);
alter table public.regalo enable row level security;
revoke all on public.regalo from anon, authenticated;

create or replace function public.canjear(c text) returns boolean language plpgsql security definer set search_path = '' as $$
declare yo uuid := auth.uid();
begin
  if yo is null then raise exception 'sin sesion'; end if;
  if exists (select 1 from public.regalo where usuario = yo) then return true; end if;
  update public.regalo set usuario = yo, usado = now() where codigo = c and usuario is null;
  return found;
end $$;
revoke all on function public.canjear(text) from public, anon;
grant execute on function public.canjear(text) to authenticated;

create or replace function public.es_premium(quien uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.premium p where p.usuario = quien and p.estado in ('active', 'trialing') and p.hasta > now())
    or exists (select 1 from public.regalo r where r.usuario = quien)
$$;
revoke all on function public.es_premium(uuid) from public, anon, authenticated;

-- Fotos: 3 en total gratis, 10 al día con Premium, 1000 al día entre todos. Coach: 5 en total, 30 al día, 1000 entre todos
create or replace function public.mi_plan() returns json language plpgsql stable security definer set search_path = '' as $$
declare yo uuid := auth.uid(); hoy date := (now() at time zone 'Europe/Madrid')::date; pre boolean; usadas int; charla int; f public.premium;
begin
  if yo is null then raise exception 'sin sesion'; end if;
  pre := public.es_premium(yo);
  select * into f from public.premium where usuario = yo;
  select coalesce(sum(n), 0) into usadas from public.foto_uso where usuario = yo and (not pre or dia = hoy);
  select coalesce(sum(n), 0) into charla from public.coach_uso where usuario = yo and (not pre or dia = hoy);
  return json_build_object('premium', pre, 'regalo', exists (select 1 from public.regalo r where r.usuario = yo), 'hasta', f.hasta, 'cancela', coalesce(f.cancela, false), 'cliente', f.cliente is not null,
    'pendiente', coalesce(f.estado in ('active', 'trialing', 'past_due', 'unpaid', 'incomplete', 'paused'), false),
    'quedan', greatest(0, case when pre then 10 else 3 end - usadas),
    'coach', greatest(0, case when pre then 30 else 5 end - charla));
end $$;
revoke all on function public.mi_plan() from public, anon;
grant execute on function public.mi_plan() to authenticated;

-- Apunta una foto y dice cuántas quedan. -1: Premium sin fotos hoy; -2: tope de todos; -3: prueba gastada
create or replace function public.usar_foto() returns int language plpgsql security definer set search_path = '' as $$
declare yo uuid := auth.uid(); hoy date := (now() at time zone 'Europe/Madrid')::date; pre boolean; mias int; todas int; tope int;
begin
  if yo is null then raise exception 'sin sesion'; end if;
  perform pg_advisory_xact_lock(727401);
  pre := public.es_premium(yo); tope := case when pre then 10 else 3 end;
  select coalesce(sum(n), 0) into mias from public.foto_uso where usuario = yo and (not pre or dia = hoy);
  if mias >= tope then return case when pre then -1 else -3 end; end if;
  select coalesce(sum(n), 0) into todas from public.foto_uso where dia = hoy;
  if todas >= 1000 then return -2; end if;
  insert into public.foto_uso (usuario, dia, n) values (yo, hoy, 1)
    on conflict (usuario, dia) do update set n = public.foto_uso.n + 1;
  return tope - 1 - mias;
end $$;
revoke all on function public.usar_foto() from public, anon;
grant execute on function public.usar_foto() to authenticated;

-- Apunta un mensaje al coach y dice cuántas quedan. -1: Premium sin mensajes hoy; -2: tope de todos; -3: prueba gastada
create or replace function public.usar_coach() returns int language plpgsql security definer set search_path = '' as $$
declare yo uuid := auth.uid(); hoy date := (now() at time zone 'Europe/Madrid')::date; pre boolean; mias int; todas int; tope int;
begin
  if yo is null then raise exception 'sin sesion'; end if;
  perform pg_advisory_xact_lock(727402);
  pre := public.es_premium(yo); tope := case when pre then 30 else 5 end;
  select coalesce(sum(n), 0) into mias from public.coach_uso where usuario = yo and (not pre or dia = hoy);
  if mias >= tope then return case when pre then -1 else -3 end; end if;
  select coalesce(sum(n), 0) into todas from public.coach_uso where dia = hoy;
  if todas >= 1000 then return -2; end if;
  insert into public.coach_uso (usuario, dia, n) values (yo, hoy, 1)
    on conflict (usuario, dia) do update set n = public.coach_uso.n + 1;
  return tope - 1 - mias;
end $$;
revoke all on function public.usar_coach() from public, anon;
grant execute on function public.usar_coach() to authenticated;

-- No se puede borrar la cuenta con una suscripción viva: se seguiría cobrando
create or replace function public.borrar_cuenta() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin sesion'; end if;
  if exists (select 1 from public.premium p where p.usuario = auth.uid() and p.estado in ('active', 'trialing', 'past_due', 'unpaid', 'incomplete', 'paused')) then
    raise exception 'premium activo';
  end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.borrar_cuenta() from public, anon;
grant execute on function public.borrar_cuenta() to authenticated;
notify pgrst, 'reload schema';
