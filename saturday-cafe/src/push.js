// Avisos al móvil (Web Push). Las claves se crean solas la primera vez y se guardan en la base de datos
import { sabOf, pushAt, pushText } from '../public/js/sabado.js';
const E = new TextEncoder(), b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const EC = { name: 'ECDSA', namedCurve: 'P-256' }, DH = { name: 'ECDH', namedCurve: 'P-256' };
/* Solo a los servicios de avisos de los navegadores: la dirección la manda el móvil y no puede ser cualquiera */
const HOSTS = /^(fcm\.googleapis\.com|web\.push\.apple\.com|[a-z0-9-]+\.push\.apple\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.notify\.windows\.com)$/;
export const okPush = (e, env) => { try { const u = new URL(e); return u.protocol === 'https:' && !u.port && HOSTS.test(u.hostname) || !!env.PUSH_TEST && e.startsWith(env.PUSH_TEST); } catch { return false; } };
export async function keys(db) {
  const get = async () => JSON.parse(await db.prepare(`SELECT v FROM settings WHERE k = 'vapid'`).first('v') || 'null'); let k = await get(); if (k) return k;
  const p = await crypto.subtle.generateKey(EC, true, ['sign', 'verify']); k = { pub: b64(await crypto.subtle.exportKey('raw', p.publicKey)), jwk: await crypto.subtle.exportKey('jwk', p.privateKey) };
  await db.prepare(`INSERT OR IGNORE INTO settings VALUES ('vapid', ?)`).bind(JSON.stringify(k)).run(); return get();
}
const hkdf = async (salt, ikm, info, n) => new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8));
/* El contenido va cifrado para ese móvil (RFC 8291, aes128gcm) */
export async function seal(text, p256dh, auth) {
  const ua = un64(p256dh), me = await crypto.subtle.generateKey(DH, true, ['deriveBits']), pub = new Uint8Array(await crypto.subtle.exportKey('raw', me.publicKey)), salt = crypto.getRandomValues(new Uint8Array(16));
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', ua, DH, false, []) }, me.privateKey, 256)), ikm = await hkdf(un64(auth), shared, cat(E.encode('WebPush: info\0'), ua, pub), 32);
  const key = await crypto.subtle.importKey('raw', await hkdf(salt, ikm, E.encode('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']), iv = await hkdf(salt, ikm, E.encode('Content-Encoding: nonce\0'), 12);
  return cat(salt, new Uint8Array([0, 0, 16, 0, pub.length]), pub, new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, cat(E.encode(text), new Uint8Array([2])))));
}
async function vapid(k, endpoint, site) {
  const head = b64(E.encode('{"typ":"JWT","alg":"ES256"}')) + '.' + b64(E.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: site })));
  return `vapid t=${head}.${b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, await crypto.subtle.importKey('jwk', k.jwk, EC, false, ['sign']), E.encode(head)))}, k=${k.pub}`;
}
/* Devuelve false si ese móvil ya no quiere avisos */
export async function send(db, s, msg, site) {
  try { const r = await fetch(s.endpoint, { method: 'POST', redirect: 'manual', signal: AbortSignal.timeout(8000), headers: { Authorization: await vapid(await keys(db), s.endpoint, site), 'Content-Type': 'application/octet-stream', 'Content-Encoding': 'aes128gcm', TTL: '14400', Urgency: 'normal' }, body: await seal(JSON.stringify(msg), s.p256dh, s.auth) }); if (r.status >= 400) console.error('push', r.status); return ![400, 403, 404, 410].includes(r.status); } catch (e) { console.error('push', e.message); return true; }
}
/* Cada tres minutos, viernes y sábado: de 40 en 40, y cada móvil recibe cada aviso una sola vez */
export async function deliver(db, now, site) {
  const p = pushAt(now); if (!p) return 0; const mark = `${p.day}:${p.k}`, own = JSON.parse(await db.prepare(`SELECT v FROM settings WHERE k = 'sab'`).first('v') || 'null'), t = sabOf(p.day, own);
  if (p.k === 'fin' && !await db.prepare(`SELECT 1 x FROM settings WHERE k = ? AND v != '[]'`).bind('win:' + p.day).first()) return 0; // sin ganador no hay nada que avisar
  /* Se apuntan antes de mandar: si algo falla a medias, mejor que falte uno a que llegue dos veces */
  const { results } = await db.prepare(`UPDATE pushes SET sent = ?1 WHERE endpoint IN (SELECT endpoint FROM pushes WHERE sent != ?1 LIMIT 40) RETURNING *`).bind(mark).all();
  const ok = await Promise.all(results.map(s => { const [title, body] = pushText(p.k, t, s.lang === 'en'); return send(db, s, { title, body, url: './#sabado', tag: 'sabado' }, site); })), bad = results.filter((_, i) => !ok[i]);
  if (bad.length) await db.batch(bad.map(s => db.prepare(`DELETE FROM pushes WHERE endpoint = ?`).bind(s.endpoint))); return results.length;
}
