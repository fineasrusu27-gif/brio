// API de Saturday Cafe: cuentas, sincronización, fotos, IA y búsqueda de cafeterías.
import Anthropic from '@anthropic-ai/sdk';
import { prompt, KINDS, PHOTO } from '../public/js/prompts.js';
import { SOCIAL_SCHEMA, socialRoutes, perks, invited, forget, seesPhoto, limitsOf, welcome, paused, settle } from './social.js';
import { deliver } from './push.js';

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, salt TEXT NOT NULL, pass TEXT NOT NULL, recovery TEXT NOT NULL, created INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user_id)`,
  `CREATE TABLE IF NOT EXISTS docs (user_id TEXT NOT NULL, kind TEXT NOT NULL, id TEXT NOT NULL, data TEXT, u INTEGER NOT NULL, rev INTEGER NOT NULL, PRIMARY KEY (user_id, kind, id)) WITHOUT ROWID`,
  `CREATE INDEX IF NOT EXISTS docs_rev ON docs (user_id, rev)`,
  `CREATE TABLE IF NOT EXISTS photos (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, type TEXT NOT NULL, bytes BLOB NOT NULL, created INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS photos_user ON photos (user_id)`,
  `CREATE TABLE IF NOT EXISTS counters (k TEXT PRIMARY KEY, n INTEGER NOT NULL, until INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS cafes (k TEXT PRIMARY KEY, data TEXT NOT NULL, until INTEGER NOT NULL)`,
  ...SOCIAL_SCHEMA,
];
const KIND = new Set(['coffee', 'recipe', 'brew', 'tasting', 'place', 'grinder', 'method', 'collection', 'prefs', 'day', 'stamp', 'visit']);
const DAY = 864e5, SESSION = 180 * DAY, MAX_DOCS = 20000, MAX_PHOTOS = 1500;
let ready;
/* Las tablas se crean solas. Con una huella guardada, un servidor que arranca solo mira si ya están al día */
const MARK = String(SCHEMA.join(';').split('').reduce((h, c) => Math.imul(h, 31) + c.charCodeAt(0) | 0, 7));
async function tables(db) {
  if (await db.prepare(`SELECT v FROM settings WHERE k = 'schema'`).first('v').catch(() => '') === MARK) return;
  await db.batch([...SCHEMA.map(s => db.prepare(s)), db.prepare(`INSERT OR REPLACE INTO settings VALUES ('schema', ?)`).bind(MARK)]);
}
class Fail extends Error { constructor(status, code) { super(code); this.status = status; } }
const json = (d, status = 200, h = {}) => new Response(JSON.stringify(d), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...h } });
const enc = new TextEncoder(), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const rand = (n = 16) => hex(crypto.getRandomValues(new Uint8Array(n)));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const recoveryCode = () => [...crypto.getRandomValues(new Uint8Array(20))].map((b, i) => (i && i % 4 === 0 ? '-' : '') + 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
const normCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

async function count(db, k, max, ms) { // cuenta atómica con caducidad; falla si se pasa del tope
  const now = Date.now();
  const r = await db.prepare(`INSERT INTO counters (k, n, until) VALUES (?1, 1, ?2) ON CONFLICT (k) DO UPDATE SET n = CASE WHEN until < ?3 THEN 1 ELSE n + 1 END, until = CASE WHEN until < ?3 THEN ?2 ELSE until END RETURNING n`).bind(k, now + ms, now).first();
  if (r.n > max) throw new Fail(429, 'limite');
}
async function body(req, max = 1e6) {
  if (!/^application\/json/.test(req.headers.get('content-type') || '')) throw new Fail(415, 'formato');
  const t = await req.text(); if (t.length > max) throw new Fail(413, 'grande');
  let d; try { d = JSON.parse(t); } catch { throw new Fail(400, 'json'); }
  if (!d || typeof d !== 'object') throw new Fail(400, 'json'); return d;
}
const cookie = (req, token, age) => `sc=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${new URL(req.url).protocol === 'https:' ? '; Secure' : ''}`;
const tokenOf = req => (req.headers.get('cookie') || '').match(/(?:^|;\s*)sc=([a-f0-9]{64})/)?.[1];
async function auth(req, db) {
  const t = tokenOf(req); if (!t) throw new Fail(401, 'sesion');
  const u = await db.prepare(`SELECT u.id, u.email, u.name FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires > ?`).bind(await sha(t), Date.now()).first();
  if (!u) throw new Fail(401, 'sesion'); return u;
}
async function open(req, db, user, extra = {}) {
  if ((await limitsOf(db, user.id)).out) throw new Fail(403, 'suspendida');
  const t = rand(32), now = Date.now();
  await db.batch([db.prepare(`DELETE FROM sessions WHERE expires < ?`).bind(now), db.prepare(`INSERT INTO sessions VALUES (?, ?, ?)`).bind(await sha(t), user.id, now + SESSION)]);
  return json({ user: { id: user.id, email: user.email, name: user.name }, ...extra }, 200, { 'Set-Cookie': cookie(req, t, SESSION / 1000) });
}
/* La contraseña nunca llega al servidor: el navegador la estira con PBKDF2 (600.000 vueltas) y aquí se guarda otra vez resumida, con sal propia. */
const creds = d => {
  const email = String(d.email || '').trim().toLowerCase(), key = String(d.key || '');
  if (!/^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) throw new Fail(400, 'email');
  if (!/^[a-f0-9]{64}$/.test(key)) throw new Fail(400, 'clave'); return { email, key };
};
const ip = req => req.headers.get('cf-connecting-ip') || 'local';

const routes = {
  async 'POST register'(req, env, db) {
    const d = await body(req), { email, key } = creds(d), name = String(d.name || '').trim().slice(0, 60) || email.split('@')[0];
    if (await paused(db)) throw new Fail(403, 'cerrado');
    await count(db, 'reg:' + ip(req), 20, DAY);
    const salt = rand(), code = recoveryCode(), u = { id: rand(), email, name };
    try { await db.prepare(`INSERT INTO users VALUES (?, ?, ?, ?, ?, ?, ?)`).bind(u.id, email, name, salt, await sha(salt + key), await sha(salt + normCode(code)), Date.now()).run(); }
    catch (e) { if (/UNIQUE/i.test(String(e))) throw new Fail(409, 'existe'); throw e; }
    await invited(db, u, d.invite).catch(e => console.error('invite', e));
    await welcome(db, u).catch(e => console.error('welcome', e));
    return open(req, db, u, { recovery: code });
  },
  async 'POST login'(req, env, db) {
    const { email, key } = creds(await body(req));
    await count(db, `login:${email}:${ip(req)}`, 12, 15 * 6e4);
    const u = await db.prepare(`SELECT * FROM users WHERE email = ?`).bind(email).first();
    if (!same(await sha((u?.salt || 'x') + key), u?.pass || '0'.repeat(64))) throw new Fail(401, 'credenciales');
    return open(req, db, u);
  },
  async 'POST reset'(req, env, db) {
    const d = await body(req), { email, key } = creds(d);
    await count(db, `reset:${email}`, 8, DAY);
    const u = await db.prepare(`SELECT * FROM users WHERE email = ?`).bind(email).first();
    if (!same(await sha((u?.salt || 'x') + normCode(d.code)), u?.recovery || '0'.repeat(64))) throw new Fail(401, 'codigo'); if ((await limitsOf(db, u.id)).out) throw new Fail(403, 'suspendida');
    const salt = rand(), code = recoveryCode();
    await db.batch([db.prepare(`UPDATE users SET salt = ?, pass = ?, recovery = ? WHERE id = ?`).bind(salt, await sha(salt + key), await sha(salt + normCode(code)), u.id), db.prepare(`DELETE FROM sessions WHERE user_id = ?`).bind(u.id)]);
    return open(req, db, u, { recovery: code });
  },
  async 'POST logout'(req, env, db) {
    const t = tokenOf(req); if (t) await db.prepare(`DELETE FROM sessions WHERE token = ?`).bind(await sha(t)).run();
    return json({ ok: true }, 200, { 'Set-Cookie': cookie(req, '', 0) });
  },
  async 'GET me'(req, env, db) { const u = await auth(req, db), { ai } = await perks(db, u), on = !!env.ANTHROPIC_API_KEY; return json({ user: u, ai: ai && on, locked: on && !ai }); },
  async 'POST delete-account'(req, env, db) {
    const u = await auth(req, db), { key } = creds({ ...(await body(req)), email: u.email });
    const r = await db.prepare(`SELECT salt, pass FROM users WHERE id = ?`).bind(u.id).first();
    if (!same(await sha(r.salt + key), r.pass)) throw new Fail(401, 'credenciales');
    await db.batch(['docs', 'photos', 'sessions'].map(t => db.prepare(`DELETE FROM ${t} WHERE user_id = ?`).bind(u.id)).concat(forget(db, u.id), db.prepare(`DELETE FROM users WHERE id = ?`).bind(u.id)));
    return json({ ok: true }, 200, { 'Set-Cookie': cookie(req, '', 0) });
  },
  /* Sincronización: recibe los cambios locales, gana la edición más reciente y devuelve lo que haya cambiado desde `since`. */
  async 'POST sync'(req, env, db) {
    const u = await auth(req, db), d = await body(req, 6e6), since = Number(d.since) || 0, docs = Array.isArray(d.docs) ? d.docs : [], now = Date.now();
    if (docs.length > 200) throw new Fail(413, 'grande');
    const lost = [];
    if (docs.length) {
      for (const x of docs) { if (!KIND.has(x?.kind) || !/^[a-z0-9]{1,40}$/.test(x.id || '') || !Number.isFinite(x.u)) throw new Fail(400, 'documento'); if (x.data != null && (typeof x.data !== 'object' || JSON.stringify(x.data).length > 1e5)) throw new Fail(413, 'grande'); }
      const n = await db.prepare(`SELECT COUNT(*) n FROM docs WHERE user_id = ?`).bind(u.id).first('n'); if (n + docs.length > MAX_DOCS) throw new Fail(507, 'lleno');
      const q = db.prepare(`INSERT INTO docs (user_id, kind, id, data, u, rev) VALUES (?1, ?2, ?3, ?4, ?5, (SELECT COALESCE(MAX(rev), 0) + 1 FROM docs WHERE user_id = ?1)) ON CONFLICT (user_id, kind, id) DO UPDATE SET data = excluded.data, u = excluded.u, rev = excluded.rev WHERE excluded.u >= docs.u`);
      const r = await db.batch(docs.map(x => q.bind(u.id, x.kind, x.id, x.data == null ? null : JSON.stringify(x.data), Math.min(x.u, now + 6e4))));
      r.forEach((x, i) => { if (!x.meta.changes) lost.push(docs[i]); });
    }
    const { results } = await db.prepare(`SELECT kind, id, data, u, rev FROM docs WHERE user_id = ? AND rev > ? ORDER BY rev LIMIT 1000`).bind(u.id, since).all();
    const out = r => ({ kind: r.kind, id: r.id, u: r.u, data: r.data ? JSON.parse(r.data) : null });
    const extra = lost.length ? (await db.batch(lost.map(x => db.prepare(`SELECT kind, id, data, u FROM docs WHERE user_id = ? AND kind = ? AND id = ?`).bind(u.id, x.kind, x.id)))).flatMap(r => r.results) : [];
    return json({ rev: results.at(-1)?.rev ?? since, more: results.length === 1000, docs: [...results, ...extra].map(out) });
  },
  async 'POST photos'(req, env, db) {
    const u = await auth(req, db), type = req.headers.get('content-type'); if (!/^image\/(jpeg|png|webp)$/.test(type || '')) throw new Fail(415, 'formato');
    const b = await req.arrayBuffer(); if (b.byteLength > 1.5e6 || !b.byteLength) throw new Fail(413, 'grande');
    if (await db.prepare(`SELECT COUNT(*) n FROM photos WHERE user_id = ?`).bind(u.id).first('n') >= MAX_PHOTOS) throw new Fail(507, 'lleno');
    const id = rand(); await db.prepare(`INSERT INTO photos VALUES (?, ?, ?, ?, ?)`).bind(id, u.id, type, b, Date.now()).run(); return json({ id });
  },
  async 'GET photos'(req, env, db, id) {
    const u = await auth(req, db), p = await db.prepare(`SELECT type, bytes FROM photos WHERE id = ? AND (user_id = ? OR ?)`).bind(id || '', u.id, await seesPhoto(db, u.id, id || '') ? 1 : 0).first();
    if (!p) throw new Fail(404, 'foto');
    return new Response(new Uint8Array(p.bytes), { headers: { 'Content-Type': p.type, 'Cache-Control': 'private, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
  },
  async 'DELETE photos'(req, env, db, id) { const u = await auth(req, db); await db.prepare(`DELETE FROM photos WHERE id = ? AND user_id = ?`).bind(id || '', u.id).run(); return json({ ok: true }); },
  async 'POST ai'(req, env, db) {
    const u = await auth(req, db); if (!env.ANTHROPIC_API_KEY) throw new Fail(503, 'sin-ia');
    if (!(await perks(db, u)).ai) throw new Fail(403, 'sin-acceso');
    const d = await body(req, 3e6); if (!KINDS.includes(d.kind)) throw new Fail(400, 'tipo');
    if (JSON.stringify(d.data ?? null).length > 6e4) throw new Fail(413, 'grande');
    if (PHOTO.includes(d.kind) && !/^[A-Za-z0-9+/=]{100,2800000}$/.test(d.image || '')) throw new Fail(400, 'foto');
    const day = new Date().toISOString().slice(0, 10);
    await count(db, `ai:${u.id}:${day}`, +env.AI_DAILY_USER || 40, DAY); await count(db, `ai:${day}`, +env.AI_DAILY_TOTAL || 300, DAY);
    return json({ result: await claude(env, d) });
  },
  /* Un audio al Barista: aquí se pasa a texto y no se guarda */
  async 'POST voice'(req, env, db) {
    const u = await auth(req, db); if (!env.AI && !env.VOICE_URL) throw new Fail(503, 'sin-voz'); if (!(await perks(db, u)).ai) throw new Fail(403, 'sin-acceso');
    const { audio, lang } = await body(req, 3e6); if (typeof audio !== 'string' || !/^[A-Za-z0-9+/]{400,2900000}={0,2}$/.test(audio)) throw new Fail(400, 'audio');
    const day = new Date().toISOString().slice(0, 10); await count(db, `voz:${u.id}:${day}`, 60, DAY); await count(db, `voz:${day}`, 400, DAY);
    const d = { audio, language: ['en', 'ro'].includes(lang) ? lang : 'es' }; let r; try { r = env.VOICE_URL ? await fetch(env.VOICE_URL, { method: 'POST', body: JSON.stringify(d) }).then(x => x.json()) : await env.AI.run('@cf/openai/whisper-large-v3-turbo', d); } catch (e) { console.error('voz', e.message); throw new Fail(502, 'voz'); }
    return json({ text: String(r?.text ?? r?.segments?.map(x => x.text).join(' ') ?? '').trim().slice(0, 600) });
  },
  /* Cafeterías de una ciudad, de OpenStreetMap. Solo salen las coordenadas de la ciudad y, si lo hay, el nombre buscado. */
  async 'POST cafes'(req, env, db) {
    const u = await auth(req, db), { lat, lng, q: text } = await body(req), q = String(text || '').trim().slice(0, 80);
    if (!(Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180)) throw new Fail(400, 'lugar');
    const k = `2:${lat.toFixed(2)},${lng.toFixed(2)},${q.toLowerCase()}`, now = Date.now(), old = await db.prepare(`SELECT data, until FROM cafes WHERE k = ?`).bind(k).first();
    if (old && old.until > now) return json({ cafes: JSON.parse(old.data) });
    await count(db, 'cafes:' + u.id, 80, DAY);
    // Se pregunta a la vez a varios servidores y se junta lo que llegue a tiempo
    const all = await Promise.allSettled(q ? [photon(env, lat, lng, q), nominatim(env, lat, lng, q)] : [overpass(env, lat, lng), photon(env, lat, lng, 'coffee'), photon(env, lat, lng, 'cafe'), nominatim(env, lat, lng, 'cafe')]);
    all.forEach(r => r.reason && console.error('cafes', r.reason.message)); const good = all.filter(r => r.value); let v = good.flatMap(r => r.value);
    if (!good.length) { if (old) return json({ cafes: JSON.parse(old.data) }); throw new Fail(502, 'cafes'); }
    const seen = new Set(); v = v.filter(c => c.n && near(c, lat, lng) < 40 && !seen.has(c.i) && seen.add(c.i)).sort((a, b) => b.s - a.s || !!b.a - !!a.a || near(a, lat, lng) - near(b, lat, lng)).slice(0, 150);
    if (v.length) await db.prepare(`INSERT INTO cafes VALUES (?1, ?2, ?3) ON CONFLICT (k) DO UPDATE SET data = ?2, until = ?3`).bind(k, JSON.stringify(v), now + (all[0].value ? 14 : 1) * DAY).run();
    return json({ cafes: v });
  },
};
Object.assign(routes, socialRoutes({ auth, body, json, count, sha, same, normCode, ip, Fail }));
const near = (c, lat, lng) => Math.hypot((c.lat - lat) * 111, (c.lng - lng) * 111 * Math.cos(lat * Math.PI / 180));
const ask = async (url, o = {}) => { const r = await fetch(url, { ...o, signal: AbortSignal.timeout(6000), headers: { 'User-Agent': 'SaturdayCafe/1.0', 'Accept-Language': 'es', ...o.headers } }); if (!r.ok) throw new Error(url.split('/')[2] + ' ' + r.status); return r.json(); };
const shop = (name, t = {}) => t.shop === 'coffee' || /coffee_shop/.test(t.cuisine || '') || /coffee|roast|specialty|especialidad|tostador/i.test(name) ? 1 : 0;
async function overpass(env, lat, lng) {
  const at = `(around:5000,${lat},${lng})`, d = await ask(env.OVERPASS || 'https://overpass-api.de/api/interpreter', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(`[out:json][timeout:6];(nwr[shop=coffee][name]${at};nwr[amenity=cafe][cuisine~"coffee_shop"][name]${at};nwr[amenity=cafe][name]${at};);out center 400;`) });
  return d.elements.map(({ id, type, tags: t = {}, ...e }) => ({ i: type[0] + id, n: t.name, a: [t['addr:street'], t['addr:housenumber']].filter(Boolean).join(' '), w: t.website || t['contact:website'] || t['contact:instagram'] || '', lat: e.lat ?? e.center?.lat, lng: e.lon ?? e.center?.lon, s: shop(t.name || '', t) }));
}
async function photon(env, lat, lng, q) {
  const d = await ask(`${env.PHOTON || 'https://photon.komoot.io'}/api/?limit=50&lat=${lat}&lon=${lng}&osm_tag=amenity:cafe&osm_tag=shop:coffee&q=${encodeURIComponent(q || 'coffee')}`);
  return d.features.map(({ properties: p, geometry: g }) => ({ i: String(p.osm_type || '')[0]?.toLowerCase() + p.osm_id, n: p.name, a: [p.street, p.housenumber].filter(Boolean).join(' '), w: '', lat: g.coordinates[1], lng: g.coordinates[0], s: shop(p.name || '', { shop: p.osm_value }) }));
}
async function nominatim(env, lat, lng, q) {
  const d = await ask(`${env.GEOCODER || 'https://nominatim.openstreetmap.org'}/search?format=jsonv2&addressdetails=1&limit=40&bounded=1&viewbox=${lng - .15},${lat + .1},${lng + .15},${lat - .1}&q=${encodeURIComponent(q || 'cafe')}`);
  return d.filter(p => p.type === 'cafe' || p.type === 'coffee').map(p => ({ i: String(p.osm_type || '')[0] + p.osm_id, n: p.name, a: [p.address?.road, p.address?.house_number].filter(Boolean).join(' '), w: '', lat: +p.lat, lng: +p.lon, s: shop(p.name || '', { shop: p.type }) }));
}
async function claude(env, { kind, data, image }) {
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, baseURL: env.ANTHROPIC_BASE_URL || undefined, maxRetries: 1, timeout: 120000 }), p = prompt(kind, data);
  let m;
  try {
    m = await client.beta.messages.create({
      model: env.MODEL || 'claude-opus-5-6', max_tokens: 16000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
      output_config: { effort: PHOTO.includes(kind) ? 'low' : 'medium', format: { type: 'json_schema', schema: p.schema } },
      system: p.system, messages: [{ role: 'user', content: [...(image ? [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: image } }] : []), { type: 'text', text: p.user }] }],
    });
  } catch (e) {
    console.error('claude', e?.status, e?.message);
    if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) throw new Fail(503, 'clave-ia');
    if (e instanceof Anthropic.RateLimitError) throw new Fail(429, 'ia-ocupada');
    throw new Fail(502, 'ia');
  }
  if (m.stop_reason !== 'end_turn') { console.error('claude stop', m.stop_reason); throw new Fail(502, 'ia'); }
  try { return JSON.parse(m.content.filter(b => b.type === 'text').map(b => b.text).join('')); } catch { throw new Fail(502, 'ia'); }
}

export default {
  /* Viernes y sábado, cada tres minutos: cierra el sábado cuando toca y manda los avisos */
  async scheduled(ev, env) { await (ready ||= tables(env.DB).catch(e => { ready = null; throw e; })); const now = env.SAB_TEST && ev.scheduledTime || Date.now(); await settle(env.DB, now); await deliver(env.DB, now, env.SITE); },
  async fetch(req, env) {
    const url = new URL(req.url), [, api, name, id] = url.pathname.split('/');
    if (api !== 'api') return env.ASSETS.fetch(req);
    try {
      const h = routes[`${req.method} ${name}`]; if (!h) throw new Fail(404, 'ruta');
      const o = req.headers.get('origin'); if (req.method !== 'GET' && o !== url.origin) throw new Fail(403, 'origen');
      await (ready ||= tables(env.DB).catch(e => { ready = null; throw e; }));
      return await h(req, env, env.DB, id);
    } catch (e) {
      if (e instanceof Fail) return json({ error: e.message }, e.status);
      console.error(e); return json({ error: 'servidor' }, 500);
    }
  },
};
