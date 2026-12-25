import { html, useState, useEffect, useRef, go, back, join, dec, mmss, fdate, ftime, Icon, toast, ask } from '../lib.js';
import { state, get, patch, remove, save, grinder, family, setPrefs } from '../store.js';
import { Head, Section, Facts, Fav, Rate, Chips, Empty, Slider, Num, Stars } from '../ui.js';
import { method, ratioText, addToCollection, menu, recipeName } from '../shared.js';
import { TAGS } from '../data.js';
import { applyChange, grindText, PARAMS } from '../engine.js';
import { aiDiagnose } from '../ai.js';
import { Thinking, Versions } from './brew.js';
/* Una preparación: valoración, sensaciones y todos sus datos */
export function Cup({ id }) {
  const b = get('brew', id); if (!b) return html`<${Head} up=${['journal']} /><${Empty} title="Esta preparación ya no está" text="Puede que la hayas eliminado en otro dispositivo." />`;
  const c = get('coffee', b.coffeeId), r = get('recipe', b.recipeId), m = method(b.method), g = grinder(b.grinderId), esp = b.type === 'espresso', set = p => patch('brew', id, p), fresh = !b.rating && !b.tags?.length;
  const tags = v => { const n = v.at(-1); set({ tags: n === 'perfect' ? ['perfect'] : v.filter(x => x !== 'perfect') }); };
  const del = async () => { if (await ask('Eliminar preparación', 'Desaparece del Journal y de tus estadísticas.', 'Eliminar')) { remove('brew', id); back('journal'); } };
  return html`<${Head} up=${['journal']} title=${fresh ? '¿Cómo ha quedado?' : b.coffeeName || m.name} sub=${join(fresh ? b.coffeeName : null, m.name, `${fdate(b.at, { day: 'numeric', month: 'long' })}, ${ftime(b.at)}`)}><${Fav} kind="brew" doc=${b} /><button class="ib" aria-label="Más opciones" onClick=${() => menu(b.coffeeName || m.name, [['Añadir a una colección', () => addToCollection('brew', id)], r && ['Ver la receta', () => go('recipe', r.id)], c && ['Ver el café', () => go('coffee', c.id)], ['Eliminar', del]])}><${Icon} n="more" /></button><//>
    <div class="cols"><div>
    <${Section} title="Tu valoración"><${Rate} id="cup-rate" value=${b.rating} onChange=${rating => set({ rating })} /><//>
    <${Section} title="Qué has notado"><${Chips} items=${Object.entries(TAGS)} value=${b.tags || []} onChange=${tags} label="Sensaciones" /><div class="field" style="margin-top:22px"><label for="cup-c">Comentarios</label><textarea id="cup-c" rows="3" maxlength="2000" placeholder="Lo que quieras recordar de esta taza" value=${b.comment || ''} onInput=${e => set({ comment: e.target.value })} /></div><//>
    <div class="stack gap act">${r && html`<button class="btn" disabled=${!b.rating && !b.tags?.length && !b.comment} onClick=${() => go('optimize', id)}>OPTIMIZE MY BREW</button>`}<button class="btn line" onClick=${() => go('home')}>${fresh ? 'Dejarlo para luego' : 'Listo'}</button></div>
    </div><div>
    <${Section} title="Perfil">${[['acidity', 'Acidez'], ['sweetness', 'Dulzor'], ['body', 'Cuerpo'], ['clarity', 'Claridad']].map(([k, t]) => html`<div style="margin-bottom:10px"><${Slider} id=${'cup-' + k} label=${t} value=${b[k]} max=${10} step=${1} show=${v => `${v}/10`} onChange=${v => set({ [k]: v })} /></div>`)}<//>
    <${Section} title="Cómo se preparó">
      <${Facts} items=${[['Receta', r ? `${recipeName(r)} v${b.version || 1}` : `Versión ${b.version || 1}`], ['Molino', g && `${g.brand} ${g.model}`], ['Dosis', `${dec(b.dose)} g`], [esp ? 'En taza' : 'Agua', `${dec(b.water || b.yield)} g`], ['Ratio', ratioText(b)], ['Temperatura', `${dec(b.temp)} °C`]]} />
      <div class="par"><label>Tiempo real<br /><small>${mmss(b.time)}</small></label><${Num} id="cup-time" label="tiempo" value=${b.time} step=${esp ? 1 : 5} unit="s" onChange=${v => v && set({ time: v })} /></div>
      <div class="par"><label>Molienda real<br /><small>${b.grind != null ? grindText(g, b.grind) : b.grindText || 'Sin número'}</small></label><${Num} id="cup-grind" g=${g} label="molienda" value=${b.grind} step=${g?.step || 1} onChange=${v => { set({ grind: v, grindText: v != null ? grindText(g, v) : '' }); }} /></div><p class="hint">Corrige lo que cambiaste sobre la marcha. La app usa estos números para tus próximas recetas.</p>
    <//></div></div>`;
}
export function Optimize({ id }) {
  const b = get('brew', id), r0 = b && get('recipe', b.recipeId), [d, set] = useState(null), alive = useRef(true);
  /* La molienda que se usó de verdad manda sobre la que ponía la receta */
  const r = r0 && (b.grind != null && b.grind !== r0.grind ? { ...r0, grind: b.grind, grindText: b.grindText } : r0), m = r && method(r.method);
  const run = async () => { set(null); const x = await aiDiagnose({ recipe: r, brew: b, method: m }); if (alive.current) set(x); };
  useEffect(() => { if (r) run(); return () => { alive.current = false; }; }, []);
  if (!r) return html`<${Head} up=${['journal']} title="Falta la receta" sub="Esta preparación ya no tiene receta, así que no hay nada que ajustar." />`;
  if (!d) return html`<${Thinking} text=${state.ai ? 'El barista está analizando tu taza…' : 'Analizando tu taza…'} />`;
  const base0 = get('recipe', d.baseId) || r0, base = base0.id === r.id ? r : base0, g = grinder(base.grinderId), F = family(r0.rootId || r0.id), next = d.change && applyChange(base, { ...d.change, why: d.why }, { method: m, grinder: g, version: Math.max(...F.map(v => v.version || 1)) + 1 });
  const accept = to => { const n = save('recipe', { ...next, why: [{ param: PARAMS[d.change.param], reason: d.why }], expect: d.expect, source: d.source }); patch('brew', id, { advice: d.summary }); toast(`Versión ${n.version} guardada. La original sigue ahí.`); go(to, n.id, true); };
  return html`<${Head} up=${['cup', id]} title=${d.summary} sub=${d.cause} />
    ${next && html`<div class="change"><small>${PARAMS[d.change.param]}</small><p>${next.change.from && d.change.param !== 'prep' && html`<s>${next.change.from}</s>`}<span>${next.change.to}</span></p></div>`}
    <div class="cols"><div>
    ${d.why && html`<${Section} title="Por qué"><p>${d.why}</p><//>`}
    ${d.keep && html`<${Section} title="Lo que no cambia"><p class="dim">${d.keep}</p><//>`}
    ${d.expect && html`<${Section} title="Qué deberías notar"><p class="dim">${d.expect}</p><//>`}
    <p class="hint" style="margin-top:22px">${d.source === 'ai' ? 'Análisis del AI Barista con los datos de tu ficha y tu historial.' : (d.error ? d.error + ' ' : '') + 'Análisis de la app con reglas de extracción, sin IA.'}</p>
    </div><div><${Versions} r=${r0} /></div></div>
    <div class="stack gap act">${next ? html`<button class="btn" onClick=${() => accept('timer')}>PREPARAR LA VERSIÓN ${next.version}</button><button class="btn line" onClick=${() => accept('recipe')}>Guardar para otro día</button>` : d.unsure ? html`<button class="btn" onClick=${() => back('cup', id)}>AÑADIR DETALLES</button>` : html`<button class="btn" onClick=${() => { if (!base0.fav) patch('recipe', base0.id, { fav: true }); toast('Receta en favoritos'); go('recipe', base0.id, true); }}>GUARDAR COMO FAVORITA</button><button class="btn line" onClick=${() => go('timer', base0.id, true)}>Repetirla</button>`}${d.error && html`<button class="txt center" onClick=${run}>Volver a preguntar a la IA</button>`}</div>`;
}
