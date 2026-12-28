// Une la tarjeta con Apple Wallet y Google Wallet a través de WalletWallet.
//   GET  /cliente/CODIGO      lleva al cliente a la pantalla de «Añadir a Wallet»
//   POST /api/alta            crea la tarjeta de un cliente nuevo desde el QR del mostrador
//   POST /api/wallet/CODIGO   (panel) crea la tarjeta del Wallet o la pone al día
// La clave WALLETWALLET_KEY se guarda como secreto en Cloudflare. Sin ella se usa la tarjeta web.

const PAID = 3
const CODE = /^[A-HJ-NP-Z2-9]{8}$/
const json = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const [, section, a, b] = url.pathname.split('/')
    if (section === 'cliente' && CODE.test(a?.toUpperCase()) && !url.searchParams.has('web')) return openCard(request, env, a.toUpperCase())
    if (section === 'api') {
      if (a === 'alta' && request.method === 'POST') return join(request, env, url.origin)
      if (a !== 'wallet' || !CODE.test(b) || request.method !== 'POST') return json({ error: 'No existe' }, 404)
      return syncCard(request, env, b, url.origin)
    }
    return env.ASSETS.fetch(request)
  },
}

const supabase = (env, path, token, body) => fetch(`${env.SUPABASE_URL}/rest/v1/${path}`, {
  method: body ? 'POST' : 'GET',
  headers: { apikey: env.SUPABASE_KEY, 'content-type': 'application/json', ...(token && { authorization: token }) },
  body: body && JSON.stringify(body),
})

async function openCard(request, env, code) {
  if (env.WALLETWALLET_KEY) {
    try {
      const res = await supabase(env, 'rpc/get_card', null, { p_code: code })
      const card = res.ok ? await res.json() : null
      if (card?.wallet) {
        return new Response(null, { status: 302, headers: { location: `https://pass.walletwallet.dev/p/${card.wallet}?lang=es`, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } })
      }
    } catch { /* sin conexión con la base de datos: que lo explique la tarjeta web */ }
  }
  return env.ASSETS.fetch(request)
}

async function join(request, env, origin) {
  const ip = request.headers.get('cf-connecting-ip') ?? ''
  if (env.SIGNUP_LIMIT && !(await env.SIGNUP_LIMIT.limit({ key: ip })).success) return json({ error: 'DEMASIADAS_ALTAS' }, 429)
  const { name, plate, operation } = await request.json().catch(() => ({}))
  const text = (v) => (typeof v === 'string' ? v : '')
  let code
  try {
    const res = await supabase(env, 'rpc/join_program', null, { p_name: text(name), p_plate: text(plate), p_operation: text(operation) })
    if (!res.ok) return json({ error: (await res.json()).message ?? '' }, 400)
    code = await res.json()
  } catch { return json({ error: 'network' }, 502) }
  // Si el Wallet falla, el cliente ya tiene su tarjeta web y el Wallet se creará en la primera visita
  if (env.WALLETWALLET_KEY) {
    try {
      const card = await (await supabase(env, 'rpc/get_card', null, { p_code: code })).json()
      if (!card.wallet) {
        const { serialNumber } = await wallet(env, 'POST', '', passBody(card, env, origin))
        const saved = await supabase(env, 'rpc/claim_wallet', null, { p_operation: operation, p_serial: serialNumber })
        if (!saved.ok) throw new Error(`claim_wallet ${saved.status}`)
      }
    } catch (e) { console.error('alta', code, e.message) }
  }
  return json({ code })
}

async function syncCard(request, env, code, origin) {
  if (!env.WALLETWALLET_KEY) return json({ wallet: 'off' })
  const token = request.headers.get('authorization')
  if (!token) return json({ error: 'Sin sesión' }, 401)
  try {
    // La base de datos solo enseña clientes a un administrador: si no devuelve ninguno, no hay permiso
    const allowed = await supabase(env, `customers?select=code&code=eq.${code}`, token)
    if (!allowed.ok || !(await allowed.json()).length) return json({ error: 'Sin permiso' }, 403)

    const res = await supabase(env, 'rpc/get_card', null, { p_code: code })
    if (!res.ok) throw new Error(`get_card ${res.status}`)
    const card = await res.json()
    const pass = passBody(card, env, origin)
    if (card.wallet) await wallet(env, 'PUT', `/${card.wallet}`, pass)
    else {
      const { serialNumber } = await wallet(env, 'POST', '', pass)
      const saved = await supabase(env, 'rpc/set_wallet', token, { p_code: code, p_serial: serialNumber })
      if (!saved.ok) throw new Error(`set_wallet ${saved.status}`)
    }
    return json({ wallet: 'ok' })
  } catch (e) {
    console.error('wallet', code, e.message)
    return json({ error: 'No se ha podido actualizar el Wallet' }, 502)
  }
}

async function wallet(env, method, path, body) {
  const res = await fetch(`${env.WALLET_API || 'https://api.walletwallet.dev'}/api/passes${path}`, {
    method, headers: { authorization: `Bearer ${env.WALLETWALLET_KEY}`, 'content-type': 'application/json' }, body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`${method} ${res.status} ${(await res.text()).slice(0, 200)}`)
  return res.json()
}

/** Depende solo de la tarjeta: con los mismos datos el cuerpo es idéntico y no gasta operaciones. */
export function passBody(card, env, origin) {
  const left = PAID - card.stamps
  const date = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' })
  const history = card.history.slice(0, 8).map((h) => `${date.format(new Date(h.at))}: ${h.kind === 'stamp' ? 'cambio de aceite' : 'cambio gratis'}`)
  return {
    organizationName: env.WORKSHOP_NAME,
    logoText: env.WORKSHOP_NAME,
    description: `Tarjeta de cambios de aceite de ${env.WORKSHOP_NAME}`,
    colorPreset: 'dark',
    barcodeFormat: 'QR',
    barcodeValue: `${origin}/cliente/${card.code}`,
    barcodeAltText: `${card.code.slice(0, 4)}-${card.code.slice(4)}`,
    // Sin nombre la base de datos pone «Cliente XXXX»: no se repite en la tarjeta
    headerFields: card.name === 'Cliente' ? [] : [{ label: 'Cliente', value: card.name }],
    primaryFields: [{ label: 'Cambios de aceite', value: '● '.repeat(card.stamps) + '○ '.repeat(left) + (left ? '○ gratis' : '★ gratis') }],
    secondaryFields: [{
      label: left ? 'Tu premio' : '¡Enhorabuena!',
      value: left ? `${left === 1 ? 'Te falta 1 cambio' : `Te faltan ${left} cambios`} para el gratis` : 'Tu próximo cambio es gratis',
      changeMessage: '%@',
    }],
    backFields: [
      ...(card.plate ? [{ label: 'Matrícula', value: card.plate }] : []),
      { label: 'Historial', value: history.join('\n') || 'Aún no hay cambios de aceite.' },
      { label: 'Cómo funciona', value: 'Tres cambios de aceite pagados y el cuarto es gratis. Enseña esta tarjeta en el taller en cada visita.' },
    ],
  }
}
