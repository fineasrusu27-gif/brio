// La cara de cada persona: su foto o, si no tiene, su inicial
import { html, useState, useEffect, go, asis } from './lib.js';
import { state, prefs, photoUrl } from './store.js';
import { circle } from './social.js';
import { fit, lookOf } from './themes.js';
const HUE = ['a', 'b', 'c', 'd', 'e'];
export const tint = s => HUE[[...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) % 5];
export const myFace = () => prefs().card?.face ?? circle.me?.face ?? '';
export const myName = () => asis((prefs().name || state.user?.name || '').trim());
export const myFrame = () => { const f = fit(prefs().card?.frame ?? circle.me?.frame ?? '', !circle.me || circle.me.owner); return !f || !circle.me || circle.me.owner || circle.me.items?.includes(f) ? f : ''; };
export function Face({ p, big }) {
  const me = p.pid && p.pid === circle.me?.pid, id = me ? myFace() : p.face, win = !(me ? circle.me?.owner : p.boss) && (p.win ?? (me && circle.me?.win)), fr = win ? 'win' : p.frame ?? (me ? myFrame() : ''), [bad, set] = useState(false), x = win ? { frame: true, win, metal: 'pearl', w: 1, m: 1, g: 1 } : lookOf(fr); useEffect(() => set(false), [id]);
  const inner = id && !bad ? html`<img src=${photoUrl(id)} alt="" onError=${() => set(true)} />` : asis((p.name || '?').trim()[0].toUpperCase());
  return html`<i class=${`face f-${tint(p.pid || 'yo')}` + (big ? ' big' : '') + (x?.frame ? ` framed k-${x.win ? 'win' : x.boss ? 'boss' : 'ring'} mt-${x.metal} w${x.w} m${x.m} g${x.g}` : '')} aria-hidden="true">${x?.frame ? html`<em>${inner}</em>` : inner}</i>`;
}
export const mine = () => ({ pid: circle.me?.pid, name: myName() || circle.me?.name, face: myFace(), frame: myFrame(), boss: !!circle.me?.owner, tag: circle.me?.tag });
/* La etiqueta de quien lleva la app: su texto y su estilo los elige en el panel */
export const TAGS = [['gold', 'Dorada'], ['white', 'Blanca'], ['line', 'Borde'], ['text', 'Solo texto'], ['none', 'Oculta']];
export const Badge = ({ p, cls }) => p.boss && p.tag?.s !== 'none' && html`<i class=${`${cls} tg-${p.tag?.s || 'gold'}`}>${p.tag?.t ? asis(p.tag.t) : 'CEO'}</i>`;
/* El nombre, con su etiqueta al lado si lleva la app */
export const Nm = ({ p }) => html`<b>${asis(p.name || '')}<${Badge} p=${p} cls="fnd" /></b>`;
export const Me = () => html`<button class="meb" aria-label="Mi perfil" onClick=${() => go('profile')}><${Face} p=${mine()} /></button>`;
