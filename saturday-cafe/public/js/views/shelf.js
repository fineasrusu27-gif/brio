// Los cafés de este mes y el alta rápida, tocando opciones
import { html, useState, go, join, Icon, toast, sheet, closeSheet, tr } from '../lib.js';
import { get, list, currentCoffee, prefs, setPrefs, save, grinders } from '../store.js';
import { Section, Row, Photo, Pick, Stain } from '../ui.js';
import { coffeeLine, menu } from '../shared.js';
import { ORIGINS, PROCESSES, ROASTS } from '../data.js';
import { monthIds, holdMonth } from '../days.js';
/* Café nuevo tocando opciones; la ficha completa queda a un toque */
function Quick() {
  const [d, set] = useState({}), up = p => set({ ...d, ...p }), auto = [d.country, d.process].filter(Boolean).map(tr).join(' ') || tr('Mi café');
  const done = () => { const c = save('coffee', { ...d, name: d.name?.trim() || auto, grinderId: prefs().grinder || grinders()[0]?.id || '', methodId: prefs().method || '' }); holdMonth([...monthIds(), c.id]); if (!get('coffee', prefs().current)) setPrefs({ current: c.id }); closeSheet(); toast('Café añadido a este mes'); };
  return html`<div class="stack gap" style="margin-top:0"><${Pick} id="q-country" label="¿De dónde es?" items=${ORIGINS.slice(0, 7)} value=${d.country} onChange=${country => up({ country })} /><${Pick} id="q-process" label="Proceso" items=${PROCESSES.slice(0, 5)} value=${d.process} onChange=${process => up({ process })} /><${Pick} id="q-roast" label="Tueste" items=${ROASTS} value=${d.roast} onChange=${roast => up({ roast })} other=${null} />
    <div class="field"><label for="q-name">Nombre, si quieres</label><input id="q-name" maxlength="120" placeholder=${auto} value=${d.name || ''} onInput=${e => up({ name: e.target.value })} /></div><button class="btn" onClick=${done}>GUARDAR CAFÉ</button><button class="txt center" onClick=${() => { closeSheet(); go('coffeeedit'); }}>Rellenar la ficha completa</button></div>`;
}
const quick = () => sheet('Añadir un café', () => html`<${Quick} />`);
const Choose = () => { const ids = monthIds(), all = list('coffee').sort((a, b) => b.createdAt - a.createdAt); return html`<div class="rows">${all.map(c => html`<${Row} title=${c.name} sub=${coffeeLine(c)} right=${ids.includes(c.id) ? html`<${Icon} n="check" />` : ''} onClick=${() => holdMonth(ids.includes(c.id) ? ids.filter(x => x !== c.id) : [...ids, c.id])} />`)}</div><div class="stack gap"><button class="btn" onClick=${closeSheet}>LISTO</button><button class="btn line" onClick=${quick}>Añadir otro café</button></div>`; };
export function MonthCoffees() {
  const cur = currentCoffee()?.id, v = monthIds().map(id => get('coffee', id)).sort((a, b) => (b.id === cur) - (a.id === cur) || b.createdAt - a.createdAt);
  const open = c => menu(c.name, [['Preparar con este café', () => go('brew', c.id)], c.id !== cur && ['Es el que estoy usando', () => { setPrefs({ current: c.id }); toast('En el molino'); }], ['Ver su ficha', () => go('coffee', c.id)], ['Quitar de este mes', () => holdMonth(monthIds().filter(x => x !== c.id))]]);
  return html`<${Section} title="Mis cafés de este mes" action=${list('coffee').length ? 'Elegir' : null} onAction=${() => sheet('¿Qué café tienes este mes?', () => html`<${Choose} />`)}><div class="shelf">${v.map(c => html`<button class="bag" key=${c.id} onClick=${() => open(c)}><div class="pic">${c.photo ? html`<${Photo} id=${c.photo} />` : html`<${Stain} seed=${c.id + c.name} />`}</div><b>${c.name}</b><small>${c.id === cur ? 'En el molino' : c.country || c.roaster || ''}</small></button>`)}<button class="bag add" onClick=${quick}><div class="pic"><${Icon} n="plus" s=${28} /></div><b>Añadir café</b><small>Tocando opciones</small></button></div><//>`;
}
