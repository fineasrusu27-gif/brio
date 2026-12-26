// La cara de cada persona: su foto o, si no tiene, su inicial
import { html, useState, useEffect, go, asis } from './lib.js';
import { state, prefs, photoUrl } from './store.js';
import { circle } from './social.js';
const HUE = ['a', 'b', 'c', 'd', 'e'];
export const tint = s => HUE[[...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) % 5];
export const myFace = () => prefs().card?.face ?? circle.me?.face ?? '';
export const myName = () => asis((prefs().name || state.user?.name || '').trim());
export const myFrame = () => { const f = prefs().card?.frame ?? circle.me?.frame ?? ''; return !f || !circle.me || circle.me.items?.includes(f) ? f : ''; };
/* Marco de granos: se dibuja, los demás son solo color */
const Beans = () => html`<svg class="beans" viewBox="0 0 100 100">${Array.from({ length: 20 }, (_, i) => html`<g transform=${`rotate(${i * 18} 50 50) translate(50 6.5) rotate(58)`}><ellipse rx="6.6" ry="4.3" /><path d="M-6 0Q-2-1.8 0 0T6 0" /></g>`)}</svg>`;
export function Face({ p, big }) {
  const me = p.pid && p.pid === circle.me?.pid, id = me ? myFace() : p.face, fr = p.frame ?? (me ? myFrame() : ''), [bad, set] = useState(false); useEffect(() => set(false), [id]);
  const inner = id && !bad ? html`<img src=${photoUrl(id)} alt="" onError=${() => set(true)} />` : asis((p.name || '?').trim()[0].toUpperCase());
  return html`<i class=${`face f-${tint(p.pid || 'yo')}` + (big ? ' big' : '') + (fr ? ` framed fr-${fr}` : '')} aria-hidden="true">${fr === 'beans' && html`<${Beans} />`}${fr ? html`<em>${inner}</em>` : inner}</i>`;
}
export const mine = () => ({ pid: circle.me?.pid, name: myName() || circle.me?.name, face: myFace(), frame: myFrame() });
export const Me = () => html`<button class="meb" aria-label="Mi perfil" onClick=${() => go('profile')}><${Face} p=${mine()} /></button>`;
