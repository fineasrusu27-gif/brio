-- Brío: cuenta las fotos con IA. Máximo 5 al día por persona y 100 entre todos.
create table if not exists public.foto_uso (
  usuario uuid not null references auth.users (id) on delete cascade,
  dia date not null,
  n int not null default 0,
  primary key (usuario, dia)
);
alter table public.foto_uso enable row level security;
revoke all on public.foto_uso from anon, authenticated;

-- Apunta una foto y dice cuántas quedan hoy; -1 si no quedan suyas, -2 si se ha llegado al tope de todos
create or replace function public.usar_foto() returns int language plpgsql security definer set search_path = '' as $$
declare yo uuid := auth.uid(); hoy date := (now() at time zone 'Europe/Madrid')::date; mias int; todas int;
begin
  if yo is null then raise exception 'sin sesion'; end if;
  perform pg_advisory_xact_lock(727401);
  delete from public.foto_uso where dia < hoy - 40;
  select coalesce(sum(n) filter (where usuario = yo), 0), coalesce(sum(n), 0) into mias, todas from public.foto_uso where dia = hoy;
  if mias >= 5 then return -1; end if;
  if todas >= 100 then return -2; end if;
  insert into public.foto_uso (usuario, dia, n) values (yo, hoy, 1)
    on conflict (usuario, dia) do update set n = public.foto_uso.n + 1;
  return 4 - mias;
end $$;
revoke all on function public.usar_foto() from public, anon;
grant execute on function public.usar_foto() to authenticated;
notify pgrst, 'reload schema';
