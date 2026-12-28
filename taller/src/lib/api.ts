import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
export const configured = Boolean(url && key)
export const supabase = createClient(url || 'http://localhost', key || 'sin-configurar')

export const WORKSHOP = (import.meta.env.VITE_WORKSHOP_NAME as string) || 'Taller'
export const PUBLIC_URL = ((import.meta.env.VITE_PUBLIC_URL as string) || window.location.origin).replace(/\/+$/, '')
export const cardUrl = (code: string) => `${PUBLIC_URL}/cliente/${code}`

export type HistoryEntry = { kind: 'stamp' | 'redeem'; at: string; admin?: string }
export type PublicCard = { code: string; name: string; plate: string | null; stamps: number; history: HistoryEntry[] }
export type Customer = {
  id: string; code: string; name: string; plate: string | null; cycle: number; created_at: string
  stamps: number; total_changes: number; last_stamp_at: string | null; reward_pending: boolean
}
export type Activity = HistoryEntry & { id: string; admin: string; code: string; customer: string; plate: string | null }

const MESSAGES: Record<string, string> = {
  DEMASIADAS_ALTAS: 'Se han creado muchas tarjetas seguidas. Espera un minuto y vuelve a intentarlo.',
  NO_AUTORIZADO: 'Tu sesión no tiene permiso para hacer esto. Vuelve a iniciar sesión.',
  CLIENTE_NO_ENCONTRADO: 'No hay ningún cliente con ese código.',
  TARJETA_CAMBIADA: 'La tarjeta ha cambiado desde otro dispositivo. No se ha añadido nada: revísala antes de seguir.',
  RECOMPENSA_PENDIENTE: 'La tarjeta está completa. Canjea el cambio gratis antes de añadir otro sello.',
  RECOMPENSA_NO_DISPONIBLE: 'Esta recompensa ya se ha canjeado.',
  customers_plate_key: 'Ya hay un cliente con esa matrícula.',
  customers_plate_check: 'La matrícula no es válida. Usa entre 2 y 12 letras y números.',
  customers_name_check: 'Escribe un nombre de hasta 80 caracteres.',
}

/** `stale`: el servidor ha rechazado la operación porque lo que hay en pantalla ya no es cierto. */
export class AppError extends Error {
  constructor(message: string, readonly stale = false) { super(message) }
}

function toError(e: { message: string; code?: string }): AppError {
  for (const [k, text] of Object.entries(MESSAGES)) {
    if (e.message.includes(k)) return new AppError(text, /TARJETA|RECOMPENSA/.test(k))
  }
  if (/fetch|network|load failed/i.test(e.message)) return new AppError('Sin conexión. Comprueba la red y vuelve a intentarlo.')
  if (/jwt/i.test(e.message)) return new AppError('La sesión ha caducado. Vuelve a iniciar sesión.')
  return new AppError('Algo ha fallado en el servidor. Vuelve a intentarlo.')
}

async function run<T>(q: PromiseLike<{ data: T | null; error: { message: string } | null }>): Promise<T> {
  const { data, error } = await q
  if (error) throw toError(error)
  return data as T
}

// ── Cliente ──
export const getCard = (code: string) => run<PublicCard | null>(supabase.rpc('get_card', { p_code: code }))

/** Alta desde el QR del mostrador. Devuelve el código de la tarjeta nueva. */
export async function joinProgram(name: string, plate: string, operation: string): Promise<string> {
  let res: Response
  try {
    res = await fetch('/api/alta', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name, plate, operation }) })
  } catch { throw toError({ message: 'network' }) }
  const body = await res.json().catch(() => ({})) as { code?: string; error?: string }
  if (!res.ok || !body.code) {
    if (body.error?.includes('customers_plate_key')) throw new AppError('Esa matrícula ya tiene tarjeta. Pide en el taller que te enseñen tu QR, o deja la matrícula en blanco.')
    throw toError({ message: body.error ?? '' })
  }
  return body.code
}

// ── Panel ──
export const getCustomer = (code: string) =>
  run<Customer | null>(supabase.from('customer_overview').select('*').eq('code', code).maybeSingle())

export const getHistory = (code: string) =>
  run<Activity[] | null>(supabase.from('activity').select('*').eq('code', code).order('at', { ascending: false }))

export const searchCustomers = (query: string, offset = 0) =>
  run<Customer[]>(supabase.rpc('search_customers', { p_query: query, p_offset: offset }))

export async function getDashboard() {
  const month = new Date()
  month.setDate(1)
  month.setHours(0, 0, 0, 0)
  const count = async (q: PromiseLike<{ count: number | null; error: { message: string } | null }>) => {
    const { count: n, error } = await q
    if (error) throw toError(error)
    return n ?? 0
  }
  const [customers, stampsThisMonth, pendingCount, pending, used, recent] = await Promise.all([
    count(supabase.from('customers').select('*', { count: 'exact', head: true })),
    count(supabase.from('stamps').select('*', { count: 'exact', head: true }).gte('created_at', month.toISOString())),
    count(supabase.from('rewards').select('*', { count: 'exact', head: true }).is('redeemed_at', null)),
    run<Customer[] | null>(supabase.from('customer_overview').select('*').eq('reward_pending', true).order('last_stamp_at', { ascending: false }).limit(100)),
    run<Activity[] | null>(supabase.from('activity').select('*').eq('kind', 'redeem').order('at', { ascending: false }).limit(100)),
    run<Activity[] | null>(supabase.from('activity').select('*').order('at', { ascending: false }).limit(6)),
  ])
  return { customers, stampsThisMonth, pendingCount, pending: pending ?? [], used: used ?? [], recent: recent ?? [] }
}

/** Crea o pone al día la tarjeta del Wallet. Repetirla no tiene efecto si no ha cambiado nada. */
export async function syncWallet(code: string): Promise<boolean> {
  const { data } = await supabase.auth.getSession()
  try {
    const res = await fetch(`/api/wallet/${code}`, { method: 'POST', headers: { authorization: `Bearer ${data.session?.access_token}` } })
    return res.ok
  } catch { return false }
}

export const createCustomer = (name: string, plate: string, operation: string) =>
  run<string>(supabase.rpc('create_customer', { p_name: name, p_plate: plate, p_operation: operation }))
export const updateCustomer = (code: string, name: string, plate: string) =>
  run(supabase.rpc('update_customer', { p_code: code, p_name: name, p_plate: plate }))
export const addStamp = (c: Customer, operation: string) =>
  run(supabase.rpc('add_stamp', { p_code: c.code, p_operation: operation, p_cycle: c.cycle, p_stamps: c.stamps }))
export const redeemReward = (c: Customer, operation: string) =>
  run(supabase.rpc('redeem_reward', { p_code: c.code, p_operation: operation, p_cycle: c.cycle }))
