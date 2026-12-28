// Recorre los flujos en un navegador real: panel en el móvil del mecánico, tarjeta en el del cliente.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import QRCode from 'qrcode'
import { api, WEB, web } from './gateway.mjs'

const { chromium, devices } = createRequire(import.meta.url)('playwright')
const phone = { ...devices['iPhone 13'], defaultBrowserType: undefined, locale: 'ro-RO' }
const tmp = mkdtempSync(join(tmpdir(), 'taller-'))
const shots = process.env.SHOTS
if (shots) mkdirSync(shots, { recursive: true })
const shot = async (page, name, o = {}) => { if (shots) { await page.waitForTimeout(700); await page.screenshot({ path: join(shots, `${name}.png`), ...o }) } }

const servers = [], browsers = []
before(() => { if (!process.env.GATEWAY_UP) servers.push(api()); servers.push(web('dist-test')) })
after(async () => { await Promise.all(browsers.map((b) => b.close())); servers.forEach((s) => { s.closeAllConnections(); s.close() }) })
const launch = async (args = []) => {
  const b = await chromium.launch({ args })
  browsers.push(b)
  return { newContext: async (o) => { const c = await b.newContext(o); c.setDefaultTimeout(8000); return c } }
}
const watch = (page, errors) => page.on('pageerror', (e) => errors.push(e.message))

async function login(page, user = 'ana', password = 'clave-de-prueba') {
  await page.getByLabel('E-mail').fill(`${user}@taller.test`)
  await page.getByLabel('Parolă').fill(password)
  await page.getByRole('button', { name: 'Conectare' }).click()
}
/** Vídeo que hace de cámara, con el QR en el centro. */
async function camera(text) {
  const id = Math.random().toString(36).slice(2)
  const png = join(tmp, `${id}.png`), out = join(tmp, `${id}.mjpeg`)
  await QRCode.toFile(png, text, { width: 380, margin: 4 })
  execFileSync('ffmpeg', ['-loglevel', 'error', '-loop', '1', '-i', png, '-t', '1', '-r', '10', '-vf', 'pad=640:480:(ow-iw)/2:(oh-ih)/2:gray,format=yuvj420p', '-q:v', '3', out])
  return ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-video-capture=${out}`]
}

test('registro, QR, escaneo, sellos, recompensa y canje', async () => {
  const errors = []
  const desk = await (await launch()).newContext(phone)
  const admin = await desk.newPage()
  watch(admin, errors)

  await admin.goto(`${WEB}/admin/clientes`)
  await admin.waitForURL('**/admin')
  await login(admin, 'ana', 'incorrecta')
  await admin.getByText('E-mailul sau parola nu sunt corecte.').waitFor()
  await shot(admin, 'login')
  await login(admin)
  await admin.waitForURL('**/admin/clientes')

  const plate = `${String(Date.now()).slice(-4)} LKM`
  await admin.getByRole('button', { name: 'Client nou' }).click()
  await admin.getByRole('textbox', { name: 'Nume' }).fill('Carmen Ortega')
  await admin.getByLabel(/Număr/).last().fill(plate)
  await admin.getByRole('button', { name: 'Creează cardul' }).click()
  await admin.getByRole('img', { name: 'Cod QR: Carmen Ortega' }).waitFor()
  await shot(admin, 'qr')
  const url = await admin.locator('.qr-url').innerText()
  const code = url.split('/').pop()
  await admin.emulateMedia({ media: 'print' })
  assert.equal(await admin.locator('#root').isVisible(), false)
  assert.equal(await admin.locator('.print-only').isVisible(), true)
  await shot(admin, 'impresion')
  await admin.emulateMedia({ media: null })

  // El cliente abre su enlace; el mecánico escanea lo que hay en la pantalla del cliente
  const own = await (await launch()).newContext(phone)
  const client = await own.newPage()
  watch(client, errors)
  await client.goto(url)
  await client.getByText('Mai ai 3 schimburi până la cel gratuit.').waitFor()

  const mechanic = await (await launch(await camera(url))).newContext({ ...phone, permissions: ['camera'] })
  const scan = await mechanic.newPage()
  watch(scan, errors)
  await scan.goto(`${WEB}/admin`)
  await login(scan, 'luis')
  await scan.getByRole('link', { name: 'SCANEAZĂ CLIENTUL' }).click()
  await scan.waitForURL(`**/admin/clientes/${code}`)
  await scan.getByRole('heading', { name: 'Carmen Ortega' }).waitFor()

  for (let n = 1; n <= 3; n++) {
    await scan.getByRole('button', { name: 'ADAUGĂ ȘTAMPILĂ' }).click()
    assert.equal(await scan.getByText(/a primit deja o ștampilă azi/).count(), n > 1 ? 1 : 0)
    if (n === 2) await shot(scan, 'confirmar')
    await scan.getByRole('button', { name: 'Adaugă ștampila', exact: true }).last().dblclick({ noWaitAfter: true }).catch(() => {})
    await scan.getByText(n < 3 ? `Ștampilă adăugată. Are ${n} din 3.` : 'Card complet. Schimb gratuit deblocat.').waitFor()
    // La tarjeta del cliente se actualiza sola
    if (n === 2) {
      await client.getByText('Mai ai 1 schimb până la cel gratuit.').waitFor({ timeout: 8000 })
      await shot(client, 'cliente', { fullPage: true })
      await shot(scan, 'ficha', { fullPage: true })
    }
  }
  await client.getByText('FELICITĂRI! URMĂTORUL TĂU SCHIMB DE ULEI ESTE GRATUIT.').waitFor({ timeout: 8000 })
  await shot(client, 'cliente-gratis')
  assert.equal(await scan.getByRole('button', { name: 'ADAUGĂ ȘTAMPILĂ' }).count(), 0)

  // El otro móvil sigue con la ficha antigua: no puede sellar sobre algo que ya ha cambiado
  await admin.getByRole('button', { name: 'Închide' }).click()
  await admin.getByRole('button', { name: 'ADAUGĂ ȘTAMPILĂ' }).click()
  await admin.getByRole('button', { name: 'Adaugă ștampila', exact: true }).last().click()
  await admin.getByText(/Cardul a fost modificat de pe alt dispozitiv/).waitFor()
  await admin.getByRole('button', { name: 'FOLOSEȘTE SCHIMBUL GRATUIT' }).waitFor()

  await admin.getByRole('link', { name: 'Acasă' }).click()
  await admin.locator('.rows').first().getByText('Carmen Ortega').first().waitFor()
  await shot(admin, 'panel', { fullPage: true })
  await admin.goBack()

  await admin.getByRole('button', { name: 'FOLOSEȘTE SCHIMBUL GRATUIT' }).click()
  await scan.getByRole('button', { name: 'FOLOSEȘTE SCHIMBUL GRATUIT' }).click()
  await scan.getByRole('button', { name: 'Folosește', exact: true }).click()
  await scan.getByText('Schimbul gratuit a fost folosit. Începe un card nou.').waitFor()
  await admin.getByRole('button', { name: 'Folosește', exact: true }).click()
  await admin.getByText('Această recompensă a fost deja folosită.').waitFor()

  await client.getByText('Mai ai 3 schimburi până la cel gratuit.').waitFor({ timeout: 8000 })
  assert.equal(await client.locator('.rows li').count(), 4)

  await scan.getByRole('link', { name: 'Acasă' }).click()
  await scan.getByRole('button', { name: 'Folosite' }).click()
  await scan.getByText('Carmen Ortega').first().waitFor()
  await scan.getByRole('link', { name: 'Clienți', exact: true }).click()
  await scan.getByLabel('Caută după nume sau număr').fill(plate)
  await scan.waitForURL(/q=/)
  await scan.getByText('Carmen Ortega').waitFor()
  assert.equal(await scan.locator('.rows li').count(), 1)
  await shot(scan, 'clientes')

  // Sin conexión: avisa, y el reintento cuenta una sola vez aunque la respuesta se hubiera perdido
  await scan.getByText('Carmen Ortega').click()
  await scan.getByRole('button', { name: 'ADAUGĂ ȘTAMPILĂ' }).click()
  await scan.route('**/rpc/add_stamp', async (r) => { await r.fetch(); await r.abort() }, { times: 1 })
  const confirm = scan.getByRole('button', { name: 'Adaugă ștampila', exact: true }).last()
  await confirm.click()
  await scan.getByText('Fără conexiune.').waitFor()
  await confirm.click()
  await scan.getByText('Ștampilă adăugată. Are 1 din 3.').waitFor()
  await scan.getByText('1 din 3', { exact: true }).waitFor()

  // El móvil del cliente recuerda su tarjeta; al salir, el panel queda cerrado
  await client.goto(WEB)
  await shot(client, 'inicio')
  await client.getByRole('link', { name: 'Vezi cardul meu' }).click()
  await client.waitForURL(url)
  await scan.getByRole('button', { name: 'Ieșire' }).click()
  await scan.waitForURL('**/admin')
  await scan.goto(`${WEB}/admin/clientes/${code}`)
  await scan.waitForURL('**/admin')
  assert.deepEqual(errors, [])
})

test('sin cámara se puede escribir el código', async () => {
  const page = await (await (await launch()).newContext(phone)).newPage()
  await page.goto(`${WEB}/admin/escanear`)
  await page.waitForURL('**/admin')
  await login(page)
  await page.getByText('Scrie codul cardului.').or(page.getByText(/Camera este blocată/)).waitFor()
  const input = page.getByLabel('Codul cardului'), open = page.getByRole('button', { name: 'Deschide fișa' })
  await input.fill('abc'); await open.click()
  await page.getByText(/Codul are 8 litere și cifre/).waitFor()
  await input.fill('AAAA-AAAA'); await open.click()
  await page.getByText('Nu există niciun client cu acest cod.').waitFor()
  await shot(page, 'sin-camara')
  await page.getByRole('link', { name: 'Clienți', exact: true }).click()
  await page.getByRole('button', { name: 'Client nou' }).click()
  await page.getByRole('textbox', { name: 'Nume' }).fill('Sin Matrícula')
  await page.getByRole('button', { name: 'Creează cardul' }).click()
  const shown = await page.locator('.qr-caption').innerText()
  await page.getByRole('button', { name: 'Închide' }).click()
  await page.getByRole('link', { name: 'Scanează', exact: true }).click()
  await input.fill(shown.toLowerCase()); await open.click()
  await page.getByRole('heading', { name: 'Sin Matrícula' }).waitFor()
})

test('alta desde el QR del mostrador', async () => {
  const page = await (await (await launch()).newContext(phone)).newPage()
  await page.goto(WEB)
  await shot(page, 'alta')
  const plate = `${String(Date.now()).slice(-4)} JTB`
  await page.getByLabel(/Nume/).fill('Raúl')
  await page.getByLabel(/Număr/).fill(plate)
  await page.getByRole('button', { name: 'Adaugă cardul în Wallet' }).click()
  await page.waitForURL('**/cliente/*')
  await page.getByText('Mai ai 3 schimburi până la cel gratuit.').waitFor()
  await page.goto(WEB)
  await page.getByRole('link', { name: 'Vezi cardul meu' }).waitFor()
  const other = await (await (await launch()).newContext(phone)).newPage()
  await other.goto(WEB)
  await other.getByLabel(/Număr/).fill(plate)
  await other.getByRole('button', { name: 'Adaugă cardul în Wallet' }).click()
  await other.getByText('Scrie numele tău.').waitFor()
  await other.getByLabel(/Nume/).fill('Ioana')
  await other.getByRole('button', { name: 'Adaugă cardul în Wallet' }).click()
  await other.getByText(/Acest număr de înmatriculare are deja un card/).waitFor()
  await other.getByLabel(/Număr/).fill('')
  await other.getByRole('button', { name: 'Adaugă cardul în Wallet' }).click()
  await other.waitForURL('**/cliente/*')
})

test('descargar la lista y eliminar un cliente', async () => {
  const page = await (await (await launch()).newContext(phone)).newPage()
  await page.goto(WEB)
  await page.getByLabel(/Nume/).fill('=1+1 "Test"')
  await page.getByRole('button', { name: 'Adaugă cardul în Wallet' }).click()
  await page.waitForURL('**/cliente/*')
  const code = page.url().split('/').pop()
  await page.goto(`${WEB}/admin/clientes`)
  await login(page)
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Descarcă lista de clienți' }).click()])
  assert.match(file.suggestedFilename(), /^clienti-\d{4}-\d\d-\d\d\.csv$/)
  const text = readFileSync(await file.path(), 'utf8')
  assert.ok(text.includes(`"'=1+1 ""Test""";"";"${code}";"0";"Nu"`), text.slice(0, 400))

  await page.goto(`${WEB}/admin/clientes/${code}`)
  await page.getByRole('button', { name: 'Șterge clientul' }).click()
  await shot(page, 'eliminar')
  await page.getByRole('button', { name: 'Șterge', exact: true }).click()
  await page.getByText('Client șters.').waitFor()
  await page.waitForURL('**/admin/clientes')
  await page.goto(`${WEB}/cliente/${code}`)
  await page.getByText('Nu găsim acest card').waitFor()
  await page.getByRole('link', { name: 'Creează un card nou' }).click()
  await page.getByLabel(/Nume/).waitFor()
})

test('QR ajeno, cuenta sin permiso y tarjeta inexistente', async () => {
  const ctx = await (await launch(await camera('https://example.com/menu'))).newContext({ ...phone, permissions: ['camera'] })
  const page = await ctx.newPage()
  await page.goto(`${WEB}/cliente/AAAAAAAA`)
  await page.getByText('Nu găsim acest card').waitFor()
  await page.goto(`${WEB}/admin`)
  await login(page, 'intruso')
  await page.getByText('Acest cont nu are acces la panoul service-ului.').waitFor()
  await login(page)
  await page.getByRole('link', { name: 'SCANEAZĂ CLIENTUL' }).click()
  await page.getByText('Acest cod QR nu aparține unui card al service-ului.').waitFor()
  await shot(page, 'escaner')
})

test('sin desbordes a 320 px ni en escritorio', async () => {
  const b = await launch()
  await Promise.all([320, 1280].map(async (width) => {
    const page = await (await b.newContext({ viewport: { width, height: 800 }, locale: 'ro-RO' })).newPage()
    const check = async (w) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w} a ${width}px`)
    await page.goto(`${WEB}/`); await page.getByRole('heading').first().waitFor(); await check('inicio')
    await page.goto(`${WEB}/admin`); await login(page)
    await page.getByText('Activitate recentă').waitFor(); await check('panel'); await shot(page, `panel-${width}`)
    await page.getByRole('link', { name: 'Clienți', exact: true }).click()
    await page.getByRole('button', { name: 'Client nou' }).click()
    await page.getByRole('textbox', { name: 'Nume' }).fill('Maximiliana Fernández de Córdoba y Villavicencio')
    await page.getByRole('button', { name: 'Creează cardul' }).click()
    await page.locator('.qr-caption').waitFor(); await check('qr')
    await page.getByRole('button', { name: 'Închide' }).click()
    await check('ficha'); await shot(page, `ficha-${width}`)
  }))
})
