// Un sello por cada pop-up, con una foto del evento. Al completar la tarjeta aparece la sorpresa; antes no se anuncia.
import { html, useState, today, fdate, sheet, closeSheet, toast, ask, Icon } from '../lib.js';
import { list, save, remove, prefs, setPrefs } from '../store.js';
import { Photo, PhotoPick, Cups } from '../ui.js';
const N = 10;
const all = () => list('stamp').sort((a, b) => (a.date || '').localeCompare(b.date || '') || a.createdAt - b.createdAt);
function Add() {
  const [d, set] = useState({ date: today() }), up = p => set(x => ({ ...x, ...p }));
  const done = () => { if (!d.date || d.date > today()) return toast('Revisa la fecha'); if (all().some(s => s.date === d.date)) return toast('Ya tienes el sello de ese día'); save('stamp', d); closeSheet(); navigator.vibrate?.([20, 40, 60]); toast('Sello puesto. See you on Saturday'); };
  return html`<p class="dim">Haz o elige una foto de la pop-up.</p><${PhotoPick} id="stamp-photo" value=${d.photo} onChange=${photo => up({ photo })} /><div class="field" style="margin-top:20px"><label for="stamp-date">¿Qué día fue?</label><input id="stamp-date" type="date" max=${today()} value=${d.date} onInput=${e => up({ date: e.target.value })} /></div><div class="stack gap"><button class="btn" disabled=${!d.photo} onClick=${done}>PONER MI SELLO</button></div>`;
}
const show = s => sheet(fdate(s.date), () => html`<${Photo} id=${s.photo} alt="Foto de la pop-up" cls="shot" /><button class="txt center" onClick=${() => { closeSheet(); remove('stamp', s.id); }}>Quitar este sello</button>`);
export function Stamps() {
  const gifts = prefs().gifts || 0, S = all().slice(gifts * N, gifts * N + N), full = S.length === N;
  const got = async () => { if (await ask('¿Ya tienes tu sorpresa?', 'Se guarda esta tarjeta y empieza otra nueva.', 'Sí, empezar otra')) setPrefs({ gifts: gifts + 1 }); };
  return html`<section class=${'card10' + (full ? ' full' : '')} aria-label="Sellos">${full ? html`<h2>Tienes una sorpresa</h2><p>Enséñanos esta tarjeta en la próxima pop-up.</p>` : html`<h2>Saturday pop-ups</h2><p>Un sello por cada pop-up a la que vengas.</p>`}
    <div class="stamps">${Array.from({ length: N }, (_, i) => S[i] ? html`<button key=${S[i].id} aria-label=${`Sello ${i + 1}: ${fdate(S[i].date)}`} onClick=${() => show(S[i])}><${Cups} /></button>` : html`<span key=${'v' + i} aria-hidden="true">${i + 1}</span>`)}</div>
    ${full ? html`<button class="txt" onClick=${got}>Ya me la han dado</button>` : html`<button class="btn line" onClick=${() => sheet('Tu sello', () => html`<${Add} />`)}><${Icon} n="camera" s=${20} />Añadir mi sello</button>`}</section>`;
}
