import { createClient } from '@supabase/supabase-js'
import assert from 'node:assert/strict'
import { randomUUID as uuid } from 'node:crypto'
import { after, before, test } from 'node:test'
import { ANON, API, api } from './gateway.mjs'

const make = () => createClient(API, ANON, { auth: { persistSession: false, autoRefreshToken: false } })
const login = async (user) => {
  const c = make()
  const { error } = await c.auth.signInWithPassword({ email: `${user}@taller.test`, password: 'clave-de-prueba' })
  assert.ifError(error)
  return c
}
let server, ana, luis, intruder, anon
before(async () => {
  if (!process.env.GATEWAY_UP) server = api()
  anon = make()
  ;[ana, luis, intruder] = await Promise.all(['ana', 'luis', 'intruso'].map(login))
})
after(() => server?.close())

const ok = ({ data, error }) => { assert.ifError(error); return data }
const fails = ({ error }, text) => { assert.ok(error, `debía fallar con ${text}`); assert.match(error.message, new RegExp(text)) }
const create = async (name = 'Cliente API', plate = '') => ok(await ana.rpc('create_customer', { p_name: name, p_plate: plate, p_operation: uuid() }))
const stamp = (who, code, cycle, stamps, op = uuid()) => who.rpc('add_stamp', { p_code: code, p_operation: op, p_cycle: cycle, p_stamps: stamps })
const redeem = (who, code, cycle, op = uuid()) => who.rpc('redeem_reward', { p_code: code, p_operation: op, p_cycle: cycle })
const view = async (code) => ok(await ana.from('customer_overview').select('*').eq('code', code).single())
const fill = async (code, cycle = 1) => { for (let i = 0; i < 3; i++) ok(await stamp(ana, code, cycle, i)) }

test('dos ciclos completos, con quién y cuándo', async () => {
  const code = await create('Marta Díaz')
  assert.match(code, /^[A-HJ-NP-Z2-9]{8}$/)
  for (let i = 0; i < 2; i++) ok(await stamp(ana, code, 1, i))
  assert.equal((await view(code)).reward_pending, false)
  fails(await redeem(ana, code, 1), 'RECOMPENSA_NO_DISPONIBLE')
  ok(await stamp(luis, code, 1, 2))
  assert.equal((await view(code)).reward_pending, true)
  fails(await stamp(ana, code, 1, 3), 'RECOMPENSA_PENDIENTE')
  ok(await redeem(luis, code, 1))
  let v = await view(code)
  assert.deepEqual([v.cycle, v.stamps, v.reward_pending, v.total_changes], [2, 0, false, 4])
  await fill(code, 2)
  ok(await redeem(ana, code, 2))
  v = await view(code)
  assert.deepEqual([v.cycle, v.stamps, v.total_changes], [3, 0, 8])
  const log = ok(await ana.from('activity').select('*').eq('code', code).order('at'))
  assert.deepEqual(log.slice(0, 4).map((l) => [l.kind, l.admin]), [['stamp', 'Ana'], ['stamp', 'Ana'], ['stamp', 'Luis'], ['redeem', 'Luis']])
  assert.ok(log.every((l) => Date.now() - new Date(l.at) < 60000))
})

test('repetir la misma pulsación no añade otro sello', async () => {
  const code = await create()
  const op = uuid()
  for (const r of await Promise.all(Array.from({ length: 10 }, () => stamp(ana, code, 1, 0, op)))) ok(r)
  assert.equal((await view(code)).stamps, 1)
})

test('dos mecánicos a la vez: solo entra uno', async () => {
  const code = await create()
  const rs = await Promise.all(Array.from({ length: 10 }, (_, i) => stamp(i % 2 ? ana : luis, code, 1, 0)))
  assert.equal(rs.filter((r) => !r.error).length, 1)
  rs.filter((r) => r.error).forEach((r) => fails(r, 'TARJETA_CAMBIADA'))
  assert.equal((await view(code)).stamps, 1)
})

test('una recompensa no se canjea dos veces', async () => {
  const code = await create()
  await fill(code)
  const rs = await Promise.all(Array.from({ length: 10 }, (_, i) => redeem(i % 2 ? ana : luis, code, 1)))
  assert.equal(rs.filter((r) => !r.error).length, 1)
  const v = await view(code)
  assert.deepEqual([v.cycle, v.stamps, v.total_changes], [2, 0, 4])
  fails(await redeem(ana, code, 1), 'RECOMPENSA_NO_DISPONIBLE')
})

test('sin ser administrador no se lee ni se escribe nada', async () => {
  const code = await create('Privado Reservado')
  await fill(code)
  const { id } = await view(code)
  for (const who of [anon, intruder]) {
    for (const t of ['admins', 'customers', 'stamps', 'rewards', 'customer_overview', 'activity']) {
      const { data } = await who.from(t).select('*')
      assert.ok(!data?.length, `${t} se puede leer`)
    }
    assert.ok((await stamp(who, code, 1, 3)).error)
    assert.ok((await redeem(who, code, 1)).error)
    assert.ok((await who.rpc('create_customer', { p_name: 'X', p_plate: '', p_operation: uuid() })).error)
    assert.ok((await who.rpc('update_customer', { p_code: code, p_name: 'X', p_plate: '' })).error)
    assert.ok(!(await who.rpc('search_customers', { p_query: '' })).data?.length)
    assert.ok((await who.rpc('set_wallet', { p_code: code, p_serial: 'intruso-0001' })).error)
    assert.ok((await who.rpc('make_admin', { p_email: 'intruso@taller.test', p_name: 'X' })).error)
  }
  // Ni siquiera un administrador puede saltarse las funciones y tocar las tablas
  for (const who of [anon, intruder, ana]) {
    assert.ok((await who.from('stamps').insert({ customer_id: id, cycle: 2, position: 1, created_by: uuid(), operation_id: uuid() })).error)
    assert.ok((await who.from('customers').update({ cycle: 9 }).eq('id', id)).error)
    assert.ok((await who.from('rewards').update({ redeemed_at: null }).eq('customer_id', id)).error)
    assert.ok((await who.from('admins').insert({ user_id: uuid(), name: 'X' })).error)
    assert.ok((await who.from('stamps').delete().eq('customer_id', id)).error)
  }
  const v = await view(code)
  assert.deepEqual([v.name, v.cycle, v.stamps, v.reward_pending], ['Privado Reservado', 1, 3, true])
})

test('la tarjeta pública enseña solo lo necesario', async () => {
  const plate = `T${Date.now() % 1e8}`
  const code = await create('Lucía Romero', plate)
  ok(await stamp(ana, code, 1, 0))
  const card = ok(await anon.rpc('get_card', { p_code: code }))
  assert.deepEqual(Object.keys(card).sort(), ['code', 'history', 'name', 'plate', 'stamps', 'wallet'])
  assert.equal(card.name, 'Lucía')
  assert.deepEqual(Object.keys(card.history[0]).sort(), ['at', 'kind'])
  assert.equal(ok(await anon.rpc('get_card', { p_code: 'AAAAAAAA' })), null)
})

test('búsqueda por nombre sin acentos, matrícula y código; matrícula única', async () => {
  const plate = `${String(Date.now()).slice(-7)}ZQ`
  const name = `Íñigo Peña ${uuid().slice(0, 6)}`
  const code = await create(`  ${name.replace(' ', '   ')} `, `${plate.slice(0, 4)}-${plate.slice(4).toLowerCase()}`)
  for (const q of [name.toLowerCase().replace('íñigo peña', 'inigo pena'), `${plate.slice(0, 4)} ${plate.slice(4)}`, code]) {
    assert.deepEqual(ok(await ana.rpc('search_customers', { p_query: q })).map((c) => c.code), [code], q)
  }
  assert.equal(ok(await ana.rpc('search_customers', { p_query: "%_',()" })).length, 0)
  fails(await ana.rpc('create_customer', { p_name: 'Otro', p_plate: plate, p_operation: uuid() }), 'customers_plate_key')
  fails(await ana.rpc('create_customer', { p_name: ' ', p_plate: '', p_operation: uuid() }), 'customers_name_check')
  const op = uuid()
  const twice = await Promise.all([1, 2, 3].map(() => ana.rpc('create_customer', { p_name: 'Doble toque', p_plate: '', p_operation: op })))
  assert.equal(new Set(twice.map(ok)).size, 1)
})
