// La cara de cada persona: su foto o, si no tiene, su inicial
import { html, useState, useEffect, go, asis } from './lib.js';
import { state, prefs, photoUrl } from './store.js';
import { circle } from './social.js';
const HUE = ['a', 'b', 'c', 'd', 'e'];
export const tint = s => HUE[[...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) % 5];
export const myFace = () => prefs().card?.face ?? circle.me?.face ?? '';
export const myName = () => asis((prefs().name || state.user?.name || '').trim());
export function Face({ p, big }) {
  const id = p.pid && p.pid === circle.me?.pid ? myFace() : p.face, [bad, set] = useState(false); useEffect(() => set(false), [id]);
  return html`<i class=${`face f-${tint(p.pid || 'yo')}` + (big ? ' big' : '')} aria-hidden="true">${id && !bad ? html`<img src=${photoUrl(id)} alt="" onError=${() => set(true)} />` : asis((p.name || '?').trim()[0].toUpperCase())}</i>`;
}
export const mine = () => ({ pid: circle.me?.pid, name: myName() || circle.me?.name, face: myFace() });
export const Me = () => html`<button class="meb" aria-label="Mi perfil" onClick=${() => go('profile')}><${Face} p=${mine()} /></button>`;
