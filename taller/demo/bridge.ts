// Sustituye lo que la demo no tiene (servidor, cámara, almacenamiento) sin tocar la aplicación.
import QRCode from 'qrcode'

export const role = location.hash === '#taller' ? 'taller' : 'cliente'

function memory(): Storage {
  const m = new Map<string, string>()
  return {
    getItem: (k) => m.get(k) ?? null, setItem: (k, v) => { m.set(k, String(v)) }, removeItem: (k) => { m.delete(k) },
    clear: () => m.clear(), key: (i) => [...m.keys()][i] ?? null, get length() { return m.size },
  }
}
for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(window, k, { value: memory(), configurable: true })

const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '')
const exp = Math.floor(Date.now() / 1000) + 30 * 86400
if (role === 'taller') {
  localStorage.setItem('sb-demo-auth-token', JSON.stringify({
    access_token: `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: 'u-ana', role: 'authenticated', exp })}.demo`,
    refresh_token: 'demo', token_type: 'bearer', expires_in: 30 * 86400, expires_at: exp, user: { id: 'u-ana', email: 'ana@taller.demo' },
  }))
}

// ── Servidor: cada petición se envía a la página que contiene los dos móviles ──
type Reply = { status: number; headers?: Record<string, string>; body?: unknown }
const waiting = new Map<number, (r: Reply) => void>()
let next = 0
let shown = ''
export const onNavigate = { go: (_path: string) => {} }
addEventListener('message', (e) => {
  if (e.source !== parent) return
  const m = e.data
  if (m.type === 'reply') { waiting.get(m.id)?.(m.reply); waiting.delete(m.id) }
  if (m.type === 'go') onNavigate.go(m.path)
  if (m.type === 'qr') shown = m.url
})
window.fetch = async (input, init) => {
  const req = new Request(input, init)
  const id = ++next
  const text = await req.text()
  const reply = await new Promise<Reply>((done) => {
    waiting.set(id, done)
    parent.postMessage({ type: 'fetch', id, method: req.method, url: req.url, body: text ? JSON.parse(text) : null }, '*')
  })
  const empty = reply.status === 204 || req.method === 'HEAD'
  return new Response(empty ? null : JSON.stringify(reply.body ?? null), {
    status: reply.status, headers: { 'content-type': 'application/json', ...reply.headers },
  })
}

// ── Cámara: un vídeo dibujado que enfoca el QR del otro móvil. El lector que lo lee es el de verdad. ──
async function getUserMedia() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 600
  const g = canvas.getContext('2d')!
  const started = performance.now()
  const draw = () => {
    g.fillStyle = '#8b9295'
    g.fillRect(0, 0, 600, 600)
    const { modules: q } = QRCode.create(shown || 'demo', { errorCorrectionLevel: 'M' })
    const t = Math.min(1, Math.max(0, (performance.now() - started - 500) / 900))
    const y = 620 * (1 - t) ** 3
    const cell = 300 / q.size
    g.fillStyle = '#fff'
    g.fillRect(115, 115 + y, 370, 370)
    g.fillStyle = '#111314'
    for (let r = 0; r < q.size; r++) for (let c = 0; c < q.size; c++) if (q.get(r, c)) g.fillRect(150 + c * cell, 150 + y + r * cell, cell + .5, cell + .5)
  }
  draw()
  const timer = setInterval(draw, 50)
  const stream = canvas.captureStream(20)
  const track = stream.getVideoTracks()[0]
  const stop = track.stop.bind(track)
  track.stop = () => { clearInterval(timer); stop() }
  return stream
}
Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia, enumerateDevices: async () => [{ kind: 'videoinput', deviceId: 'demo', label: 'Demo' }] }, configurable: true })
Object.defineProperty(navigator, 'share', { value: undefined, configurable: true })
window.print = () => parent.postMessage({ type: 'print' }, '*')
