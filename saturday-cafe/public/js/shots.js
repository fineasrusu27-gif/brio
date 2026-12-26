// La racha de fotos: cada día que subes una. Cada mes puedes saltarte dos días sin perderla
import { html, today, toDate, plural, go, loc, Icon } from './lib.js';
import { photoUrl } from './store.js';
import { circle } from './social.js';
import { Snap } from './views/wall.js';
export const JOKERS = 2;
const shift = (d, n) => today(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n));
/* `days`: los días con foto. Devuelve la racha, los comodines que quedan este mes y los días que ya se han saltado */
export function photoStreak(days, T = today()) {
  const has = new Set(days), first = [...has].sort()[0], t = toDate(T), used = {}, jokers = []; let n = 0, gap = [];
  for (let i = 0, d = T; first && d >= first; d = shift(t, --i)) {
    if (has.has(d)) { n++; for (const g of gap) { used[g.slice(0, 7)] = (used[g.slice(0, 7)] || 0) + 1; jokers.push(g); } gap = []; }
    else if (d !== T) { gap.push(d); const m = d.slice(0, 7); if ((used[m] || 0) + gap.filter(g => g.startsWith(m)).length > JOKERS) break; }
  }
  return { n, left: JOKERS - (used[T.slice(0, 7)] || 0), jokers, hoy: has.has(T) };
}
export const myShots = () => (circle.shots || []).map(x => ({ ...x, day: today(new Date(x.at)) }));
export function Week() {
  const S = myShots(), T = today(), t = toDate(T), mon = toDate(shift(t, -((t.getDay() + 6) % 7))), k = photoStreak(S.map(x => x.day)), by = new Map(); S.forEach(x => x.photo && by.set(x.day, x));
  return html`<section class="week" aria-label="Tu semana"><header><b>${k.n ? k.n === 1 ? '1 día de racha' : `${k.n} días de racha` : 'Tu semana'}</b><small>${k.n ? k.left === 1 ? 'Te queda 1 comodín' : `Te quedan ${k.left} comodines` : 'Una foto al día'}</small></header>
    <ol>${Array.from({ length: 7 }, (_, i) => { const d = shift(mon, i), x = by.get(d), now = d === T, name = toDate(d).toLocaleDateString(loc, { weekday: 'short' }).replace('.', '').slice(0, 3); return html`<li key=${d} class=${(now ? 'wnow' : d > T ? 'wnext' : '') + (k.jokers.includes(d) ? ' joker' : '')}>${x ? html`<button aria-label=${`Tu foto del ${name}`} onClick=${() => go('post', x.id)}><img src=${photoUrl(x.photo)} alt="" /></button>` : now ? html`<${Snap} id="wk-photo" label="Subir la foto de hoy"><${Icon} n="plus" s=${18} /><//>` : html`<span>${k.jokers.includes(d) && html`<${Icon} n="star" s=${15} />`}</span>`}<span>${name}</span></li>`; })}</ol></section>`;
}
