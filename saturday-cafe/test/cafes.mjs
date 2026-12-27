// Buscador de cafeterías del Worker contra servidores simulados: orden, copia guardada y reserva cuando uno falla
import assert from 'node:assert/strict'; import http from 'node:http'; import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const PORT = 8790, URL = `http://localhost:${PORT}/`; let caido = false; const seen = [];
const osm = http.createServer((q, s) => { let b = ''; q.on('data', d => b += d); q.on('end', () => { seen.push(q.url + b); const send = (d, c = 200) => { s.writeHead(c, { 'content-type': 'application/json' }); s.end(JSON.stringify(d)); };
  if (q.url === '/o') return caido ? send({}, 504) : send({ elements: [{ type: 'node', id: 1, lat: 44.43, lon: 26.1, tags: { name: 'Bistro', amenity: 'cafe' } }, { type: 'way', id: 2, center: { lat: 44.44, lon: 26.1 }, tags: { name: 'Origo', cuisine: 'coffee_shop', 'addr:street': 'Lipscani', 'addr:housenumber': '9' } }, { type: 'node', id: 3, lat: 1, lon: 1, tags: { name: 'Lejos' } }] });
  if (q.url.startsWith('/api/')) return send({ features: [{ properties: { osm_type: 'N', osm_id: 7, name: 'Reserva', osm_value: 'cafe' }, geometry: { coordinates: [10.0, 50.0] } }] }); send([], 404); }); });
await new Promise(ok => osm.listen(8796, '127.0.0.1', ok));
const w = spawn('npx', ['wrangler', 'dev', '--local', '--port', PORT, '--inspector-port', '9343', '--persist-to', fs.mkdtempSync(path.join(os.tmpdir(), 'saturday-')), '--var', 'OVERPASS:http://127.0.0.1:8796/o', '--var', 'PHOTON:http://127.0.0.1:8796', '--var', 'GEOCODER:http://127.0.0.1:8796'], { stdio: 'ignore', detached: true });
const end = c => { try { process.kill(-w.pid); } catch {} process.exit(c); };
try {
  for (let i = 0; i < 80; i++) { if (await fetch(URL + 'api/me').then(r => r.status === 401, () => 0)) break; await new Promise(r => setTimeout(r, 500)); }
  let cookie = ''; const post = async (p, d) => { const r = await fetch(URL + 'api/' + p, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: URL.slice(0, -1), cookie }, body: JSON.stringify(d) }); cookie = r.headers.get('set-cookie')?.split(';')[0] || cookie; return [r.status, await r.json()]; };
  assert.equal((await post('cafes', { lat: 44.43, lng: 26.1 }))[0], 401); const reg = await post('register', { email: 'c@example.com', name: 'C', key: 'a'.repeat(64) }); assert.equal(reg[0], 200, JSON.stringify(reg));
  let [st, d] = await post('cafes', { lat: 44.43, lng: 26.1 }); assert.equal(st, 200); assert.deepEqual(d.cafes.map(c => c.n), ['Origo', 'Bistro']); assert.equal(d.cafes[0].a, 'Lipscani 9'); console.log('ok   ordena, junta la dirección y quita lo lejano');
  const n = seen.length; await post('cafes', { lat: 44.43, lng: 26.1 }); assert.equal(seen.length, n); console.log('ok   la segunda vez usa la copia guardada');
  caido = true; [st, d] = await post('cafes', { lat: 50, lng: 10 }); assert.deepEqual(d.cafes.map(c => c.n), ['Reserva']); console.log('ok   si un servidor falla, usa la reserva');
  assert.equal((await post('cafes', { lat: 'x', lng: 1 }))[0], 400); assert.ok(!seen.join().includes('c@example.com')); console.log('ok   rechaza datos malos y no manda datos personales'); end(0);
} catch (e) { console.log('FALLO', e.message.slice(0, 900)); end(1); }
