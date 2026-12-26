// Piezas que comparten varias pantallas
import { html, go, join, dec, fshort, mmss, sheet, closeSheet, toast, useState, Icon } from './lib.js';
import { get, list, save, patch, grinders, ratingOf } from './store.js';
import { methodOf } from './data.js';
import { ratioOf, grindText } from './engine.js';
import { grinder } from './store.js';
import { Stars, Row, choose, Stain } from './ui.js';
export const method = id => methodOf(id, list('method'));
export const allMethods = () => ['v60', 'origami', 'orea', 'chemex', 'kalita', 'aeropress', 'french'].map(method).concat(list('method').map(m => method(m.id)));
export const recipeName = r => r.title || `${method(r.method).name}${r.type === 'espresso' && r.drink && r.drink !== 'Espresso' ? ' para ' + r.drink.toLowerCase() : ''}`;
export const recipeLine = r => join(`${dec(r.dose)} g`, `${dec(r.type === 'espresso' ? r.yield : r.water)} g`, `${dec(r.temp)} °C`, mmss(r.time));
export const ratioText = r => { const x = ratioOf(r); return x ? `1:${dec(x)}` : ''; };
export const grindOf = r => r.grind != null ? grindText(grinder(r.grinderId), r.grind) : r.grindText || '';
/* El café de una receta: el de la colección o, si no está guardado, los datos que se dieron al hacerla */
export const coffeeOf = r => get('coffee', r.coffeeId) || r.about || null;
export const hasAbout = a => !!a && Object.values(a).some(v => Array.isArray(v) ? v.length : v);
export const aboutName = a => a?.name || [a?.country, a?.process].filter(Boolean).join(' ');
export const coffeeLine = c => join(c.roaster, c.country, c.process);
export const KIND = { coffee: 'Cafés', recipe: 'Recetas', brew: 'Preparaciones', tasting: 'Degustaciones', place: 'Cafeterías', grinder: 'Molinos' };
export const VIEW = { coffee: 'coffee', recipe: 'recipe', brew: 'cup', tasting: 'tasting', place: 'place', grinder: 'grinder' };
export const titleOf = (k, d) => k === 'recipe' ? `${recipeName(d)}${d.version > 1 ? ` v${d.version}` : ''}` : k === 'brew' ? d.coffeeName || method(d.method).name : k === 'grinder' ? `${d.brand} ${d.model}` : d.name;
export const subOf = (k, d) => ({ coffee: () => coffeeLine(d), recipe: () => join(coffeeOf(d)?.name, recipeLine(d)), brew: () => join(method(d.method).name, fshort(d.at)), tasting: () => join(d.placeName || get('place', d.placeId)?.name, d.country), place: () => join(d.city, d.country), grinder: () => join(d.type, d.burrs) })[k]();
export const rateOf = (k, d) => ['brew', 'tasting', 'place'].includes(k) ? d.rating : k === 'grinder' ? null : ratingOf(k + 'Id', d.id);
export const homeSip = t => t.drink || (t.methodId && method(t.methodId).name);
export const DocRow = ({ k, d, right }) => html`<${Row} title=${titleOf(k, d)} sub=${subOf(k, d)} photo=${k === 'coffee' || k === 'tasting' ? d.photo : null} lead=${k === 'coffee' && !d.photo ? html`<span class="lead"><${Stain} seed=${d.id + d.name} /></span>` : null} right=${right ?? html`<${Stars} v=${rateOf(k, d)} />`} onClick=${() => go(VIEW[k], d.id)} />`;
export const full = (k, id) => k === 'grinder' ? grinder(id) : get(k, id);
export const allOf = k => k === 'grinder' ? grinders() : list(k);

export const addToCollection = (k, id) => sheet('Añadir a una colección', () => {
  const [name, set] = useState(''), cols = list('collection').sort((a, b) => a.name.localeCompare(b.name)), has = c => c.items.some(x => x.k === k && x.id === id);
  const [, r] = useState(0), toggle = c => { patch('collection', c.id, { items: has(c) ? c.items.filter(x => !(x.k === k && x.id === id)) : [...c.items, { k, id }] }); r(n => n + 1); };
  const add = e => { e.preventDefault(); if (!name.trim()) return; save('collection', { name: name.trim(), items: [{ k, id }] }); closeSheet(); toast('Guardado en ' + name.trim()); };
  return html`${cols.length > 0 && html`<div class="rows">${cols.map(c => html`<${Row} title=${c.name} sub=${c.items.length === 1 ? '1 elemento' : c.items.length + ' elementos'} right=${has(c) && html`<${Icon} n="check" />`} onClick=${() => toggle(c)} />`)}</div>`}<form class="field" onSubmit=${add}><label for="col-new">Colección nueva</label><input id="col-new" value=${name} placeholder="Recipes to Repeat" onInput=${e => set(e.target.value)} /><div class="gap stack"><button class="btn line">Crear y añadir</button></div></form>`;
});
export const menu = (title, items) => sheet(title, () => html`<div class="rows">${items.filter(Boolean).map(([t, run]) => html`<${Row} title=${t} onClick=${() => { closeSheet(); run(); }} />`)}</div>`);
export const pickCoffee = (onPick, title = 'Elige un café') => choose(title, [...list('coffee').filter(c => !c.finished), ...list('coffee').filter(c => c.finished)].map(c => ({ id: c.id, title: c.name, sub: coffeeLine(c), right: c.finished ? 'Terminado' : null })), onPick, { extra: { label: 'Registrar nuevo café', run: () => go('coffeeedit') } });
