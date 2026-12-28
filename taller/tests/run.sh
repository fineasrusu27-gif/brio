#!/usr/bin/env bash
# Pruebas completas en local. Necesita Docker, ffmpeg y Playwright con Chromium.
set -euo pipefail
cd "$(dirname "$0")/.."
trap 'bash tests/backend.sh down; rm -rf dist-test' EXIT
bash tests/backend.sh up & b=$!
VITE_SUPABASE_URL=http://localhost:55400 VITE_SUPABASE_ANON_KEY=$(node tests/gateway.mjs anon) VITE_WORKSHOP_NAME="Taller Norte" VITE_PUBLIC_URL= \
  npx vite build --outDir dist-test --logLevel error
wait $b
node -e "import('./tests/gateway.mjs').then((g) => g.api())" & g=$!
export GATEWAY_UP=1
node --test tests/api.test.mjs tests/wallet.test.mjs & a=$!
code=0
node --test --test-concurrency=4 tests/e2e.test.mjs || code=1
wait $a || code=1
kill $g
exit $code
