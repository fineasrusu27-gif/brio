// Avisos: lo que ha pasado desde la última vez, arriba en Inicio y en la campana
import { html, useState, useEffect, asis, dec, go, sheet, closeSheet, today, toDate, loc, Icon } from './lib.js';
import { api, prefs, setPrefs, brews, list, get } from './store.js';
import { circle, say, social, unread } from './social.js';
import { Face } from './face.js';
import { coffeeTitle, coffeeOf, way } from './shared.js';
import { act, ago } from './views/wall.js';
import { openRecap, monthOf } from './recap.js';
const seen = () => prefs().seen || [], hide = k => setPrefs({ seen: [...seen().filter(x => x !== k), k].slice(-60) }), keyOf = n => [n.kind, n.post, n.by.pid, n.at].join(':');
export const hearAll = (t = 0) => { const m = Math.max(circle.heard || 0, t); if (m > (prefs().heard || 0)) setPrefs({ heard: m }); };
const noteText = n => n.kind === 'comment' ? asis(n.text) : { like: 'Le gusta lo que has compartido', friend: 'Ha aceptado tu solicitud', follow: 'Ha empezado a seguirte', pals: 'También te sigue: ya sois amigos', joined: 'Ha entrado con tu enlace', gift: 'Te ha hecho un regalo', rate: `Le da un ${dec(+n.text || 0)} a tu foto` }[n.kind], open = n => n.kind === 'gift' ? go('codes') : n.post ? go('post', n.post) : go('person', n.by.pid);
const Ask = ({ p }) => html`<div class="note1"><button class="grow by" onClick=${() => { closeSheet(); go('person', p.pid); }}><${Face} p=${p} /><span><b>${asis(p.name)}</b><small>Quiere seguirte</small></span></button><button class="pillb" aria-label=${`Aceptar a ${p.name}`} onClick=${() => act(p, 'accept', 'Ya te sigue')}>Aceptar</button><button class="ib" aria-label=${`Rechazar a ${p.name}`} onClick=${() => act(p, 'drop')}><${Icon} n="close" s=${16} /></button></div>`;
/* Lo que la app sabe sin preguntar a nadie: una taza sin nota, un café en su punto, el mes que se cierra */
function own() {
  const L = [], now = Date.now(), b = brews()[0], d = new Date(); if (b && !b.rating && !b.tags?.length && now - b.at < 2 * 864e5) L.push({ k: 'taza:' + b.id, ic: 'journal', t: '¿Cómo quedó tu café?', s: asis(coffeeTitle(coffeeOf(get('recipe', b.recipeId) || b)) || b.coffeeName || way(b)), run: () => go('cup', b.id) });
  for (const c of list('coffee')) { const t = toDate(c.roastDate), n = t && Math.floor((now - t) / 864e5); if (!c.finished && n >= 10 && n <= 21) L.push({ k: 'punto:' + c.id, ic: 'bean', t: 'Está en su mejor momento', s: asis(coffeeTitle(c)), run: () => go('coffee', c.id) }); }
  if (d.getDate() <= 5) { const p = new Date(d.getFullYear(), d.getMonth() - 1, 1), ym = today(p).slice(0, 7); if (monthOf(ym).cups) L.push({ k: 'mes:' + ym, ic: 'share', t: 'Tu mes ya está listo', s: asis(p.toLocaleDateString(loc, { month: 'long' })), run: () => openRecap(ym) }); } return L;
}
const Line = ({ lead, t, s, run, off }) => html`<div class="note1"><button class="grow by" onClick=${run}>${lead}<span><b>${t}</b><small>${s}</small></span></button>${off && html`<button class="ib" aria-label="Quitar aviso" onClick=${off}><${Icon} n="close" s=${16} /></button>`}</div>`;
export function Notices() {
  if (prefs().hNotes === false) return null; const S = seen(), heard = prefs().heard || 0, fresh = social() ? (circle.notes || []).filter(n => n.at > heard && !S.includes(keyOf(n))) : [], ow = own().filter(x => !S.includes(x.k)), asks = social() ? circle.asks : [];
  const all = [...asks.map(p => html`<${Ask} key=${p.pid} p=${p} />`), ...fresh.map(n => html`<${Line} key=${keyOf(n)} lead=${html`<${Face} p=${n.by} />`} t=${asis(n.by.name)} s=${noteText(n)} run=${() => { hide(keyOf(n)); open(n); }} off=${() => hide(keyOf(n))} />`), ...ow.map(x => html`<${Line} key=${x.k} lead=${html`<i class="face"><${Icon} n=${x.ic} s=${18} /></i>`} t=${x.t} s=${x.s} run=${() => { hide(x.k); x.run(); }} off=${() => hide(x.k)} />`)];
  return all.length > 0 && html`<section class="notes" aria-label="Avisos">${all.slice(0, social() ? 1 : 2)}${!social() && all.length > 2 && html`<button class="txt" onClick=${openNotices}>${`Ver todos (${all.length})`}</button>`}</section>`;
}
function All() {
  const [d, set] = useState(circle.notes || null); useEffect(() => { api('activity').then(x => { set(x.notes); hearAll(x.notes[0]?.at); }, e => { say(e); closeSheet(); }); }, []); const O = own();
  return html`<div class="notes">${circle.asks.map(p => html`<${Ask} key=${p.pid} p=${p} />`)}${O.map(x => html`<${Line} key=${x.k} lead=${html`<i class="face"><${Icon} n=${x.ic} s=${18} /></i>`} t=${x.t} s=${x.s} run=${() => { closeSheet(); hide(x.k); x.run(); }} />`)}${(d || []).map(n => html`<${Line} key=${keyOf(n)} lead=${html`<${Face} p=${n.by} />`} t=${html`${asis(n.by.name)} <time>${asis(ago(n.at))}</time>`} s=${noteText(n)} run=${() => { closeSheet(); open(n); }} />`)}</div>${d && !d.length && !circle.asks.length && !O.length && html`<p class="dim">Aquí salen tus solicitudes, notas y comentarios.</p>`}`;
}
/* Lo que quien lleva la app quiere decir a todos */
export const Word = () => { const w = circle.word, k = 'dice:' + w?.id; return w && !seen().includes(k) && html`<section class="word1" aria-label="Mensaje del fundador"><p>${asis(w.text)}</p><button class="ib" aria-label="Quitar mensaje" onClick=${() => hide(k)}><${Icon} n="close" s=${16} /></button></section>`; };
export const openNotices = () => sheet('Avisos', () => html`<${All} />`);
export const Bell = () => { const on = unread() || circle.asks.length > 0; return social() && html`<button class="ib ppl" aria-label=${on ? 'Avisos, hay nuevos' : 'Avisos'} onClick=${openNotices}><${Icon} n="bell" />${on && html`<i class="dot" />`}</button>`; };
