// Con qué se hace esta receta: una foto que lee la IA o elegirlo a mano. Vale solo para esa receta; Mi equipo no cambia.
import { html, useState, sheet, closeSheet, toast, shrink, Icon } from '../lib.js';
import { grinders, grinder, prefs } from '../store.js';
import { Field } from '../ui.js';
import { allMethods } from '../shared.js';
import { GRINDERS, MACHINES } from '../data.js';
import { scanGear, aiError } from '../ai.js';
import { Snap } from './start.js';
const mine = id => grinders().find(g => 'cat:' + g.catalog === id)?.id || id, label = g => `${g.brand} ${g.model}`.trim();
export const gearName = v => v && [v.machine, grinder(v.grinderId) && label(grinder(v.grinderId))].filter(Boolean).join(' · ');
const Select = ({ id, name, children, onChange }) => html`<div class="field"><label for=${id}>${name}</label><div class="sel"><select id=${id} onChange=${e => onChange(e.target.value)}>${children}</select><${Icon} n="down" s=${16} /></div></div>`;
/* Los mandos de una máquina ajena no se saben: sin saberlo, la receta no cuenta con ellos */
const offOf = (v, seen) => !v.machine || v.machine === prefs().machines?.[0] ? undefined : seen?.machine === v.machine ? seen.off : prefs().machines?.includes(v.machine) ? undefined : { pressure: true, preinf: true };
function Gear({ value, onChange }) {
  const [v, setV] = useState({ machine: value.machine || '', grinderId: value.grinderId || '', method: value.method || '' }), [busy, setB] = useState(false), [seen, setS] = useState(value.off ? { machine: value.machine, off: value.off } : null), [msg, setM] = useState(''), set = p => setV(x => ({ ...x, ...p }));
  const read = async f => {
    setB(true); setM('');
    try {
      const o = await scanGear(await shrink(f));
      if (!o) setM('No reconozco el equipo. Prueba más cerca, con el logotipo a la vista.');
      else if (!o.machine && !o.grinderId && !o.method) setM(`Parece ${o.other}. Todavía no hay recetas para eso.`);
      else { if (o.machine) setS(o); set({ ...(o.machine && { machine: o.machine }), ...(o.grinderId && { grinderId: mine(o.grinderId) }), ...(o.method && { method: o.method }) }); setM(o.sure ? 'Esto es lo que veo. Cámbialo si no es.' : 'No estoy seguro del modelo. Revísalo.'); }
    } catch (x) { setM(aiError(x.code)); }
    setB(false);
  };
  const G = grinders(), g = grinder(v.grinderId), esp = v.method === 'espresso', opt = x => html`<option value=${x.id} selected=${x.id === v.grinderId}>${label(x)}</option>`, have = new Set(G.map(x => x.catalog));
  const done = () => {
    if (esp && g?.noEspresso) return toast('Ese molino no llega a espresso');
    const machine = v.machine.trim(); closeSheet();
    onChange({ guest: true, machine, grinderId: v.grinderId, off: offOf({ machine }, seen), ...(v.method && { type: esp ? 'espresso' : 'filter', method: v.method }) });
  };
  return html`<p class="dim">Solo para esta receta. Tu equipo guardado no cambia.</p><${Snap} id="gear-photo" busy=${busy} title="Foto del equipo" doing="Mirando qué es…" sub="La IA lee qué máquina o molino es" onFile=${read} />
    <p class="hint" role="status" style="margin-bottom:18px">${msg}</p>
    <div class="fields"><${Select} id="gear-way" name="Cafetera" onChange=${x => set({ method: x })}><option value="">Sin elegir</option><option value="espresso" selected=${esp}>Espresso</option>${allMethods().map(m => html`<option value=${m.id} selected=${m.id === v.method}>${m.name}</option>`)}<//>
      ${(esp || !v.method) && html`<${Field} f=${{ k: 'machine', label: 'Máquina', ph: 'Gaggia Classic', options: [...new Set([...(prefs().machines || []), ...MACHINES])] }} doc=${v} set=${set} />`}
      <${Select} id="gear-mill" name="Molino" onChange=${x => set({ grinderId: x })}><option value="">Sin molino</option>${g && !G.some(x => x.id === g.id) && !g.catalog && opt(g)}${G.length > 0 && html`<optgroup label="Mis molinos">${G.map(opt)}</optgroup>`}<optgroup label="Otros molinos">${GRINDERS.filter(x => !have.has(x.id)).map(x => opt({ ...x, id: 'cat:' + x.id }))}</optgroup><//></div>
    <div class="stack gap"><button class="btn" disabled=${busy} onClick=${done}>USAR EN ESTA RECETA</button></div>`;
}
export const askGear = (value, onChange) => sheet('Equipo', () => html`<${Gear} value=${value} onChange=${onChange} />`);
