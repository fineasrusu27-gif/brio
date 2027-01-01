import { useState, useEffect, useRef, useMemo, useCallback, useLayoutEffect } from '../vendor/preact.js';
import { html, loc, lang, LANGS, tr, asis, applyLang, langSet, pick } from './i18n.js';
export { lang, LANGS, loc, tr, asis, applyLang, langSet, pick };
export { html, useState, useEffect, useRef, useMemo, useCallback, useLayoutEffect };
export { mmss, dec, num, clamp } from './engine.js';
export const uid = () => Date.now().toString(36) + [...crypto.getRandomValues(new Uint8Array(6))].map(b => (b % 36).toString(36)).join('');
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const toDate = v => typeof v === 'number' ? new Date(v) : /^\d{4}-\d\d-\d\d$/.test(v || '') ? new Date(+v.slice(0, 4), +v.slice(5, 7) - 1, +v.slice(8)) : null;
/* 950, 1,2K, 10K, 3M */
export const kilo = n => { const [d, u] = n >= 1e6 ? [1e6, 'M'] : n >= 1e3 ? [1e3, 'K'] : [1, '']; return (Math.floor(n / d * 10 + 1e-9) / 10).toLocaleString(loc, { maximumFractionDigits: 1 }) + u; };
export const fdate = (v, o = { day: 'numeric', month: 'long', year: 'numeric' }) => { const d = toDate(v); return d ? d.toLocaleDateString(loc, o) : ''; };
export const fshort = v => { const d = toDate(v); return d ? d.toLocaleDateString(loc, { day: 'numeric', month: 'short', ...(d.getFullYear() !== new Date().getFullYear() && { year: 'numeric' }) }) : ''; };
export const ftime = v => new Date(v).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
export const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const join = (...a) => a.flat().filter(Boolean).join(' · ');
export const plural = (n, a, b = a + 's') => `${n} ${n === 1 ? a : b}`;
export const debounce = (f, ms) => { let t; const g = (...a) => { clearTimeout(t); t = setTimeout(() => { t = 0; f(...a); }, ms); }; g.flush = (...a) => { if (t) { clearTimeout(t); t = 0; f(...a); } }; return g; };

/* Rutas en el hash: #vista o #vista-id */
export const route = () => { const h = decodeURIComponent(location.hash.slice(1)), i = h.indexOf('-'); return i < 0 ? { v: h || 'home', id: '' } : { v: h.slice(0, i), id: h.slice(i + 1) }; };
const here = () => location.hash || '#home', stack = [here()]; let dir = '', since = 0;
/* Hacia dónde se mueve la página: fwd, back, left, right. Si nadie lo ha dicho, es el gesto o el botón del móvil */
export const takeDir = () => {
  const d = dir, h = here(); dir = ''; if (d) return d;
  const i = stack.length > 1 ? stack.lastIndexOf(h, stack.length - 2) : -1; if (i >= 0) { stack.length = i + 1; return 'back'; } stack.push(h); return 'fwd';
};
export const go = (v, id, replace, d = 'fwd') => { const h = '#' + v + (id ? '-' + id : ''); if (h === here()) return scrollTo({ top: 0, behavior: 'smooth' }); dir = d || 'none'; if (replace) { stack[stack.length - 1] = h; history.replaceState(null, '', h); dispatchEvent(new HashChangeEvent('hashchange')); } else { stack.push(h); location.hash = h; } };
/* Vuelve a la página anterior distinta de esta; un segundo toque mientras tanto no hace nada */
export const back = (fallback = 'home', id) => {
  if (dir === 'back' && Date.now() - since < 600) return; since = Date.now(); let k = 1; while (k < stack.length && stack[stack.length - 1 - k] === here()) k++;
  if (k < stack.length) { dir = 'back'; stack.length -= k; history.go(-k); } else go(fallback, id, true, 'back');
};

const I = {
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', bean: 'M6 6c4-4 10-3 12 1s0 9-4 11-9 1-10-3 0-7 2-9zM17 6c-2 4-9 5-11 12', brew: 'M5 5h14l-5 10h-4zM8 19h8M12 15v4', journal: 'M6 4h12v16H6zM9 9h6M9 13h4', user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM5 20c1-4 4-5 7-5s6 1 7 5',
  spark: 'M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z', minus: 'M5 12h14', book: 'M7 4h10v16l-5-4-5 4z',
  back: 'M20 12H4M10 6l-6 6 6 6', plus: 'M12 5v14M5 12h14', close: 'M6 6l12 12M18 6L6 18', next: 'M9 6l6 6-6 6', search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5', filter: 'M4 7h16M7 12h10M10 17h4', camera: 'M4 8h4l2-3h4l2 3h4v11H4zM12 16a3 3 0 100-6 3 3 0 000 6z', more: 'M5 11a1 1 0 100 2 1 1 0 000-2zM12 11a1 1 0 100 2 1 1 0 000-2zM19 11a1 1 0 100 2 1 1 0 000-2z',
  lock: 'M6 11h12v9.500H6zM8.500 11V7.500a3.500 3.500 0 017 0V11', mic: 'M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM5.500 11.500a6.500 6.500 0 0013 0M12 18v3.500M8.500 21.500h7',
  star: 'M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6-4.400-4.200 6-.8z', crown: 'M4 18h16l1-10-5 4-4-7-4 7-5-4z',
  people: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 19c.6-3.6 3.2-5 6.5-5s5.9 1.4 6.5 5M15.5 4.300a3.5 3.5 0 010 6.500M17.5 14.300c2.3.5 3.6 2 4 4.7', share: 'M12 15V4M8 7.500L12 4l4 3.500M5 12v8h14v-8',
  chat: 'M4 5h16v11H11l-5 4v-4H4z', bell: 'M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4', send: 'M12 20V5M6 11l6-6 6 6',
  heart: 'M12 20S4 15 4 9.5A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.5C20 15 12 20 12 20z', play: 'M8 5l11 7-11 7z', pause: 'M8 5v14M16 5v14', reset: 'M5 12a7 7 0 107-7H7M10 2L7 5l3 3', skip: 'M6 6l8 6-8 6zM18 6v12', sound: 'M4 10v4h4l5 4V6L8 10zM17 9c1 2 1 4 0 6', mute: 'M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4', edit: 'M4 20h4L19 9l-4-4L4 16z', pin: 'M12 21s7-7 7-12a7 7 0 10-14 0c0 5 7 12 7 12zM12 11a2 2 0 100-4 2 2 0 000 4z', check: 'M5 12l5 5 9-10', folder: 'M4 6h6l2 3h8v10H4z', down: 'M6 9l6 6 6-6', copy: 'M8 8h11v12H8zM5 16V4h11',
};
export const Icon = ({ n, s = 22, fill }) => html`<svg class="i" width=${s} height=${s} viewBox="0 0 24 24" aria-hidden="true" fill=${fill ? 'currentColor' : 'none'}><path d=${I[n]} /></svg>`;

/* Avisos y hojas inferiores */
const L = new Set(); export let overlay = { toast: null, sheet: null };
const emit = () => L.forEach(f => f());
export const onOverlay = f => { L.add(f); return () => L.delete(f); };
let tt; export const toast = (text, action) => { clearTimeout(tt); overlay.toast = { text, action }; emit(); tt = setTimeout(() => { overlay.toast = null; emit(); }, action ? 6000 : 2600); };
export const clearToast = () => { overlay.toast = null; emit(); };
export const sheet = (title, render) => { overlay.sheet = { title, render }; emit(); };
/* La hoja se cierra bajando: una copia inerte hace la salida mientras la app sigue */
export const closeSheet = () => { const v = document.querySelector('.veil:not(.bye)'); if (v && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const c = v.cloneNode(true), y = v.firstChild.scrollTop; c.classList.add('bye'); c.inert = true; c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('[id],[for],[role]').forEach(e => ['id', 'for', 'role'].forEach(k => e.removeAttribute(k))); document.body.append(c); c.firstChild.scrollTop = y; setTimeout(() => c.remove(), 260); } overlay.sheet = null; emit(); };
export const ask = (title, text, yes, danger) => new Promise(ok => sheet(title, () => html`<p class="dim">${text}</p><div class="stack gap"><button class=${'btn ' + (danger ? 'line' : '')} onClick=${() => { closeSheet(); ok(true); }}>${yes}</button><button class="txt center" onClick=${() => { closeSheet(); ok(false); }}>Cancelar</button></div>`));

/* Reduce una foto antes de subirla. Devuelve un Blob JPEG. */
export async function shrink(file, max = 1400, q = .82) {
  const url = URL.createObjectURL(file);
  try {
    const im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('foto')); i.src = url; });
    const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, im.naturalWidth * k); c.height = Math.max(1, im.naturalHeight * k);
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('foto')), 'image/jpeg', q));
  } finally { URL.revokeObjectURL(url); }
}
