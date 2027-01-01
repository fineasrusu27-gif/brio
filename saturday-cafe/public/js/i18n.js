// Idioma. Los textos se escriben en español; en inglés se traducen justo al pintarlos. El diccionario solo se descarga si hace falta.
import { h, htm } from '../vendor/preact.js';
import { setComma } from './engine.js';
const KEY = 'sc.lang', ATTR = ['aria-label', 'placeholder', 'alt', 'aria-valuetext'];
export let lang = 'es', loc = 'es-ES';
let D = null, R = [], land = null, seen = new Map(), miss = null;
export const savedLang = () => { try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'es'; } catch { return 'es'; } };
/* ¿Se ha elegido ya en este móvil? Y lo elegido antes de entrar, que manda sobre lo que tuviera la cuenta */
export const langSet = () => { try { return !!localStorage.getItem(KEY); } catch { return true; } };
export const pick = { now: null };
/* Lo que se deja tal cual, como el nombre de la persona */
const same = new Set(); export const asis = s => { if (s && !same.has(s)) { same.add(s); seen.delete(s); } return s; };
const low = s => s[0].toLowerCase() + s.slice(1), up = s => s[0].toUpperCase() + s.slice(1);
/* Nombres de país que no están en el diccionario */
const lands = () => { const o = {}; try { const a = new Intl.DisplayNames(['es'], { type: 'region', fallback: 'none' }), b = new Intl.DisplayNames(['en'], { type: 'region', fallback: 'none' }), L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; for (const x of L) for (const y of L) { const k = a.of(x + y); if (k) o[k] = b.of(x + y); } } catch {} return o; };
const rule = s => { for (const [re, to] of R) { const m = re.exec(s); if (m) return to.replace(/\$(\d)/g, (_, n) => tr(m[n] || '')); } };
function find(s) {
  if (s in D) return D[s];
  if (s.length > 1 && s.endsWith('.') && s.slice(0, -1) in D) return D[s.slice(0, -1)] + '.';
  if (up(s) in D) return low(D[up(s)]);
  if (s.includes(' · ')) { const v = s.split(' · '), t = v.map(tr); if (t.some((x, i) => x !== v[i])) return t.join(' · '); }
  const x = rule(s); if (x) return x;
  const p = s.split(/(?<=[.!?]) /); if (p.length > 1) { const t = p.map(tr); if (t.some((x, i) => x !== p[i])) return t.join(' '); }
  const c = s.split(', '); if (c.length > 1) { const t = c.map(x => D[x] ?? (D[up(x)] && low(D[up(x)])) ?? rule(x) ?? (land ||= lands())[x]); if (t.every(Boolean)) return t.join(', '); }
  return (land ||= lands())[s];
}
export function tr(s) {
  if (!D || typeof s !== 'string' || same.has(s) || !/\p{L}/u.test(s)) return s;
  if (seen.has(s)) return seen.get(s);
  const t = s.trim(), r = find(t); if (r == null) miss?.add(t); const o = r == null ? s : s.replace(t, () => r); if (seen.size > 4000) seen.clear(); seen.set(s, o); return o;
}
const kid = c => typeof c === 'string' ? tr(c) : Array.isArray(c) ? c.map(kid) : c;
const make = () => (type, props, ...kids) => { // una función nueva por idioma: así no se reutiliza lo ya pintado en el otro
  if (typeof type !== 'string') return h(type, props, ...kids);
  if (props) for (const k of ATTR) if (typeof props[k] === 'string') props = { ...props, [k]: tr(props[k]) };
  return h(type, props, ...kids.map(kid));
};
let run = htm.bind(h);
export const html = (...a) => run(...a);
export async function applyLang(l) {
  try { localStorage.setItem(KEY, l); } catch {}
  if (l === lang) return;
  if (l === 'en') { const m = await import('./en.js'); D = m.words; R = m.rules; miss = globalThis.scMiss || null; } else D = null;
  seen.clear(); lang = l; loc = l === 'en' ? 'en-GB' : 'es-ES'; setComma(l === 'en' ? '.' : ','); run = htm.bind(l === 'en' ? make() : h.bind(null)); document.documentElement.lang = l;
}
