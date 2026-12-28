import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
export const configured = Boolean(url && key)
export const supabase = createClient(url || 'http://localhost', key || 'sin-configurar')

export const WORKSHOP = (import.meta.env.VITE_WORKSHOP_NAME as string) || 'Service'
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
  DEMASIADAS_ALTAS: 'S-au creat prea multe carduri într-un timp scurt. Așteaptă un minut și încearcă din nou.',
  NO_AUTORIZADO: 'Contul tău nu are permisiunea necesară. Conectează-te din nou.',
  CLIENTE_NO_ENCONTRADO: 'Nu există niciun client cu acest cod.',
  TARJETA_CAMBIADA: 'Cardul a fost modificat de pe alt dispozitiv. Nu s-a adăugat nimic: verifică-l înainte de a continua.',
  RECOMPENSA_PENDIENTE: 'Cardul este complet. Folosește schimbul gratuit înainte de a adăuga altă ștampilă.',
  RECOMPENSA_NO_DISPONIBLE: 'Această recompensă a fost deja folosită.',
  customers_plate_key: 'Există deja un client cu acest număr de înmatriculare.',
  customers_plate_check: 'Numărul de înmatriculare nu este valid. Folosește între 2 și 12 litere și cifre.',
  customers_name_check: 'Scrie un nume de cel mult 80 de caractere.',
}

/** `stale`: el servidor ha rechazado la operación porque lo que hay en pantalla ya no es cierto. */
export class AppError extends Error {
  constructor(message: string, readonly stale = false) { super(message) }
}

function toError(e: { message: string; code?: string }): AppError {
  for (const [k, text] of Object.entries(MESSAGES)) {
    if (e.message.includes(k)) return new AppError(text, /TARJETA|RECOMPENSA/.test(k))
  }
  if (/fetch|network|load failed/i.test(e.message)) return new AppError('Fără conexiune. Verifică rețeaua și încearcă din nou.')
  if (/jwt/i.test(e.message)) return new AppError('Sesiunea a expirat. Conectează-te din nou.')
  return new AppError('A apărut o eroare pe server. Încearcă din nou.')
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
    if (body.error?.includes('customers_plate_key')) throw new AppError('Acest număr de înmatriculare are deja un card. Cere la service codul tău QR sau lasă câmpul necompletat.')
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

async function all<T>(table: string, order: string): Promise<T[]> {
  const rows: T[] = []
  for (;;) {
    const page = await run<T[] | null>(supabase.from(table).select('*').order(order).order('id').range(rows.length, rows.length + 999))
    rows.push(...(page ?? []))
    if ((page?.length ?? 0) < 1000) return rows
  }
}
/** Todos los clientes con su historial, para la copia de seguridad. */
export async function getBackup() {
  const [customers, activity] = await Promise.all([all<Customer>('customer_overview', 'created_at'), all<Activity>('activity', 'at')])
  return { customers, activity }
}

/** Elimina al cliente con su historial y anula su tarjeta del Wallet. */
export async function deleteCustomer(code: string): Promise<void> {
  const { data } = await supabase.auth.getSession()
  let res: Response
  try {
    res = await fetch(`/api/wallet/${code}`, { method: 'DELETE', headers: { authorization: `Bearer ${data.session?.access_token}` } })
  } catch { throw toError({ message: 'network' }) }
  if (!res.ok) throw toError({ message: ((await res.json().catch(() => ({}))) as { error?: string }).error ?? '' })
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
