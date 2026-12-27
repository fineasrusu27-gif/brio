// La cara de cada persona: su foto o, si no tiene, su inicial
import { html, useState, useEffect, go, asis } from './lib.js';
import { state, prefs, photoUrl } from './store.js';
import { FrameArt } from './frames.js';
import { circle } from './social.js';
import { kindOf, lookOf } from './themes.js';
const HUE = ['a', 'b', 'c', 'd', 'e'];
export const tint = s => HUE[[...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) % 5];
export const myFace = () => prefs().card?.face ?? circle.me?.face ?? '';
export const myName = () => asis((prefs().name || state.user?.name || '').trim());
export const myFrame = () => { const f = prefs().card?.frame ?? circle.me?.frame ?? ''; return !f || !circle.me || circle.me.owner || circle.me.items?.includes(kindOf(f)) ? f : ''; };
export function Face({ p, big }) {
  const me = p.pid && p.pid === circle.me?.pid, id = me ? myFace() : p.face, fr = p.frame ?? (me ? myFrame() : ''), [bad, set] = useState(false), x = lookOf(fr); useEffect(() => set(false), [id]);
  const inner = id && !bad ? html`<img src=${photoUrl(id)} alt="" onError=${() => set(true)} />` : asis((p.name || '?').trim()[0].toUpperCase());
  return html`<i class=${`face f-${tint(p.pid || 'yo')}` + (big ? ' big' : '') + (x?.frame ? ` framed k-${kindOf(fr)[2] === '_' ? 'made' : kindOf(fr)} mt-${x.metal} cut-${x.cut} w${x.w} g${x.g}` : '')} aria-hidden="true">${x?.frame ? html`<em>${inner}</em><${FrameArt} d=${x} big=${big} />` : inner}</i>`;
}
export const mine = () => ({ pid: circle.me?.pid, name: myName() || circle.me?.name, face: myFace(), frame: myFrame(), boss: !!circle.me?.owner });
/* El nombre, con «Fundador» al lado si lo es */
export const Nm = ({ p }) => html`<b>${asis(p.name || '')}${p.boss && html`<i class="fnd">Fundador</i>`}</b>`;
export const Me = () => html`<button class="meb" aria-label="Mi perfil" onClick=${() => go('profile')}><${Face} p=${mine()} /></button>`;
