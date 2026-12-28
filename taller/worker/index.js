// Une la tarjeta con Apple Wallet y Google Wallet a través de WalletWallet.
//   GET  /cliente/CODIGO      lleva al cliente a la pantalla de «Añadir a Wallet»
//   POST /api/alta            crea la tarjeta de un cliente nuevo desde el QR del mostrador
//   POST /api/wallet/CODIGO   (panel) crea la tarjeta del Wallet o la pone al día
//   DELETE /api/wallet/CODIGO (panel) elimina al cliente y anula su tarjeta del Wallet
// La clave WALLETWALLET_KEY se guarda como secreto en Cloudflare. Sin ella se usa la tarjeta web.

// Datos públicos, iguales que en .env.production. WALLETWALLET_KEY no va aquí: es un secreto de Cloudflare.
const PUBLIC = {
  SUPABASE_URL: 'https://htfpvguomrcdtdhqhemb.supabase.co',
  SUPABASE_KEY: 'sb_publishable_OQM9kew_7Kth47A15PaWHg_QfGtF6nb',
  WORKSHOP_NAME: 'Luca Zirbo',
  // Dirección del QR de la tarjeta: siempre la misma, se entre por donde se entre
  SITE: 'https://lucazirbo.pages.dev',
}
const PAID = 3
const CODE = /^[A-HJ-NP-Z2-9]{8}$/
const json = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })

export default {
  async fetch(request, cloudflare) {
    const env = { ...PUBLIC, ...cloudflare }
    const url = new URL(request.url)
    const [, section, a, b] = url.pathname.split('/')
    if (section === 'cliente' && CODE.test(a?.toUpperCase()) && !url.searchParams.has('web')) return openCard(request, env, a.toUpperCase())
    if (section === 'api') {
      if (a === 'alta' && request.method === 'POST') return join(request, env)
      if (a === 'wallet' && CODE.test(b) && request.method === 'DELETE') return removeCustomer(request, env, b)
      if (a !== 'wallet' || !CODE.test(b) || request.method !== 'POST') return json({ error: 'No existe' }, 404)
      return syncCard(request, env, b)
    }
    return env.ASSETS.fetch(request)
  },
  // Una consulta al día: Supabase pausa los proyectos gratuitos que pasan una semana sin uso
  async scheduled(_event, cloudflare) {
    const res = await supabase({ ...PUBLIC, ...cloudflare }, 'rpc/get_card', null, { p_code: 'AAAAAAAA' })
    if (!res.ok) throw new Error(`consulta diaria ${res.status}`)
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
        // Se pone al día antes de enseñarla, por si cambió el diseño o falló un aviso. Sin cambios no gasta operaciones
        const state = await wallet(env, 'PUT', `/${card.wallet}`, passBody(card, env))
          .then((r) => (r?.unchanged ? 'igual' : 'actualizada'), (e) => { console.error('abrir', code, e.message); return `error ${e.message.slice(0, 8)}` })
        // Android va directo a Google Wallet; el resto, a la página de WalletWallet (que no existe en rumano)
        const to = /Android/i.test(request.headers.get('user-agent') ?? '')
          ? `https://api.walletwallet.dev/api/passes/${card.wallet}/google` : `https://pass.walletwallet.dev/p/${card.wallet}`
        return new Response(null, { status: 302, headers: { location: to, 'x-wallet': state, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } })
      }
    } catch { /* sin conexión con la base de datos: que lo explique la tarjeta web */ }
  }
  return env.ASSETS.fetch(request)
}

async function join(request, env) {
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
        const { serialNumber } = await wallet(env, 'POST', '', passBody(card, env))
        const saved = await supabase(env, 'rpc/claim_wallet', null, { p_operation: operation, p_serial: serialNumber })
        if (!saved.ok) throw new Error(`claim_wallet ${saved.status}`)
      }
    } catch (e) { console.error('alta', code, e.message) }
  }
  return json({ code })
}

async function removeCustomer(request, env, code) {
  const token = request.headers.get('authorization')
  if (!token) return json({ error: 'NO_AUTORIZADO' }, 401)
  let serial
  try {
    const res = await supabase(env, 'rpc/delete_customer', token, { p_code: code })
    if (!res.ok) return json({ error: (await res.json()).message ?? '' }, 400)
    serial = await res.json()
  } catch { return json({ error: 'network' }, 502) }
  // El cliente ya no existe: si el Wallet falla, su tarjeta queda sin efecto igualmente
  if (serial && env.WALLETWALLET_KEY) {
    try { await wallet(env, 'DELETE', `/${serial}`) } catch (e) { console.error('eliminar', serial, e.message) }
  }
  return json({ deleted: true })
}

async function syncCard(request, env, code) {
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
    const pass = passBody(card, env)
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
  return res.json().catch(() => null)
}

/** Depende solo de la tarjeta: con los mismos datos el cuerpo es idéntico y no gasta operaciones. */
export function passBody(card, env) {
  const left = PAID - card.stamps
  const date = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Bucharest' })
  const history = card.history.slice(0, 8).map((h) => `${date.format(new Date(h.at))}: ${h.kind === 'stamp' ? 'schimb de ulei' : 'schimb gratuit'}`)
  return {
    organizationName: env.WORKSHOP_NAME,
    logoText: env.WORKSHOP_NAME,
    description: `Card pentru schimburi de ulei la ${env.WORKSHOP_NAME}`,
    colorPreset: 'dark',
    barcodeFormat: 'QR',
    barcodeValue: `${env.SITE}/cliente/${card.code}`,
    barcodeAltText: `${card.code.slice(0, 4)}-${card.code.slice(4)}`,
    // Arriba a la derecha es lo único que se ve con las tarjetas apiladas
    headerFields: [{ label: 'Ștampile', value: `${card.stamps} / ${PAID}` }],
    // Sin etiqueta los dos Wallet lo dibujan más grande; los espacios anchos reparten los círculos por toda la tarjeta
    primaryFields: [{ value: [...Array(PAID).keys()].map((i) => (i < card.stamps ? '●' : '○')).concat(left ? '☆' : '★').join('\u2003\u2002') }],
    secondaryFields: [
      // Sin nombre la base de datos pone «Client XXXX»: no se repite en la tarjeta
      ...(card.name === 'Client' ? [] : [{ label: 'Client', value: card.name }]),
      {
        label: 'Recompensă',
        value: left ? `Mai ai ${left === 1 ? '1 schimb' : `${left} schimburi`}` : 'Schimb gratuit!',
        changeMessage: left ? '%@ până la cel gratuit' : 'Felicitări! %@',
      },
    ],
    backFields: [
      ...(card.plate ? [{ label: 'Număr de înmatriculare', value: card.plate }] : []),
      { label: 'Istoric', value: history.join('\n') || 'Încă nu există schimburi de ulei.' },
      { label: 'Cum funcționează', value: 'Trei schimburi de ulei plătite, iar al patrulea este gratuit. Arată acest card la service la fiecare vizită.' },
    ],
  }
}
