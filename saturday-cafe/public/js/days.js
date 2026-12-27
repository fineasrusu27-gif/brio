// El mes en cafés: junta lo preparado, lo probado fuera y lo apuntado con un toque
import { html, useState, go, today, toDate, fdate, join, sheet, closeSheet, plural, Icon, toast, loc, lang } from './lib.js';
import { get, list, save, brews, prefs, setPrefs } from './store.js';
import { Row, Pick, Stars } from './ui.js';
import { method, titleOf, homeSip } from './shared.js';
import { SIPS } from './data.js';
import { openRecap } from './recap.js';
const day = date => get('day', date.replaceAll('-', '')), put = (date, p) => save('day', { date, cups: [], none: false, ...day(date), ...p, id: date.replaceAll('-', '') });
export const addCup = (date, d, w) => put(date, { none: false, cups: [...(day(date)?.cups || []), { d, w, at: Date.now() }] });
export const restDay = (date, none = true) => put(date, { none });
/* { '2026-12-25': { n, none } } de un mes, o de todo si no se indica */
export function byDay(ym = '') {
  const o = {}, add = (date, n) => { if (date?.startsWith(ym)) (o[date] ||= { n: 0 }).n += n; };
  brews().forEach(b => add(today(new Date(b.at)), 1)); list('tasting').forEach(t => add(t.date, 1));
  list('day').forEach(d => { add(d.date, d.cups?.length || 0); if (d.none && d.date?.startsWith(ym)) o[d.date].none = !o[d.date].n; }); return o;
}
export const cupsOn = date => byDay(date)[date] || { n: 0 };
/* Los cafés que se tienen este mes: los elegidos o, si no se ha tocado nada, los que no están terminados */
const ym = () => today().slice(0, 7);
export const monthIds = () => (prefs().months?.[ym()] || list('coffee').filter(c => !c.finished).map(c => c.id)).filter(id => get('coffee', id));
export const holdMonth = ids => setPrefs({ months: { ...prefs().months, [ym()]: [...new Set(ids)] } });
const WHERE = { home: 'En casa', out: 'Fuera' };
function Day({ date }) {
  const [w, setW] = useState(''), [d, setD] = useState(''), B = brews().filter(b => today(new Date(b.at)) === date), T = list('tasting').filter(t => t.date === date), D = day(date), C = D?.cups || [], n = B.length + T.length + C.length;
  const add = () => { addCup(date, d.trim() || 'Café', w); setW(''); setD(''); };
  return html`${n > 0 ? html`<div class="rows">${B.map(b => html`<${Row} title=${titleOf('brew', b)} sub=${join('Preparado', method(b.method).name)} right=${html`<${Stars} v=${b.rating} />`} onClick=${() => openAndGo('cup', b.id)} />`)}${T.map(t => html`<${Row} title=${t.name} sub=${join(t.placeName || get('place', t.placeId)?.name, homeSip(t))} right=${html`<${Stars} v=${t.rating} />`} onClick=${() => openAndGo('tasting', t.id)} />`)}${C.map((c, i) => html`<div class="row"><span class="grow"><b>${c.d}</b><small>${WHERE[c.w] || ''}</small></span><button class="ib" aria-label=${`Quitar ${c.d}`} onClick=${() => put(date, { cups: C.filter((_, k) => k !== i) })}><${Icon} n="close" s=${18} /></button></div>`)}</div>` : html`<p class="dim">${D?.none ? 'Día sin café.' : 'Nada apuntado.'}</p>`}
    ${!w ? html`<div class="stack gap"><button class="btn" onClick=${() => setW('home')}>Me tomé uno en casa</button><button class="btn line" onClick=${() => setW('out')}>Me tomé uno fuera</button>${!n && html`<button class="txt center" onClick=${() => restDay(date, !D?.none)}>${D?.none ? 'Quitar la marca' : 'Ese día no tomé'}</button>`}</div>` : html`<div class="gap stack"><${Pick} id="day-d" label="¿Qué fue?" items=${SIPS} value=${d} onChange=${setD} /><button class="btn" onClick=${add}>APUNTAR</button><button class="txt center" onClick=${() => setW('')}>Cancelar</button></div>`}`;
}
const openAndGo = (v, id) => { closeSheet(); go(v, id); };
export const openDay = date => sheet(fdate(date, { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, c => c.toUpperCase()), () => html`<${Day} date=${date} />`);
/* Con la app abierta de un día para otro, el calendario empieza de nuevo en el día que es */
export const Month = () => html`<${Grid} key=${today()} />`;
function Grid() {
  const T = today(), [ym, set] = useState(T.slice(0, 7)), [y, m] = ym.split('-').map(Number), first = new Date(y, m - 1, 1), blank = (first.getDay() + 6) % 7, len = new Date(y, m, 0).getDate(), D = byDay(ym), move = n => set(today(new Date(y, m - 1 + n, 1)).slice(0, 7));
  const cups = Object.values(D).reduce((a, d) => a + d.n, 0), days = Object.values(D).filter(d => d.n).length, name = first.toLocaleDateString(loc, { month: 'long', ...(y !== +T.slice(0, 4) && { year: 'numeric' }) });
  return html`<section class="sec month"><div class="sech"><h2>${name.replace(/^./, c => c.toUpperCase())}</h2><div class="mv"><button class="ib" aria-label="Mes anterior" onClick=${() => move(-1)}><${Icon} n="back" s=${18} /></button><button class="ib flip" aria-label="Mes siguiente" disabled=${ym >= T.slice(0, 7)} onClick=${() => move(1)}><${Icon} n="back" s=${18} /></button></div></div>
    <div class="cald" aria-hidden="true">${(lang === 'en' ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['L', 'M', 'X', 'J', 'V', 'S', 'D']).map((x, i) => html`<i class=${T.startsWith(ym) && i === (new Date().getDay() + 6) % 7 ? 'dnow' : ''}>${x}</i>`)}</div><div class="cal" key=${ym}>${Array.from({ length: blank }, () => html`<span />`)}${Array.from({ length: len }, (_, i) => { const date = `${ym}-${String(i + 1).padStart(2, '0')}`, d = D[date] || { n: 0 }; return html`<button class=${(d.n ? 'on' : d.none ? 'no' : '') + (d.n > 1 ? ' dos' : '')} style=${`--i:${i}`} aria-current=${date === T ? 'date' : null} disabled=${date > T} aria-label=${`${fdate(date, { day: 'numeric', month: 'long' })}: ${d.n ? plural(d.n, 'café') : d.none ? 'sin café' : 'nada apuntado'}`} onClick=${() => openDay(date)}><span>${i + 1}</span></button>`; })}${Array.from({ length: (7 - (blank + len) % 7) % 7 }, () => html`<span />`)}</div>
    ${T.startsWith(ym) && html`<p class="calt">${`Hoy es ${fdate(T, { weekday: 'long', day: 'numeric', month: 'long' })}`}</p>`}<p class="dim">${cups ? `${plural(cups, 'café')} en ${plural(days, 'día')}.` : 'Toca un día para apuntarlo.'}</p>${cups > 0 && html`<button class="slim" onClick=${() => openRecap(ym)}><${Icon} n="share" /><b>Mi mes en café</b><small>Compartir</small><${Icon} n="next" s=${16} /></button>`}</section>`;
}
