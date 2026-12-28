// Une Auth y API bajo una sola dirección, como hace Supabase, y sirve la web compilada.
import { createHmac, randomUUID } from 'node:crypto'
import { createReadStream, existsSync } from 'node:fs'
import http from 'node:http'
import worker from '../worker/index.js'
import { extname, join, normalize } from 'node:path'

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
const head = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ role: 'anon', exp: 4102444800 })}`
export const ANON = `${head}.${createHmac('sha256', 'secreto-solo-para-pruebas-locales-0123456789').update(head).digest('base64url')}`
export const API = 'http://localhost:55400'
export const WEB = 'http://localhost:55410'

export function api() {
  return http.createServer((req, res) => {
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': req.headers['access-control-request-headers'] ?? '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': '*' }
    if (req.method === 'OPTIONS') return res.writeHead(204, cors).end()
    const m = req.url.match(/^\/(auth|rest)\/v1(.*)$/)
    if (!m) return res.writeHead(404).end()
    const up = http.request({ port: m[1] === 'auth' ? 55401 : 55402, path: m[2] || '/', method: req.method, headers: { ...req.headers, host: 'localhost' } }, (r) => {
      const h = Object.fromEntries(Object.entries(r.headers).filter(([k]) => !k.startsWith('access-control')))
      res.writeHead(r.statusCode, { ...h, ...cors })
      r.pipe(res)
    })
    up.on('error', () => res.writeHead(502, cors).end())
    req.pipe(up)
  }).listen(55400)
}

const read = async (req) => { let t = ''; for await (const c of req) t += c; return t }
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
/** Imita a WalletWallet: mismas direcciones, clave y respuestas que su documentación. */
export const passes = new Map()
export function provider() {
  return http.createServer(async (req, res) => {
    const out = (status, body) => res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body))
    let text = ''
    for await (const c of req) text += c
    if (req.headers.authorization !== 'Bearer ww_live_prueba') return out(401, { error: 'Invalid API key' })
    const serial = req.url.match(/^\/api\/passes\/([\w-]+)$/)?.[1]
    if (req.method === 'DELETE') return passes.delete(serial) ? out(200, { success: true }) : out(404, {})
    if (req.method === 'GET') return passes.has(serial) ? out(200, passes.get(serial)) : out(404, {})
    const body = JSON.parse(text)
    if (req.method === 'POST' && req.url === '/api/passes') {
      const id = randomUUID()
      passes.set(id, { writes: 1, body })
      return out(200, { serialNumber: id, shareUrl: `https://pass.walletwallet.dev/p/${id}` })
    }
    const p = passes.get(serial)
    if (req.method !== 'PUT' || !p) return out(404, { error: 'Pass not found' })
    const unchanged = JSON.stringify(p.body) === JSON.stringify(body)
    if (!unchanged) passes.set(serial, { writes: p.writes + 1, body })
    out(200, { unchanged })
  }).listen(55420)
}

/** Reparte como Cloudflare: /api y /cliente pasan por el Worker; el resto son archivos. */
export function web(dir, vars = {}) {
  const env = { SUPABASE_URL: API, SUPABASE_KEY: ANON, WORKSHOP_NAME: 'Taller Norte', SITE: WEB, WALLET_API: 'http://localhost:55420', ...vars }
  return http.createServer(async (req, res) => {
    if (/^\/(api|cliente)\//.test(req.url)) {
      let assets = false
      const r = await worker.fetch(new Request(WEB + req.url, { method: req.method, headers: { 'user-agent': req.headers['user-agent'] ?? '', ...(req.headers.authorization && { authorization: req.headers.authorization }) }, ...(req.method === 'POST' && { body: await read(req) }) }),
        { ...env, ASSETS: { fetch: () => { assets = true; return new Response() } } })
      if (!assets) return res.writeHead(r.status, Object.fromEntries(r.headers)).end(await r.text())
    }
    let f = join(dir, normalize(new URL(req.url, WEB).pathname))
    if (!extname(f) || !existsSync(f)) f = join(dir, 'index.html')
    res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' })
    createReadStream(f).pipe(res)
  }).listen(vars.port ?? 55410)
}
if (process.argv[2] === 'anon') console.log(ANON)
