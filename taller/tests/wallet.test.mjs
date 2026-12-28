import { createClient } from '@supabase/supabase-js'
import assert from 'node:assert/strict'
import { randomUUID as uuid } from 'node:crypto'
import { after, before, test } from 'node:test'
import worker from '../worker/index.js'
import { ANON, API, passes, provider, web } from './gateway.mjs'

const SITE = 'http://localhost:55411'
const servers = []
let ana, token, intruder
const login = async (u) => {
  const c = createClient(API, ANON, { auth: { persistSession: false, autoRefreshToken: false } })
  const { data } = await c.auth.signInWithPassword({ email: `${u}@taller.test`, password: 'clave-de-prueba' })
  return [c, data.session.access_token]
}
before(async () => {
  servers.push(provider(), web('dist-test', { WALLETWALLET_KEY: 'ww_live_prueba', port: 55411 }), web('dist-test', { port: 55412 }))
  ;[ana, token] = await login('ana')
  ;[, intruder] = await login('intruso')
})
after(() => servers.forEach((s) => { s.closeAllConnections(); s.close() }))

const ok = ({ data, error }) => { assert.ifError(error); return data }
const sync = (code, t = token, site = SITE) => fetch(`${site}/api/wallet/${code}`, { method: 'POST', headers: t ? { authorization: `Bearer ${t}` } : {} })
const open = (path) => fetch(SITE + path, { redirect: 'manual' })
const create = async () => ok(await ana.rpc('create_customer', { p_name: 'Marta Díaz', p_plate: '', p_operation: uuid() }))
const stamp = async (code, cycle, n) => ok(await ana.rpc('add_stamp', { p_code: code, p_operation: uuid(), p_cycle: cycle, p_stamps: n }))
const serialOf = async (code) => ok(await ana.rpc('get_card', { p_code: code })).wallet

test('la tarjeta del Wallet se crea, sigue los sellos y no gasta de más', async () => {
  const code = await create()
  assert.equal((await open(`/cliente/${code}`)).status, 200, 'sin Wallet todavía: tarjeta web')
  assert.equal((await sync(code)).status, 200)
  const serial = await serialOf(code)
  const pass = () => passes.get(serial)
  assert.equal(pass().body.barcodeValue, `http://localhost:55410/cliente/${code}`)
  assert.equal(pass().body.secondaryFields.at(-1).value, 'Mai ai 3 schimburi')

  const r = await open(`/cliente/${code.toLowerCase()}`)
  assert.equal(r.status, 302)
  assert.equal(r.headers.get('location'), `https://pass.walletwallet.dev/p/${serial}`)
  const android = await fetch(`${SITE}/cliente/${code}`, { redirect: 'manual', headers: { 'user-agent': 'Mozilla/5.0 (Linux; Android 16)' } })
  assert.equal(android.headers.get('location'), `https://api.walletwallet.dev/api/passes/${serial}/google`)
  assert.equal((await open(`/cliente/${code}?web`)).status, 200)

  await sync(code)
  assert.equal(pass().writes, 1, 'sin cambios no cuenta')
  assert.equal(r.headers.get('x-wallet'), 'igual')
  passes.set(serial, { writes: 1, body: { viejo: true } })
  assert.equal((await open(`/cliente/${code}`)).headers.get('x-wallet'), 'actualizada')
  assert.equal(pass().body.barcodeValue, `http://localhost:55410/cliente/${code}`)
  for (let n = 0; n < 3; n++) { await stamp(code, 1, n); await sync(code) }
  assert.equal(pass().body.secondaryFields.at(-1).value, 'Schimb gratuit!')
  assert.equal(pass().body.primaryFields[0].value.replace(/\s+/g, ''), '●●●★')
  ok(await ana.rpc('redeem_reward', { p_code: code, p_operation: uuid(), p_cycle: 1 }))
  await sync(code)
  assert.equal(pass().body.secondaryFields.at(-1).value, 'Mai ai 3 schimburi')
  assert.equal(await serialOf(code), serial, 'es siempre la misma tarjeta')
})

test('la consulta diaria llega a la base de datos', async () => {
  await worker.scheduled({}, { SUPABASE_URL: API, SUPABASE_KEY: ANON })
  await assert.rejects(worker.scheduled({}, { SUPABASE_URL: 'http://localhost:1', SUPABASE_KEY: ANON }))
})

test('eliminar borra todo y anula el Wallet, solo desde el taller', async () => {
  const code = await create()
  await stamp(code, 1, 0)
  await sync(code)
  const serial = await serialOf(code)
  const remove = (t) => fetch(`${SITE}/api/wallet/${code}`, { method: 'DELETE', headers: t ? { authorization: `Bearer ${t}` } : {} })
  assert.equal((await remove(null)).status, 401)
  assert.equal((await remove(intruder)).status, 400)
  assert.ok(passes.has(serial))
  assert.equal((await remove(token)).status, 200)
  assert.equal(passes.has(serial), false)
  assert.equal(ok(await ana.rpc('get_card', { p_code: code })), null)
  assert.deepEqual(ok(await ana.from('activity').select('*').eq('code', code)), [])
  assert.match((await (await remove(token)).json()).error, /CLIENTE_NO_ENCONTRADO/)
})

test('solo el taller puede crear o actualizar tarjetas', async () => {
  const code = await create()
  assert.equal((await sync(code, null)).status, 401)
  assert.equal((await sync(code, intruder)).status, 403)
  assert.equal((await sync(code, 'falso')).status, 403)
  assert.equal(await serialOf(code), null)
  assert.equal((await fetch(`${SITE}/api/otra`)).status, 404)
})

test('sin clave del Wallet todo sigue funcionando con la tarjeta web', async () => {
  const code = await create()
  assert.deepEqual(await (await sync(code, token, 'http://localhost:55412')).json(), { wallet: 'off' })
})

const join = (body, site = SITE) => fetch(`${site}/api/alta`, { method: 'POST', body: JSON.stringify(body) })

test('el cliente se da de alta solo, con o sin datos, y sale con Wallet', async () => {
  const operation = uuid()
  const both = await Promise.all([1, 2].map(async () => (await join({ operation })).json()))
  const code = both.find((b) => b.code).code
  assert.equal((await (await join({ operation })).json()).code, code, 'repetir no crea otra')
  const serial = await serialOf(code)
  assert.ok(passes.get(serial))
  assert.equal(passes.get(serial).body.secondaryFields.length, 1)
  assert.equal((await open(`/cliente/${code}`)).status, 302)
  const row = ok(await ana.from('customer_overview').select('*').eq('code', code).single())
  assert.deepEqual([row.name, row.plate, row.stamps], [`Client ${code.slice(0, 4)}`, null, 0])
  await stamp(code, 1, 0)
  assert.equal((await sync(code)).status, 200)
  assert.equal(passes.get(serial).body.secondaryFields.at(-1).value, 'Mai ai 2 schimburi')

  const plate = `J${Date.now() % 1e8}`
  assert.equal((await join({ name: 'Lucía', plate, operation: uuid() })).status, 200)
  const again = await join({ name: 'Otra', plate, operation: uuid() })
  assert.equal(again.status, 400)
  assert.match((await again.json()).error, /customers_plate_key/)
  assert.equal((await join({ operation: 'no-es-uuid' })).status, 400)
})

test('el alta no permite tocar tarjetas ajenas', async () => {
  const anon = createClient(API, ANON, { auth: { persistSession: false } })
  const operation = uuid()
  const code = ok(await ana.rpc('create_customer', { p_name: 'Del taller', p_plate: '', p_operation: operation }))
  await anon.rpc('claim_wallet', { p_operation: operation, p_serial: 'intruso-0001' })
  assert.equal(await serialOf(code), null)
  await sync(code)
  const mine = uuid()
  await anon.rpc('join_program', { p_name: '', p_plate: '', p_operation: mine })
  assert.ok((await anon.rpc('claim_wallet', { p_operation: mine, p_serial: await serialOf(code) })).error, 'no se puede apuntar al Wallet de otro')
})
