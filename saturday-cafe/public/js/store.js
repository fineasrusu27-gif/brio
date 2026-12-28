// Datos de la persona. Todo se guarda primero en memoria y se manda al almacén: el servidor propio o, dentro de claude.ai, su base de datos.
import { uid, debounce, toast } from './lib.js';
import { GRINDERS, lent } from './data.js';
const M = new Map(), dirty = new Set(), subs = new Set();
export const state = { ready: false, user: null, ai: false, mode: null, sync: 'ok', error: null };
export const subscribe = f => { subs.add(f); return () => subs.delete(f); };
let queued; const emit = () => { if (!queued) { queued = true; queueMicrotask(() => { queued = false; subs.forEach(f => f()); }); } };
export const touch = () => emit();
const key = (k, id) => k + ':' + id;
let A; // adaptador activo

export const get = (kind, id) => { const r = M.get(key(kind, id)); return r?.data ? { ...r.data, id } : null; };
export const list = kind => { const o = []; for (const r of M.values()) if (r.kind === kind && r.data) o.push({ ...r.data, id: r.id }); return o; };
export function save(kind, doc) {
  const { id = uid(), ...d } = doc; const data = JSON.parse(JSON.stringify(d)); data.createdAt ||= Date.now();
  const r = { kind, id, u: Date.now(), data }; M.set(key(kind, id), r); dirty.add(key(kind, id)); A.put(r); emit(); return { ...data, id };
}
export const patch = (kind, id, p) => { const d = get(kind, id); return d && save(kind, { ...d, ...p }); };
export function remove(kind, id) {
  const old = get(kind, id); if (!old) return; const r = { kind, id, u: Date.now(), data: null }; M.set(key(kind, id), r); dirty.add(key(kind, id)); A.put(r); emit();
  toast('Eliminado', { label: 'Deshacer', run: () => save(kind, old) });
}
export function removeMany(kind, ids, text) {
  const old = ids.map(id => get(kind, id)).filter(Boolean); old.forEach(d => { const r = { kind, id: d.id, u: Date.now(), data: null }; M.set(key(kind, d.id), r); dirty.add(key(kind, d.id)); A.put(r); }); emit();
  toast(text, { label: 'Deshacer', run: () => old.forEach(d => save(kind, d)) });
}
export const prefs = () => get('prefs', 'main') || {};
export const setPrefs = p => save('prefs', { ...prefs(), ...p, id: 'main' });
const receive = rows => { let ch = false; for (const r of rows) { const k = key(r.kind, r.id), mine = M.get(k); if (dirty.has(k) && mine && mine.u > r.u) continue; if (mine && mine.u > r.u) continue; M.set(k, r); dirty.delete(k); ch = true; } if (ch) emit(); };

/* Consultas habituales */
export const grinders = () => list('grinder').sort((a, b) => a.createdAt - b.createdAt).map(g => { const c = GRINDERS.find(x => x.id === g.catalog); return c ? { ...c, ...g, ranges: c.ranges, src: c.src } : { ranges: {}, nudge: [g.step * 2 || 2, g.step || 1], ...g }; });
export const grinder = id => grinders().find(g => g.id === id) || lent(id);
export const currentCoffee = () => { const c = get('coffee', prefs().current); return c || list('coffee').filter(c => !c.finished).sort((a, b) => (b.openDate || '').localeCompare(a.openDate || '') || b.createdAt - a.createdAt)[0] || null; };
export const brews = () => list('brew').sort((a, b) => b.at - a.at);
export const family = root => list('recipe').filter(r => (r.rootId || r.id) === root).sort((a, b) => (a.version || 1) - (b.version || 1));
export const ratingOf = (field, id) => { const v = list('brew').filter(b => b[field] === id && b.rating); return v.length ? v.reduce((a, b) => a + b.rating, 0) / v.length : null; };

/* ---------- Servidor propio ---------- */
export class ApiError extends Error { constructor(s, c) { super(c); this.status = s; this.code = c; } }
/* Los amigos de ejemplo contestan por el servidor mientras están puestos */
export const hook = { api: null, photo: null };
export const api = (path, data, opt = {}) => hook.api ? hook.api(path, data, opt, () => call(path, data, opt)) : call(path, data, opt);
async function call(path, data, opt) {
  let r; try { r = await fetch('api/' + path, data === undefined ? { credentials: 'same-origin', ...opt } : { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), ...opt }); } catch { throw new ApiError(0, 'red'); }
  const d = await r.json().catch(() => ({})); if (!r.ok) throw new ApiError(r.status, d.error || 'servidor'); return d;
}
/* La contraseña se transforma en el navegador; al servidor solo llega el resultado. */
export async function stretch(email, pass) {
  const e = new TextEncoder(), k = await crypto.subtle.importKey('raw', e.encode(pass.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: 600000, salt: e.encode('saturday-cafe:' + email.trim().toLowerCase()) }, k, 256);
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const idb = { // copia local para abrir sin conexión
  db: null,
  async open(name) { this.db = await new Promise(ok => { try { const r = indexedDB.open(name, 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); } catch { ok(null); } }); },
  tx(mode, f) { return new Promise(ok => { if (!this.db) return ok(null); try { const t = this.db.transaction('kv', mode), q = f(t.objectStore('kv')); t.oncomplete = () => ok(q?.result ?? null); t.onerror = t.onabort = () => ok(null); } catch { ok(null); } }); },
  all() { return this.tx('readonly', s => s.getAll()); }, get(k) { return this.tx('readonly', s => s.get(k)); }, set(k, v) { return this.tx('readwrite', s => s.put(v, k)); },
  many(rows) { return this.tx('readwrite', s => { rows.forEach(r => s.put(r, 'd:' + key(r.kind, r.id))); }); },
};
const ls = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
export { ls };

function serverAdapter() {
  let since = 0, busy = null, again = false, timer;
  async function sync() {
    if (busy) { again = true; return busy; }
    busy = (async () => {
      try {
        do {
          again = false; const ks = [...dirty].slice(0, 100), docs = ks.map(k => M.get(k)).filter(Boolean);
          const d = await api('sync', { since, docs }); since = d.rev;
          ks.forEach((k, i) => { if (M.get(k)?.u === docs[i]?.u) dirty.delete(k); });
          receive(d.docs); await idb.many([...docs.map(r => ({ ...M.get(key(r.kind, r.id)), dirty: dirty.has(key(r.kind, r.id)) })), ...d.docs]); await idb.set('since', since);
          if (d.more || dirty.size) again = true;
        } while (again);
        set('ok');
      } catch (e) {
        if (e.status === 401) { state.user = null; ls.set('sc.user', null); emit(); }
        else { set(e.code === 'red' ? 'offline' : 'error'); if (e.status === 413 || e.status === 507) toast(e.status === 507 ? 'Tu biblioteca está llena.' : 'Ese texto es demasiado largo para guardarse.'); }
      } finally { busy = null; }
    })(); return busy;
  }
  const set = s => { if (state.sync !== s) { state.sync = s; emit(); } }, soon = debounce(sync, 500);
  async function enter(user, ai, locked) {
    const first = state.user?.id !== user.id; state.user = user; state.ai = ai; state.locked = !!locked; ls.set('sc.user', user);
    if (first) { M.clear(); dirty.clear(); since = 0; await idb.open('saturday-' + user.id); for (const r of await idb.all() || []) if (r?.kind) { M.set(key(r.kind, r.id), { kind: r.kind, id: r.id, u: r.u, data: r.data }); if (r.dirty) dirty.add(key(r.kind, r.id)); } since = await idb.get('since') || 0; }
    if (!M.size) await sync(); else sync();
    clearInterval(timer); timer = setInterval(() => document.visibilityState === 'visible' && state.user && sync(), 45000);
    state.ready = true; emit();
  }
  addEventListener('online', () => state.user && sync()); document.addEventListener('visibilitychange', () => { if (state.user) document.visibilityState === 'visible' ? sync() : soon.flush(); });
  return {
    async start() {
      state.mode = 'server';
      try { const d = await api('me'); await enter(d.user, d.ai, d.locked); }
      catch (e) { const u = ls.get('sc.user'); if (e.status === 401 || !u) { ls.set('sc.user', null); state.ready = true; emit(); } else { state.sync = 'offline'; await enter(u, false); } }
      if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
    },
    enter: async d => { const m = await api('me'); await enter(d.user, m.ai, m.locked); },
    put(r) { idb.many([{ ...r, dirty: true }]); soon(); },
    async leave() { const n = 'saturday-' + state.user.id; await sync(); if (dirty.size) throw new ApiError(0, 'red'); await api('logout', {}); clearInterval(timer); idb.db?.close(); try { indexedDB.deleteDatabase(n); caches.keys().then(k => k.forEach(x => caches.delete(x))); } catch {} M.clear(); ls.set('sc.user', null); state.user = null; emit(); },
    async photo(blob) { const r = await api('photos', undefined, { method: 'POST', headers: { 'Content-Type': blob.type }, body: blob }); return r.id; },
    photoUrl: id => 'api/photos/' + id, dropPhoto: id => api('photos/' + id, undefined, { method: 'DELETE' }).catch(() => {}),
    ask: (kind, data, image) => api('ai', { kind, data, image }).then(r => r.result),
    cafes: (lat, lng, q) => api('cafes', { lat, lng, q }).then(r => r.cafes), sync,
    async checkAI() { try { const d = await api('me'); if (state.ai !== d.ai || state.locked !== d.locked) { state.ai = d.ai; state.locked = d.locked; emit(); } } catch {} },
  };
}

/* ---------- Dentro de claude.ai ---------- */
function claudeAdapter() {
  let col, assets, sample; const chain = new Map();
  return {
    async start() {
      state.mode = 'claude';
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); const id = await user?.id();
      if (!db || !id) { state.error = 'Abre esta página con tu sesión de Claude iniciada para ver tu biblioteca.'; state.ready = true; return emit(); }
      col = db.collection('data/users/' + id); state.user = { id, name: '', email: '' };
      const slow = setTimeout(() => { state.error = 'No se puede llegar a tus datos ahora mismo. Se sigue intentando.'; state.ready = true; emit(); }, 12000);
      col.onSnapshot(s => {
        receive(s.docs.map(d => ({ ...structuredClone(d.data()), rid: undefined })).filter(r => r.kind));
        if (!s.metadata.fromCache || s.size) { clearTimeout(slow); if (!s.metadata.fromCache) state.error = null; state.ready = true; emit(); }
      }, () => { clearTimeout(slow); state.error = 'Se ha perdido la conexión con tus datos. Vuelve a abrir la página.'; state.ready = true; emit(); });
      claude.use('assets').then(a => { assets = a; emit(); }); claude.use('sample').then(async s => { sample = s; state.ai = !!s; state.scan = !!(s && (await s.limits().catch(() => null))?.images); emit(); });
    },
    put(r) {
      const k = r.kind + '-' + r.id, p = (chain.get(k) || Promise.resolve()).then(async () => { if (M.get(key(r.kind, r.id)) !== r) return; await col.doc(k).set({ kind: r.kind, id: r.id, u: r.u, data: r.data }); dirty.delete(key(r.kind, r.id)); if (state.sync !== 'ok') { state.sync = 'ok'; emit(); } }).catch(e => { state.sync = 'error'; emit(); toast(e?.code === 'quota_exceeded' ? 'Tu biblioteca está llena.' : 'No se ha podido guardar el último cambio.', { label: 'Reintentar', run: () => A.put(M.get(key(r.kind, r.id))) }); });
      chain.set(k, p);
    },
    async photo(blob) { if (!assets) throw new Error('foto'); return (await assets.upload(blob)).id; },
    photoUrl: id => '/_blob/' + id, dropPhoto: id => assets?.delete(id).catch(() => {}),
    async ask(kind, data, image) {
      const { prompt } = await import('./prompts.js'), p = prompt(kind, data);
      const say = `${p.system}\n\nResponde solo con un objeto JSON que cumpla este esquema, con todas sus claves:\n${JSON.stringify(p.schema)}\n\n${p.user}`;
      try { return await sample.json(say, { cache: false, ...(image ? { images: image } : {}) }); } catch (e) { throw new ApiError(0, { not_granted: 'permiso', sampling_disabled: 'permiso', rate_limited: 'limite', cancelled: 'cancelado' }[e?.code] || 'ia'); }
    },
    cafes: null, sync() {}, checkAI() {},
  };
}
A = globalThis.claude?.use ? claudeAdapter() : serverAdapter();
export const backend = A;
export const photoUrl = id => hook.photo?.(id) || A.photoUrl(encodeURIComponent(id));
export function exportAll() { const o = { app: 'Saturday Cafe', date: new Date().toISOString() }; for (const r of M.values()) if (r.data) (o[r.kind] ||= []).push({ id: r.id, ...r.data }); return JSON.stringify(o, null, 2); }
