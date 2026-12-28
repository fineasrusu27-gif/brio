// Empezar: una foto de la bolsa o cuatro datos, cómo lo haces, y sale la primera receta. No hace falta guardar el café.
import { html, useState, go, sheet, closeSheet, toast, plural, shrink, Icon } from '../lib.js';
import { state, list, get, prefs } from '../store.js';
import { Head, Chips, Field } from '../ui.js';
import { allMethods, aboutName, hasAbout } from '../shared.js';
import { ORIGINS, PROCESSES, ROASTS, VARIETIES } from '../data.js';
import { scanBag, aiError } from '../ai.js';
import { askGear, gearName } from './gear.js';
import { Tile, Thinking, cook } from './brew.js';
const TOP = 8, first = (all, v, n = TOP) => { const o = all.slice(0, n); return v && !o.includes(v) ? [v, ...o] : o; };
let S = { coffeeId: '', about: {} };
const canScan = () => state.ai && (state.mode === 'server' || state.scan);
/* Botón grande de foto que lee la IA. Sin acceso, explica cómo se consigue; sin IA, no sale */
export const Snap = ({ id, busy, title, doing, sub, onFile }) => canScan() ? html`<label class=${'snap' + (busy ? ' busy' : '')}><input id=${id} type="file" accept="image/*" disabled=${busy} onChange=${e => { const f = e.target.files[0]; e.target.value = ''; if (f) onFile(f); }} /><${Icon} n="camera" s=${30} /><span><b>${busy ? doing : title}</b><small>${sub}</small></span></label>` : state.locked && html`<button type="button" class="snap" onClick=${() => { closeSheet(); go('invite'); }}><${Icon} n="camera" s=${30} /><span><b>${title}</b><small>Con la IA. Se gana invitando a 5 amigos</small></span></button>`;
/* Los datos del café, a toques. `value` es { coffeeId, about } */
export function About({ value, onChange }) {
  const [busy, setB] = useState(false), [all, setAll] = useState(false), mine = list('coffee').filter(c => !c.finished).slice(0, 8), a = value.about || {}, set = p => onChange({ coffeeId: '', about: { ...a, ...p } });
  const read = async f => { setB(true); try { const o = await scanBag(await shrink(f)), n = Object.keys(o).length; if (n) onChange({ coffeeId: '', about: o }); toast(n ? `${plural(n, 'dato')} de la etiqueta. Revísalos.` : 'No he podido leer la etiqueta. Márcalo tú.'); } catch (x) { toast(aiError(x.code)); } setB(false); };
  return html`<${Snap} id="st-photo" busy=${busy} title="Foto de la bolsa" doing="Leyendo la etiqueta…" sub="La IA lee la etiqueta por ti" onFile=${read} />
    ${mine.length > 0 && html`<div class="ask"><h2>Uno de los míos</h2><${Chips} multi=${false} label="Uno de los míos" items=${mine.map(c => [c.id, c.name])} value=${value.coffeeId} onChange=${id => onChange({ coffeeId: id, about: {} })} /></div>`}
    <div class="ask"><h2>Origen</h2><${Chips} multi=${false} label="Origen" items=${[...first(ORIGINS, a.country, all ? 99 : TOP), ...(all ? [] : [['+', 'Más']])]} value=${a.country} onChange=${v => { setAll(v === '+'); if (v !== '+') set({ country: v }); }} /></div>
    <div class="ask"><h2>Proceso</h2><${Chips} multi=${false} label="Proceso" items=${first(PROCESSES, a.process, 99)} value=${a.process} onChange=${v => set({ process: v })} /></div>
    <div class="ask"><h2>Tueste</h2><${Chips} multi=${false} label="Tueste" items=${ROASTS} value=${a.roast} onChange=${v => set({ roast: v })} /></div>
    <details class="more"><summary>Más datos<${Icon} n="down" s=${18} /></summary><div class="fields">${[{ k: 'name', label: 'Nombre del café', ph: 'Pink Bourbon El Paraíso' }, { k: 'roaster', label: 'Tostador' }, { k: 'varieties', label: 'Variedades', type: 'tags', options: VARIETIES }, { k: 'altitude', label: 'Altitud (m s. n. m.)', half: true, ph: '1.850' }, { k: 'roastDate', label: 'Fecha de tueste', type: 'date', half: true }].map(f => html`<${Field} key=${f.k} f=${f} doc=${a} set=${set} />`)}</div></details>`;
}
/* Elegir el café de una receta sin salir de ella */
export const askCoffee = (value, onChange) => sheet('Tu café', () => { const [v, set] = useState(value); return html`<div class="about"><${About} value=${v} onChange=${x => { set(x); onChange(x); }} /></div><div class="stack gap"><button class="btn" onClick=${closeSheet}>LISTO</button></div>`; });
export const begin1 = () => { S = { coffeeId: '', about: {} }; go('start'); };
export const StartCard = () => html`<button class="startc" onClick=${begin1}><span><b>Dime qué café tienes</b><small>Y te digo cómo hacerlo</small></span><i><${Icon} n="next" s=${26} /></i></button>`;
export function Start({ id }) {
  const [v, setV] = useState(S), set = x => { S = { ...S, ...x }; setV(S); }, [every, setE] = useState(false), [busy, setB] = useState(false), kit = allMethods().filter(m => prefs().kit?.includes(m.id)), few = kit.length > 0 && !every, known = v.coffeeId || hasAbout(v.about);
  if (busy) return html`<${Thinking} text=${state.ai ? 'El barista está preparando tu receta…' : 'Calculando…'} />`;
  const make = p => { setB(true); scrollTo(0, 0); cook({ ...p, coffeeId: S.coffeeId, about: S.about, ...S.gear }).catch(() => { setB(false); toast('No ha salido bien. Vuelve a intentarlo.'); }); };
  if (id === 'how') return html`<${Head} up=${['start']} title="¿Cómo lo haces?" sub=${get('coffee', v.coffeeId)?.name || aboutName(v.about)} /><button class="slim" id="st-gear" style="margin:18px 0" onClick=${() => askGear(v.gear || {}, ({ type, method, ...gear }) => { set({ gear }); if (type) make({ type, method }); })}><${Icon} n="camera" s=${20} /><b>${gearName(v.gear) || 'Estoy en otra casa'}</b><small>${v.gear ? 'Solo para esta receta' : 'Con una foto'}</small></button><div class="sqs many"><${Tile} m="espresso" title="Espresso" onClick=${() => make({ type: 'espresso' })} />${(few ? kit : allMethods()).map(m => html`<${Tile} key=${m.id} m=${m} title=${m.name} onClick=${() => make({ type: 'filter', method: m.id })} />`)}${few && html`<${Tile} icon="more" title="Ver todos" onClick=${() => setE(true)} />`}</div>`;
  return html`<div class="lab2 about"><${Head} up=${['recipes']} title="¿Qué café tienes?" sub="Marca lo que sepas." /><${About} value=${v} onChange=${set} /><div class="bulk"><button class="btn" onClick=${() => go('start', 'how')}>${known ? 'SIGUIENTE' : 'NO LO SÉ, SEGUIR'}</button></div></div>`;
}
