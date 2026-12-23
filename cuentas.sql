-- Brío: guarda los datos de cada persona en su cuenta. Se puede ejecutar más de una vez.
create table if not exists public.datos (
  usuario uuid not null default auth.uid() references auth.users (id) on delete cascade,
  clave text not null check (clave ~ '^(profile|plan|chat|d-[0-9]{4}-[0-9]{2}-[0-9]{2})$'),
  valor jsonb check (octet_length(valor::text) <= 200000),
  actualizado timestamptz not null default now(),
  primary key (usuario, clave)
);

-- Cada persona solo puede ver y tocar lo suyo; sin cuenta no se ve nada
alter table public.datos enable row level security;
revoke all on public.datos from anon, authenticated;
grant select, insert, update, delete on public.datos to authenticated;
drop policy if exists "solo lo mio" on public.datos;
create policy "solo lo mio" on public.datos for all to authenticated
  using ((select auth.uid()) = usuario) with check ((select auth.uid()) = usuario);

-- La hora la pone el servidor, y hay un tope de filas por persona
create or replace function public.datos_antes() returns trigger language plpgsql set search_path = '' as $$
begin
  new.actualizado := clock_timestamp();
  if tg_op = 'INSERT'
     and not exists (select 1 from public.datos d where d.usuario = new.usuario and d.clave = new.clave)
     and (select count(*) from public.datos d where d.usuario = new.usuario) >= 4000 then
    raise exception 'limite de datos';
  end if;
  return new;
end $$;
drop trigger if exists datos_antes on public.datos;
create trigger datos_antes before insert or update on public.datos
  for each row execute function public.datos_antes();

-- Borrar la propia cuenta borra también todos sus datos
create or replace function public.borrar_cuenta() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin sesion'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.borrar_cuenta() from public, anon;
grant execute on function public.borrar_cuenta() to authenticated;

notify pgrst, 'reload schema';
