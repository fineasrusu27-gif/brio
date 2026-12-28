// Une Auth y API bajo una sola dirección, como hace Supabase, y sirve la web compilada.
import { createHmac } from 'node:crypto'
import { createReadStream, existsSync } from 'node:fs'
import http from 'node:http'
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

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
export function web(dir) {
  return http.createServer((req, res) => {
    let f = join(dir, normalize(new URL(req.url, WEB).pathname))
    if (!extname(f) || !existsSync(f)) f = join(dir, 'index.html')
    res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' })
    createReadStream(f).pipe(res)
  }).listen(55410)
}
if (process.argv[2] === 'anon') console.log(ANON)
