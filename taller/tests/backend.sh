#!/usr/bin/env bash
# Levanta en local las mismas piezas que usa Supabase (Postgres, Auth y API) y aplica la migración.
#   tests/backend.sh up | down
set -euo pipefail
cd "$(dirname "$0")/.."
PRE=taller-test
down() { docker rm -f $PRE-db $PRE-auth $PRE-rest >/dev/null 2>&1 || true; docker network rm $PRE >/dev/null 2>&1 || true; }
down
[ "${1:-up}" = down ] && exit 0

export SECRET=secreto-solo-para-pruebas-locales-0123456789 PW=postgres
docker network create $PRE >/dev/null
docker run -d --name $PRE-db --network $PRE -e POSTGRES_PASSWORD=$PW -e JWT_SECRET=$SECRET supabase/postgres:15.8.1.085 >/dev/null
sql() { docker exec -i -e PGPASSWORD=$PW $PRE-db psql -v ON_ERROR_STOP=1 -qX -h 127.0.0.1 -U "$1" -d postgres; }
# El primer arranque ejecuta los scripts de inicio y reinicia: solo TCP indica que ha terminado
for _ in $(seq 60); do echo 'select 1' | sql supabase_admin >/dev/null 2>&1 && break; sleep 1; done
echo "alter role supabase_auth_admin password '$PW'; alter role authenticator password '$PW';" | sql supabase_admin

docker run -d --name $PRE-auth --network $PRE -p 127.0.0.1:55401:9999 \
  -e GOTRUE_API_HOST=0.0.0.0 -e GOTRUE_API_PORT=9999 -e API_EXTERNAL_URL=http://localhost:55400 -e GOTRUE_SITE_URL=http://localhost \
  -e GOTRUE_DB_DRIVER=postgres -e GOTRUE_DB_DATABASE_URL="postgres://supabase_auth_admin:$PW@$PRE-db:5432/postgres" \
  -e GOTRUE_JWT_SECRET=$SECRET -e GOTRUE_JWT_EXP=3600 -e GOTRUE_JWT_AUD=authenticated -e GOTRUE_JWT_ADMIN_ROLES=service_role \
  -e GOTRUE_JWT_DEFAULT_GROUP_NAME=authenticated -e GOTRUE_EXTERNAL_EMAIL_ENABLED=true -e GOTRUE_MAILER_AUTOCONFIRM=true \
  supabase/gotrue:v2.170.0 >/dev/null
for _ in $(seq 60); do curl -fs localhost:55401/health >/dev/null && break; sleep .5; done

for f in supabase/migrations/*.sql; do sql postgres < "$f"; done

docker run -d --name $PRE-rest --network $PRE -p 127.0.0.1:55402:3000 \
  -e PGRST_DB_URI="postgres://authenticator:$PW@$PRE-db:5432/postgres" -e PGRST_DB_SCHEMAS=public \
  -e PGRST_DB_ANON_ROLE=anon -e PGRST_JWT_SECRET=$SECRET postgrest/postgrest:v12.2.3 >/dev/null

for u in ana@taller.test luis@taller.test intruso@taller.test; do
  curl -fs localhost:55401/signup -H 'content-type: application/json' -d "{\"email\":\"$u\",\"password\":\"clave-de-prueba\"}" >/dev/null
done
echo "select private.make_admin('ana@taller.test', 'Ana'); select private.make_admin('luis@taller.test', 'Luis');" | sql postgres >/dev/null
for _ in $(seq 60); do curl -fs localhost:55402/ >/dev/null && break; sleep .5; done
echo "Backend de pruebas listo"
