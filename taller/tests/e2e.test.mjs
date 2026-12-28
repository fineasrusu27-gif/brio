// Recorre los flujos en un navegador real: panel en el móvil del mecánico, tarjeta en el del cliente.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import QRCode from 'qrcode'
import { api, WEB, web } from './gateway.mjs'

const { chromium, devices } = createRequire(import.meta.url)('playwright')
const phone = { ...devices['iPhone 13'], defaultBrowserType: undefined, locale: 'es-ES' }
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
  await page.getByLabel('Correo').fill(`${user}@taller.test`)
  await page.getByLabel('Contraseña').fill(password)
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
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
  await admin.getByText('El correo o la contraseña no son correctos.').waitFor()
  await shot(admin, 'login')
  await login(admin)
  await admin.waitForURL('**/admin/clientes')

  const plate = `${String(Date.now()).slice(-4)} LKM`
  await admin.getByRole('button', { name: 'Nuevo cliente' }).click()
  await admin.getByRole('textbox', { name: 'Nombre' }).fill('Carmen Ortega')
  await admin.getByLabel(/Matrícula/).last().fill(plate)
  await admin.getByRole('button', { name: 'Crear tarjeta' }).click()
  await admin.getByRole('img', { name: 'Código QR: Carmen Ortega' }).waitFor()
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
  await client.getByText('Te faltan 3 cambios para conseguir el gratis.').waitFor()

  const mechanic = await (await launch(await camera(url))).newContext({ ...phone, permissions: ['camera'] })
  const scan = await mechanic.newPage()
  watch(scan, errors)
  await scan.goto(`${WEB}/admin`)
  await login(scan, 'luis')
  await scan.getByRole('link', { name: 'ESCANEAR CLIENTE' }).click()
  await scan.waitForURL(`**/admin/clientes/${code}`)
  await scan.getByRole('heading', { name: 'Carmen Ortega' }).waitFor()

  for (let n = 1; n <= 3; n++) {
    await scan.getByRole('button', { name: 'AÑADIR SELLO' }).click()
    assert.equal(await scan.getByText(/ya ha recibido un sello hoy/).count(), n > 1 ? 1 : 0)
    if (n === 2) await shot(scan, 'confirmar')
    await scan.getByRole('button', { name: 'Añadir sello', exact: true }).last().dblclick({ noWaitAfter: true }).catch(() => {})
    await scan.getByText(n < 3 ? `Sello añadido. Lleva ${n} de 3.` : 'Tarjeta completa. Cambio gratis desbloqueado.').waitFor()
    // La tarjeta del cliente se actualiza sola
    if (n === 2) {
      await client.getByText('Te falta 1 cambio para conseguir el gratis.').waitFor({ timeout: 8000 })
      await shot(client, 'cliente', { fullPage: true })
      await shot(scan, 'ficha', { fullPage: true })
    }
  }
  await client.getByText('¡ENHORABUENA! TU PRÓXIMO CAMBIO DE ACEITE ES GRATIS.').waitFor({ timeout: 8000 })
  await shot(client, 'cliente-gratis')
  assert.equal(await scan.getByRole('button', { name: 'AÑADIR SELLO' }).count(), 0)

  // El otro móvil sigue con la ficha antigua: no puede sellar sobre algo que ya ha cambiado
  await admin.getByRole('button', { name: 'Cerrar' }).click()
  await admin.getByRole('button', { name: 'AÑADIR SELLO' }).click()
  await admin.getByRole('button', { name: 'Añadir sello', exact: true }).last().click()
  await admin.getByText(/La tarjeta ha cambiado desde otro dispositivo/).waitFor()
  await admin.getByRole('button', { name: 'CANJEAR CAMBIO GRATIS' }).waitFor()

  await admin.getByRole('link', { name: 'Inicio' }).click()
  await admin.locator('.rows').first().getByText('Carmen Ortega').first().waitFor()
  await shot(admin, 'panel', { fullPage: true })
  await admin.goBack()

  await admin.getByRole('button', { name: 'CANJEAR CAMBIO GRATIS' }).click()
  await scan.getByRole('button', { name: 'CANJEAR CAMBIO GRATIS' }).click()
  await scan.getByRole('button', { name: 'Canjear', exact: true }).click()
  await scan.getByText('Cambio gratis canjeado. Empieza una tarjeta nueva.').waitFor()
  await admin.getByRole('button', { name: 'Canjear', exact: true }).click()
  await admin.getByText('Esta recompensa ya se ha canjeado.').waitFor()

  await client.getByText('Te faltan 3 cambios para conseguir el gratis.').waitFor({ timeout: 8000 })
  assert.equal(await client.locator('.rows li').count(), 4)

  await scan.getByRole('link', { name: 'Inicio' }).click()
  await scan.getByRole('button', { name: 'Utilizadas' }).click()
  await scan.getByText('Carmen Ortega').first().waitFor()
  await scan.getByRole('link', { name: 'Clientes', exact: true }).click()
  await scan.getByLabel('Buscar por nombre o matrícula').fill(plate)
  await scan.waitForURL(/q=/)
  await scan.getByText('Carmen Ortega').waitFor()
  assert.equal(await scan.locator('.rows li').count(), 1)
  await shot(scan, 'clientes')

  // Sin conexión: avisa, y el reintento cuenta una sola vez aunque la respuesta se hubiera perdido
  await scan.getByText('Carmen Ortega').click()
  await scan.getByRole('button', { name: 'AÑADIR SELLO' }).click()
  await scan.route('**/rpc/add_stamp', async (r) => { await r.fetch(); await r.abort() }, { times: 1 })
  const confirm = scan.getByRole('button', { name: 'Añadir sello', exact: true }).last()
  await confirm.click()
  await scan.getByText('Sin conexión.').waitFor()
  await confirm.click()
  await scan.getByText('Sello añadido. Lleva 1 de 3.').waitFor()
  await scan.getByText('1 de 3', { exact: true }).waitFor()

  // El móvil del cliente recuerda su tarjeta; al salir, el panel queda cerrado
  await client.goto(WEB)
  await shot(client, 'inicio')
  await client.getByRole('link', { name: 'Ver mi tarjeta' }).click()
  await client.waitForURL(url)
  await scan.getByRole('button', { name: 'Salir' }).click()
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
  await page.getByText('Escribe el código de la tarjeta.').or(page.getByText(/cámara está bloqueada/)).waitFor()
  const input = page.getByLabel('Código de la tarjeta'), open = page.getByRole('button', { name: 'Abrir ficha' })
  await input.fill('abc'); await open.click()
  await page.getByText(/El código tiene 8 letras y números/).waitFor()
  await input.fill('AAAA-AAAA'); await open.click()
  await page.getByText('No hay ningún cliente con ese código.').waitFor()
  await shot(page, 'sin-camara')
  await page.getByRole('link', { name: 'Clientes', exact: true }).click()
  await page.getByRole('button', { name: 'Nuevo cliente' }).click()
  await page.getByRole('textbox', { name: 'Nombre' }).fill('Sin Matrícula')
  await page.getByRole('button', { name: 'Crear tarjeta' }).click()
  const shown = await page.locator('.qr-caption').innerText()
  await page.getByRole('button', { name: 'Cerrar' }).click()
  await page.getByRole('link', { name: 'Escanear', exact: true }).click()
  await input.fill(shown.toLowerCase()); await open.click()
  await page.getByRole('heading', { name: 'Sin Matrícula' }).waitFor()
})

test('alta desde el QR del mostrador', async () => {
  const page = await (await (await launch()).newContext(phone)).newPage()
  await page.goto(WEB)
  await shot(page, 'alta')
  const plate = `${String(Date.now()).slice(-4)} JTB`
  await page.getByLabel(/Nombre/).fill('Raúl')
  await page.getByLabel(/Matrícula/).fill(plate)
  await page.getByRole('button', { name: 'Añadir mi tarjeta al Wallet' }).click()
  await page.waitForURL('**/cliente/*')
  await page.getByText('Te faltan 3 cambios para conseguir el gratis.').waitFor()
  await page.goto(WEB)
  await page.getByRole('link', { name: 'Ver mi tarjeta' }).waitFor()
  const other = await (await (await launch()).newContext(phone)).newPage()
  await other.goto(WEB)
  await other.getByLabel(/Matrícula/).fill(plate)
  await other.getByRole('button', { name: 'Añadir mi tarjeta al Wallet' }).click()
  await other.getByText(/Esa matrícula ya tiene tarjeta/).waitFor()
  await other.getByLabel(/Matrícula/).fill('')
  await other.getByRole('button', { name: 'Añadir mi tarjeta al Wallet' }).click()
  await other.waitForURL('**/cliente/*')
})

test('QR ajeno, cuenta sin permiso y tarjeta inexistente', async () => {
  const ctx = await (await launch(await camera('https://example.com/menu'))).newContext({ ...phone, permissions: ['camera'] })
  const page = await ctx.newPage()
  await page.goto(`${WEB}/cliente/AAAAAAAA`)
  await page.getByText('No encontramos esta tarjeta').waitFor()
  await page.goto(`${WEB}/admin`)
  await login(page, 'intruso')
  await page.getByText('Esta cuenta no tiene acceso al panel del taller.').waitFor()
  await login(page)
  await page.getByRole('link', { name: 'ESCANEAR CLIENTE' }).click()
  await page.getByText('Este QR no es de una tarjeta del taller.').waitFor()
  await shot(page, 'escaner')
})

test('sin desbordes a 320 px ni en escritorio', async () => {
  const b = await launch()
  await Promise.all([320, 1280].map(async (width) => {
    const page = await (await b.newContext({ viewport: { width, height: 800 }, locale: 'es-ES' })).newPage()
    const check = async (w) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w} a ${width}px`)
    await page.goto(`${WEB}/`); await page.getByRole('heading').first().waitFor(); await check('inicio')
    await page.goto(`${WEB}/admin`); await login(page)
    await page.getByText('Última actividad').waitFor(); await check('panel'); await shot(page, `panel-${width}`)
    await page.getByRole('link', { name: 'Clientes', exact: true }).click()
    await page.getByRole('button', { name: 'Nuevo cliente' }).click()
    await page.getByRole('textbox', { name: 'Nombre' }).fill('Maximiliana Fernández de Córdoba y Villavicencio')
    await page.getByRole('button', { name: 'Crear tarjeta' }).click()
    await page.locator('.qr-caption').waitFor(); await check('qr')
    await page.getByRole('button', { name: 'Cerrar' }).click()
    await check('ficha'); await shot(page, `ficha-${width}`)
  }))
})
