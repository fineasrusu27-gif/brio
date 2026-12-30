// Avisos: lo que ha pasado desde la última vez, arriba en Inicio y en la campana
import { html, useState, useEffect, plural, asis, dec, go, sheet, closeSheet, today, toDate, loc, Icon } from './lib.js';
import { api, prefs, setPrefs, brews, list, get } from './store.js';
import { circle, say, social, unread, keyOf, old, gone, see } from './social.js';
import { openManage } from './views/manage.js';
import { Face } from './face.js';
import { coffeeTitle, coffeeOf, way } from './shared.js';
import { act, ago } from './views/wall.js';
import { openVoices } from './feedback.js';
import { openRecap, monthOf } from './recap.js';
const seen = () => prefs().seen || [], hide = (...ks) => setPrefs({ seen: [...seen().filter(x => !ks.includes(x)), ...ks].slice(-60) });
const noteText = n => n.kind === 'comment' || n.kind === 'msg' ? asis(n.text) : { new: 'Cuenta nueva', like: 'Le gusta lo que has compartido', friend: 'Ha aceptado tu solicitud', follow: 'Ha empezado a seguirte', pals: 'También te sigue: ya sois amigos', joined: 'Ha entrado con tu enlace', gift: 'Te ha hecho un regalo', rate: `Le da un ${dec(+n.text || 0)} a tu foto` }[n.kind], open = n => n.kind === 'new' ? openManage(n.by) : n.kind === 'msg' ? sheet(asis(n.by.name), () => html`<p style="white-space:pre-wrap">${asis(n.text)}</p>`) : n.kind === 'gift' ? go('codes') : n.post ? go('post', n.post) : go('person', n.by.pid);
const Ask = ({ p }) => html`<div class="note1"><button class="grow by" onClick=${() => { closeSheet(); go('person', p.pid); }}><${Face} p=${p} /><span><b>${asis(p.name)}</b><small>Quiere seguirte</small></span></button><button class="pillb" aria-label=${`Aceptar a ${p.name}`} onClick=${() => act(p, 'accept', 'Ya te sigue')}>Aceptar</button><button class="ib" aria-label=${`Rechazar a ${p.name}`} onClick=${() => act(p, 'drop')}><${Icon} n="close" s=${16} /></button></div>`;
/* Lo que la app sabe sin preguntar a nadie: una taza sin nota, un café en su punto, el mes que se cierra */
function own() {
  const L = [], now = Date.now(), b = brews()[0], d = new Date(); if (b && !b.rating && !b.tags?.length && now - b.at < 2 * 864e5) L.push({ k: 'taza:' + b.id, ic: 'journal', t: '¿Cómo quedó tu café?', s: asis(coffeeTitle(coffeeOf(get('recipe', b.recipeId) || b)) || b.coffeeName || way(b)), run: () => go('cup', b.id) });
  for (const c of list('coffee')) { const t = toDate(c.roastDate), n = t && Math.floor((now - t) / 864e5); if (!c.finished && n >= 10 && n <= 21) L.push({ k: 'punto:' + c.id, ic: 'bean', t: 'Está en su mejor momento', s: asis(coffeeTitle(c)), run: () => go('coffee', c.id) }); }
  if (d.getDate() <= 5) { const p = new Date(d.getFullYear(), d.getMonth() - 1, 1), ym = today(p).slice(0, 7); if (monthOf(ym).cups) L.push({ k: 'mes:' + ym, ic: 'share', t: 'Tu mes ya está listo', s: asis(p.toLocaleDateString(loc, { month: 'long' })), run: () => openRecap(ym) }); } return L;
}
const Line = ({ lead, t, s, run, off, vip }) => html`<div class=${'note1' + (vip ? ' vip' : '')}><button class="grow by" onClick=${run}>${lead}<span><b>${t}</b><small>${s}</small></span></button>${off && html`<button class="ib" aria-label="Quitar aviso" onClick=${off}><${Icon} n="close" s=${16} /></button>`}</div>`;
/* Las cuentas nuevas solo las ve quien lleva la app, y si son varias van juntas */
const joinNew = L => { const N = L.filter(n => n.kind === 'new'); return N.length < 2 ? L : L.filter(n => n.kind !== 'new' || n === N[0]).map(n => n === N[0] ? { ...n, all: N } : n); };
const lineOf = (n, run, off, when) => { const v = n.kind === 'new', L = n.all, t = L ? `${L.length} cuentas nuevas` : asis(n.by.name); return html`<${Line} key=${keyOf(n)} vip=${v} lead=${html`<${Face} p=${n.by} />`} t=${when ? html`${t} <time>${asis(ago(n.at))}</time>` : t} s=${v ? html`<span>${L ? asis(L.slice(0, 3).map(x => x.by.name).join(', ')) : 'Cuenta nueva'}</span> · <i>Solo lo ves tú</i>` : noteText(n)} run=${() => { run(L || [n]); L ? go('people') : open(n); }} off=${off && (() => off(L || [n]))} />`; };
const lineOwn = (x, run, off) => html`<${Line} key=${x.k} lead=${html`<i class="face"><${Icon} n=${x.ic} s=${18} /></i>`} t=${x.t} s=${x.s} run=${() => { run(); hide(x.k); x.run(); }} off=${off && (() => hide(x.k))} />`;
export function Notices() {
  const off = prefs().hNotes === false, S = seen(), fresh = social() ? joinNew((circle.notes || []).filter(n => n.at > (prefs().heard || 0) && !gone(n) && !S.includes(keyOf(n)))) : [], ow = own().filter(x => !S.includes(x.k) && !old(x.k)), asks = social() ? circle.asks : [], bye = L => hide(...L.map(keyOf));
  const all = [...asks.map(p => ({ el: html`<${Ask} key=${p.pid} p=${p} />`, k: [] })), ...fresh.map(n => ({ el: lineOf(n, bye, bye), k: (n.all || [n]).map(keyOf) })), ...ow.map(x => ({ el: lineOwn(x, () => {}, true), k: [x.k] }))], show = off ? [] : all.slice(0, social() ? 1 : 2), keys = show.flatMap(x => x.k).join('|');
  useEffect(() => { if (!keys) return; const t = setTimeout(() => document.visibilityState === 'visible' && see(keys.split('|')), 2500); return () => clearTimeout(t); }, [keys]); // verlo en Inicio también cuenta
  return show.length > 0 && html`<section class="notes" aria-label="Avisos">${show.map(x => x.el)}${!social() && all.length > 2 && html`<button class="txt" onClick=${openNotices}>${`Ver todos (${all.length})`}</button>`}</section>`;
}
function All() {
  const [d, set] = useState(circle.notes || null), [O] = useState(() => own().filter(x => !old(x.k))); useEffect(() => { api('activity').then(x => { set(x.notes); see([...x.notes.filter(n => !gone(n)).map(keyOf), ...O.map(x => x.k)], Math.max(circle.heard || 0, x.notes[0]?.at || 0)); }, e => { say(e); closeSheet(); }); }, []); const L = joinNew((d || []).filter(n => !gone(n))), V = circle.voices, N = L.filter(n => n.kind === 'new'), M = V ? L.filter(n => n.kind !== 'new') : L, some = circle.asks.length || O.length || M.length;
  /* Quien lleva la app tiene lo suyo aparte: el feedback, siempre, y la gente que entra */
  return html`${V && html`<h3 class="avh">Para el CEO</h3><div class="notes"><${Line} lead=${html`<i class="face"><${Icon} n="chat" s=${18} />${V.n > 0 && html`<u />`}</i>`} t="Feedback" s=${V.n ? plural(V.n, 'mensaje nuevo', 'mensajes nuevos') : V.all ? plural(V.all, 'mensaje anónimo', 'mensajes anónimos') : 'Todavía no ha escrito nadie'} run=${() => openVoices()} />${N.map(n => lineOf(n, closeSheet, null, true))}</div>${some && html`<h3 class="avh">Para ti</h3>`}`}<div class="notes">${circle.asks.map(p => html`<${Ask} key=${p.pid} p=${p} />`)}${O.map(x => lineOwn(x, closeSheet))}${M.map(n => lineOf(n, closeSheet, null, true))}</div>${d && (some || N.length ? html`<p class="hint">Se borran una hora después de verlos.</p>` : html`<p class="dim">No tienes avisos nuevos. Aquí salen tus solicitudes, notas y comentarios.</p>`)}`;
}
/* Lo que quien lleva la app quiere decir a todos */
export const Word = () => { const w = circle.word, k = 'dice:' + w?.id; return w && !seen().includes(k) && html`<section class="word1" aria-label="Mensaje del CEO"><p>${asis(w.text)}</p><button class="ib" aria-label="Quitar mensaje" onClick=${() => hide(k)}><${Icon} n="close" s=${16} /></button></section>`; };
export const openNotices = () => sheet('Avisos', () => html`<${All} />`);
export const Bell = () => { const on = unread() || circle.voices?.n > 0 || circle.asks.length > 0; return social() && html`<button class="ib ppl" aria-label=${on ? 'Avisos, hay nuevos' : 'Avisos'} onClick=${openNotices}><${Icon} n="bell" />${on && html`<i class="dot" />`}</button>`; };
